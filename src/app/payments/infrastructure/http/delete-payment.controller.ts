import { Controller, UseFilters, Delete, HttpCode, Param } from '@nestjs/common'
import { DeletePayment } from '../../application/use-cases/delete-payment.use-case'
import { PaymentExceptionFilter } from './payment-exception.filter'

@Controller('payments')
@UseFilters(PaymentExceptionFilter)
export class DeletePaymentPaymentsController {
  constructor(private readonly useCase: DeletePayment) {}
  @Delete(':id')
  @HttpCode(204)
  async delete(@Param('id') id: string): Promise<void> {
    await this.useCase.execute(id)
  }
}
