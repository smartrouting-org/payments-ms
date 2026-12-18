import { Controller, UseFilters, Get, Param, Query } from '@nestjs/common'
import { GetPayment } from '../../application/use-cases/get-payment.use-case'
import { PaymentExceptionFilter } from './payment-exception.filter'

@Controller('payments')
@UseFilters(PaymentExceptionFilter)
export class GetPaymentPaymentsController {
  constructor(private readonly useCase: GetPayment) {}
  @Get(':id')
  get(@Param('id') id: string, @Query('consistency') consistency?: string) {
    return this.useCase.execute(id, consistency)
  }
}
