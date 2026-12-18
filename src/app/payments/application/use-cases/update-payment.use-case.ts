import { validateData, validateId } from '../../domain/payment'
import type { Payment, PaymentWriteRepository } from '../../domain/payment.repository'

export class UpdatePayment {
  constructor(private readonly repository: PaymentWriteRepository) {}
  execute(id: string, input: unknown): Promise<Payment> {
    validateId(id)
    return this.repository.update(id, validateData(input, true))
  }
}
