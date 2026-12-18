import type { ReadConsistency } from '../domain/payment.ports'

export class GetPaymentQuery {
  constructor(
    public readonly id: string,
    public readonly consistency: ReadConsistency = 'eventual',
  ) {}
}
