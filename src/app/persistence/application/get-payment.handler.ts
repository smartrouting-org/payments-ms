import { Inject } from '@nestjs/common'
import { IQueryHandler, QueryHandler } from '@nestjs/cqrs'
import { PAYMENT_READ_REPOSITORY } from '../domain/payment.ports'
import type { Payment, PaymentReadRepository } from '../domain/payment.ports'
import { GetPaymentQuery } from './get-payment.query'

@QueryHandler(GetPaymentQuery)
export class GetPaymentHandler implements IQueryHandler<GetPaymentQuery> {
  constructor(@Inject(PAYMENT_READ_REPOSITORY) private readonly repository: PaymentReadRepository) {}

  execute(query: GetPaymentQuery): Promise<Payment | null> {
    return this.repository.findById(query.id, query.consistency)
  }
}
