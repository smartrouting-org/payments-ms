import { PaymentValidationError } from '../domain/payment'
import type { ReadConsistency } from '../domain/payment.repository'

export function readConsistency(value: unknown): ReadConsistency {
  if (value === undefined || value === 'eventual') return 'eventual'
  if (value === 'primary') return 'primary'
  throw new PaymentValidationError('consistency debe ser eventual o primary')
}
