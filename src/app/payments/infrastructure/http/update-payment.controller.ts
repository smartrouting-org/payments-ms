import { Controller, UseFilters, Body, Param, Patch } from '@nestjs/common'
import { UpdatePayment } from '../../application/use-cases/update-payment.use-case'
import { PaymentExceptionFilter } from './payment-exception.filter'

@Controller('payments')
@UseFilters(PaymentExceptionFilter)
export class UpdatePaymentPaymentsController {
  constructor(private readonly useCase: UpdatePayment) {}
  @Patch(':id')
  update(@Param('id') id: string, @Body() body: unknown) {
    return this.useCase.execute(id, body)
  }
}
