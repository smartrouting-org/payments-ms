import { metrics } from '@opentelemetry/api'

type Pool = {
  totalCount?: number
  idleCount?: number
  waitingCount?: number
  _allConnections?: { length: number }
  _freeConnections?: { length: number }
  _connectionQueue?: { length: number }
  totalConnections?: () => number
  idleConnections?: () => number
  taskQueueSize?: () => number
}
const meter = metrics.getMeter('database-pools')
const maximum = meter.createObservableGauge('db_client_pool_max', { description: 'Configured pool capacity per process and role' })
const connections = meter.createObservableGauge('db_client_pool_connections')
const idle = meter.createObservableGauge('db_client_pool_idle')
const pending = meter.createObservableGauge('db_client_pool_pending')

export function monitorPool(role: string, max: number, getPool: () => unknown): () => void {
  const callback: Parameters<typeof meter.addBatchObservableCallback>[0] = (result) => {
    const attributes = { role }
    result.observe(maximum, max, attributes)
    const pool = getPool() as Pool | undefined
    const observations = [
      [connections, pool?.totalCount ?? pool?._allConnections?.length ?? pool?.totalConnections?.()],
      [idle, pool?.idleCount ?? pool?._freeConnections?.length ?? pool?.idleConnections?.()],
      [pending, pool?.waitingCount ?? pool?._connectionQueue?.length ?? pool?.taskQueueSize?.()],
    ] as const
    for (const [instrument, count] of observations) {
      if (typeof count === 'number' && Number.isFinite(count)) result.observe(instrument, count, attributes)
    }
  }
  const instruments = [maximum, connections, idle, pending]
  meter.addBatchObservableCallback(callback, instruments)
  return () => meter.removeBatchObservableCallback(callback, instruments)
}
