import { Module } from '@nestjs/common'
import { CqrsModule } from '@nestjs/cqrs'
import { CreatePaymentHandler } from './application/create-payment.handler'
import { GetPaymentHandler } from './application/get-payment.handler'
import { PAYMENT_READ_REPOSITORY, PAYMENT_WRITE_REPOSITORY } from './domain/payment.ports'
import { PrismaWriteService, PrismaReadService } from './infrastructure/connections'
import { ConnectionLifecycle } from './infrastructure/connection-lifecycle'
import { PaymentReadAdapter, PaymentWriteAdapter } from './infrastructure/payment.repositories'

@Module({
  imports: [CqrsModule.forRoot()],
  providers: [
    PrismaWriteService,
    PrismaReadService,
    ConnectionLifecycle,
    { provide: PAYMENT_WRITE_REPOSITORY, useClass: PaymentWriteAdapter },
    { provide: PAYMENT_READ_REPOSITORY, useClass: PaymentReadAdapter },
    CreatePaymentHandler,
    GetPaymentHandler,
  ],
  exports: [CqrsModule, PAYMENT_WRITE_REPOSITORY, PAYMENT_READ_REPOSITORY],
})
export class PersistenceModule {}
