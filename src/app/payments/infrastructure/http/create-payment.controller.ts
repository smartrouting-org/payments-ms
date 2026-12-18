import { Controller, UseFilters, Body, Post } from '@nestjs/common'
import { CreatePayment } from '../../application/use-cases/create-payment.use-case'
import { PaymentExceptionFilter } from './payment-exception.filter'

@Controller('payments')
@UseFilters(PaymentExceptionFilter)
export class CreatePaymentPaymentsController {
  constructor(private readonly useCase: CreatePayment) {}
  @Post()
  create(@Body() body: unknown) {
    return this.useCase.execute(body)
  }
}
