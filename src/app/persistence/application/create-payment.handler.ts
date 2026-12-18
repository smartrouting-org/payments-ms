import { BadRequestException, Inject } from '@nestjs/common'
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs'
import { PAYMENT_WRITE_REPOSITORY } from '../domain/payment.ports'
import type { Payment, PaymentWriteRepository } from '../domain/payment.ports'
import { CreatePaymentCommand } from './create-payment.command'

@CommandHandler(CreatePaymentCommand)
export class CreatePaymentHandler implements ICommandHandler<CreatePaymentCommand> {
  constructor(@Inject(PAYMENT_WRITE_REPOSITORY) private readonly repository: PaymentWriteRepository) {}

  execute(command: CreatePaymentCommand): Promise<Payment> {
    if (!/^[1-9]\d{0,29}$/.test(command.amountMinor) || !/^[A-Z]{3}$/.test(command.currency)) {
      throw new BadRequestException('Importe entero positivo (máx. 30 dígitos) y moneda ISO de 3 letras requeridos')
    }
    return this.repository.create({ amountMinor: command.amountMinor, currency: command.currency })
  }
}
