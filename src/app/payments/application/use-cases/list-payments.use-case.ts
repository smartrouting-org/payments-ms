import { paginationPage, parsePageNumber, type PaginationPage } from '@shared/nestjs'
import type { Payment, PaymentReadRepository } from '../../domain/payment.repository'
import { readConsistency } from '../read-options'

export class ListPayments {
  constructor(private readonly repository: PaymentReadRepository) {}
  async execute(limit?: unknown, offset?: unknown, consistency?: unknown): Promise<PaginationPage<Payment>> {
    const pageLimit = parsePageNumber(limit, 20, 1, 100)
    const pageOffset = parsePageNumber(offset, 0, 0, 1000000)
    const items = await this.repository.list(pageLimit, pageOffset, readConsistency(consistency))
    return paginationPage(items, pageLimit, pageOffset)
  }
}
