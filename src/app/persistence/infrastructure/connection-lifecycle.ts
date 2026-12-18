import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common'
import { PrismaReadService, PrismaWriteService } from './connections'

@Injectable()
export class ConnectionLifecycle implements OnModuleInit, OnModuleDestroy {
  constructor(
    private readonly write: PrismaWriteService,
    private readonly read: PrismaReadService,
  ) {}

  async onModuleInit(): Promise<void> {
    const results = await Promise.allSettled([this.write.connect(), this.read.connect()])
    if (results.some((result) => result.status === 'rejected')) {
      await Promise.allSettled([this.write.disconnect(), this.read.disconnect()])
      // No incluir URLs ni errores del driver que puedan contener credenciales.
      throw new Error('No se pudieron inicializar las conexiones de persistencia')
    }
  }

  async onModuleDestroy(): Promise<void> {
    const results = await Promise.allSettled([this.write.disconnect(), this.read.disconnect()])
    if (results.some((result) => result.status === 'rejected')) {
      throw new Error('No se pudieron cerrar todas las conexiones de persistencia')
    }
  }
}
