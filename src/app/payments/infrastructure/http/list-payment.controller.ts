import { Controller, UseFilters, Get, Query } from '@nestjs/common'
import { ListPayments } from '../../application/use-cases/list-payments.use-case'
import { PaymentExceptionFilter } from './payment-exception.filter'
import { ListPaymentsQueryDto } from '../../application/dtos/list-payments-query.dto'

@Controller('payments')
@UseFilters(PaymentExceptionFilter)
export class ListPaymentsPaymentsController {
  constructor(private readonly useCase: ListPayments) {}
  @Get()
  list(@Query() query: ListPaymentsQueryDto) {
    return this.useCase.execute(query.limit, query.offset, query.consistency)
  }
}
