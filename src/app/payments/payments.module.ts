import { Module } from '@nestjs/common'
import { CreatePayment } from './application/use-cases/create-payment.use-case'
import { GetPayment } from './application/use-cases/get-payment.use-case'
import { ListPayments } from './application/use-cases/list-payments.use-case'
import { UpdatePayment } from './application/use-cases/update-payment.use-case'
import { DeletePayment } from './application/use-cases/delete-payment.use-case'
import { PAYMENT_READ_REPOSITORY, PAYMENT_WRITE_REPOSITORY } from './domain/payment.repository'
import type { PaymentReadRepository, PaymentWriteRepository } from './domain/payment.repository'
import { CreatePaymentPaymentsController } from './infrastructure/http/create-payment.controller'
import { ListPaymentsPaymentsController } from './infrastructure/http/list-payment.controller'
import { GetPaymentPaymentsController } from './infrastructure/http/get-payment.controller'
import { UpdatePaymentPaymentsController } from './infrastructure/http/update-payment.controller'
import { DeletePaymentPaymentsController } from './infrastructure/http/delete-payment.controller'
import { PersistenceModule } from '../persistence/persistence.module'

@Module({
  imports: [PersistenceModule],
  controllers: [
    CreatePaymentPaymentsController,
    ListPaymentsPaymentsController,
    GetPaymentPaymentsController,
    UpdatePaymentPaymentsController,
    DeletePaymentPaymentsController,
  ],
  providers: [
    { provide: CreatePayment, useFactory: (repository: PaymentWriteRepository) => new CreatePayment(repository), inject: [PAYMENT_WRITE_REPOSITORY] },
    { provide: GetPayment, useFactory: (repository: PaymentReadRepository) => new GetPayment(repository), inject: [PAYMENT_READ_REPOSITORY] },
    { provide: ListPayments, useFactory: (repository: PaymentReadRepository) => new ListPayments(repository), inject: [PAYMENT_READ_REPOSITORY] },
    { provide: UpdatePayment, useFactory: (repository: PaymentWriteRepository) => new UpdatePayment(repository), inject: [PAYMENT_WRITE_REPOSITORY] },
    { provide: DeletePayment, useFactory: (repository: PaymentWriteRepository) => new DeletePayment(repository), inject: [PAYMENT_WRITE_REPOSITORY] },
  ],
  exports: [CreatePayment, GetPayment, ListPayments, UpdatePayment, DeletePayment],
})
export class PaymentsModule {}
