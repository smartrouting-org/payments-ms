import type { CreatePaymentData, Payment, PaymentChanges } from './payment'
export type { CreatePaymentData, Payment, PaymentChanges } from './payment'
export { PaymentNotFoundError } from './payment'
export type ReadConsistency = 'eventual' | 'primary'
export const PAYMENT_WRITE_REPOSITORY = Symbol('PAYMENT_WRITE_REPOSITORY')
export const PAYMENT_READ_REPOSITORY = Symbol('PAYMENT_READ_REPOSITORY')

export interface PaymentWriteRepository {
  create(data: CreatePaymentData): Promise<Payment>
  update(id: string, changes: PaymentChanges): Promise<Payment>
  delete(id: string): Promise<void>
}

export interface PaymentReadRepository {
  findById(id: string, consistency?: ReadConsistency): Promise<Payment | null>
  list(limit: number, offset: number, consistency?: ReadConsistency): Promise<Payment[]>
}
