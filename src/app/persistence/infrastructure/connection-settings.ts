import 'dotenv/config'

export type ConnectionRole = 'write' | 'read'

export function positiveInteger(name: string, fallback: number): number {
  const raw = process.env[name]
  const value = raw === undefined ? fallback : Number(raw)
  if (!Number.isSafeInteger(value) || value <= 0) throw new Error(name + ' debe ser un entero positivo')
  return value
}

export function connectionSettings(role: ConnectionRole) {
  const key = role === 'write' ? 'PAYMENTS_MS_DATABASE_WRITE_URL' : 'PAYMENTS_MS_DATABASE_READ_URL'
  const url = process.env[key]
  if (!url) throw new Error(key + ' es obligatoria')
  return {
    url,
    max: positiveInteger(
      role === 'write' ? 'PAYMENTS_MS_DATABASE_WRITE_POOL_SIZE' : 'PAYMENTS_MS_DATABASE_READ_POOL_SIZE',
      role === 'write' ? 10 : 10,
    ),
    connectionTimeoutMs: positiveInteger('PAYMENTS_MS_DATABASE_CONNECTION_TIMEOUT_MS', 5000),
    idleTimeoutMs: positiveInteger('PAYMENTS_MS_DATABASE_IDLE_TIMEOUT_MS', 30000),
  }
}

// MongoDB admite listas de hosts que no se pueden analizar con new URL().
export function mongoUrl(role: ConnectionRole): string {
  const config = connectionSettings(role)
  const index = config.url.indexOf('?')
  const base = index < 0 ? config.url : config.url.slice(0, index)
  if (!/^mongodb(\+srv)?:\/\//.test(base)) throw new Error('Se requiere una URL MongoDB')
  const query = new URLSearchParams(index < 0 ? '' : config.url.slice(index + 1))
  query.set('readPreference', role === 'write' ? 'primary' : 'secondaryPreferred')
  query.set('maxPoolSize', String(config.max))
  query.set('minPoolSize', '0')
  query.set('connectTimeoutMS', String(config.connectionTimeoutMs))
  query.set('serverSelectionTimeoutMS', String(config.connectionTimeoutMs))
  query.set('waitQueueTimeoutMS', String(config.connectionTimeoutMs))
  query.set('maxIdleTimeMS', String(config.idleTimeoutMs))
  if (role === 'write') query.set('w', 'majority')
  return base + '?' + query.toString()
}
