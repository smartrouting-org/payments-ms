import { Injectable } from '@nestjs/common'
import { PrismaClient } from '../../../../generated/prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { monitorPool } from './pool-metrics'

import { connectionSettings } from './connection-settings'
import type { ConnectionRole } from './connection-settings'

function createClient(role: ConnectionRole): PrismaClient {
  const config = connectionSettings(role)
  const url = new URL(config.url)
  if (url.protocol !== 'mysql:') throw new Error('Se requiere una URL MySQL')
  if (url.search) throw new Error('Configura TLS/opciones MySQL en el adapter; no se descartan parámetros de URL silenciosamente')
  const adapter = new PrismaMariaDb({
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: decodeURIComponent(url.pathname.slice(1)),
    connectionLimit: config.max,
    connectTimeout: config.connectionTimeoutMs,
    acquireTimeout: config.connectionTimeoutMs,
    idleTimeout: Math.ceil(config.idleTimeoutMs / 1000),
    allowPublicKeyRetrieval: process.env.PAYMENTS_MS_DATABASE_SSL !== '1' && process.env.PAYMENTS_MS_DATABASE_SSL !== 'true',
  })
  let pool: unknown
  monitorPool(role, config.max, () => pool)
  const connect = adapter.connect.bind(adapter)
  adapter.connect = async () => {
    const connection = await connect()
    pool = connection.underlyingDriver()
    return connection
  }
  return new PrismaClient({ adapter })
}

class PrismaConnection {
  readonly client: PrismaClient
  constructor(role: ConnectionRole) {
    this.client = createClient(role)
  }
  async connect(): Promise<void> {
    try {
      await this.client.$connect()
    } catch (error) {
      await this.client.$disconnect()
      throw error
    }
  }
  async disconnect(): Promise<void> {
    await this.client.$disconnect()
  }
}

@Injectable()
export class PrismaWriteService extends PrismaConnection {
  constructor() {
    super('write')
  }
}

@Injectable()
export class PrismaReadService extends PrismaConnection {
  constructor() {
    super('read')
  }
}
