import { PaymentNotFoundError, validateId } from '../../domain/payment'
import type { Payment, PaymentReadRepository } from '../../domain/payment.repository'
import { readConsistency } from '../read-options'

export class GetPayment {
  constructor(private readonly repository: PaymentReadRepository) {}
  async execute(id: string, consistency?: unknown): Promise<Payment> {
    validateId(id)
    const record = await this.repository.findById(id, readConsistency(consistency))
    if (!record) throw new PaymentNotFoundError()
    return record
  }
}
