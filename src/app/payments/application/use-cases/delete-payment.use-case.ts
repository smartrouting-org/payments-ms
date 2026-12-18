import { validateId } from '../../domain/payment'
import type { PaymentWriteRepository } from '../../domain/payment.repository'

export class DeletePayment {
  constructor(private readonly repository: PaymentWriteRepository) {}
  execute(id: string): Promise<void> {
    validateId(id)
    return this.repository.delete(id)
  }
}
