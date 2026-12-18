import { IsIn, IsOptional } from 'class-validator'
import { PaginationQueryDto } from '@shared/nestjs'
import type { ReadConsistency } from '../../domain/payment.repository'

export class ListPaymentsQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsIn(['eventual', 'primary'])
  consistency?: ReadConsistency
}
