import { validateData } from '../../domain/payment'
import type { Payment, PaymentWriteRepository } from '../../domain/payment.repository'

export class CreatePayment {
  constructor(private readonly repository: PaymentWriteRepository) {}
  execute(input: unknown): Promise<Payment> {
    return this.repository.create(validateData(input, false))
  }
}
