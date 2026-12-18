import { PaymentsModule } from './payments/payments.module'
import { PersistenceModule } from './persistence/persistence.module'
import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'

@Module({
  imports: [PaymentsModule, PersistenceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
