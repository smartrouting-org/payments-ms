import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common'
import { PaymentNotFoundError, PaymentValidationError } from '../../domain/payment'
import { PaginationValidationError } from '@shared/nestjs'

@Catch(PaymentNotFoundError, PaymentValidationError, PaginationValidationError)
export class PaymentExceptionFilter implements ExceptionFilter {
  catch(error: Error, host: ArgumentsHost): void {
    const status = error instanceof PaymentValidationError || error instanceof PaginationValidationError ? 400 : 404
    host.switchToHttp().getResponse().status(status).send({ statusCode: status, message: error.message })
  }
}
