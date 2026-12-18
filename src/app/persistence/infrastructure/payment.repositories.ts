import { Injectable } from '@nestjs/common'
import { PrismaReadService, PrismaWriteService } from './connections'
import { PaymentNotFoundError } from '../domain/payment.ports'
import type {
  CreatePaymentData,
  Payment,
  PaymentChanges,
  PaymentReadRepository,
  PaymentWriteRepository,
  ReadConsistency,
} from '../domain/payment.ports'

@Injectable()
export class PaymentWriteAdapter implements PaymentWriteRepository {
  constructor(private readonly write: PrismaWriteService) {}
  create(data: CreatePaymentData): Promise<Payment> {
    return this.write.client.payment.create({ data })
  }
  async update(id: string, changes: PaymentChanges): Promise<Payment> {
    try {
      return await this.write.client.payment.update({ where: { id }, data: changes })
    } catch (error) {
      if ((error as { code?: string }).code === 'P2025') throw new PaymentNotFoundError()
      throw error
    }
  }
  async delete(id: string): Promise<void> {
    try {
      await this.write.client.payment.delete({ where: { id } })
    } catch (error) {
      if ((error as { code?: string }).code === 'P2025') throw new PaymentNotFoundError()
      throw error
    }
  }
}

@Injectable()
export class PaymentReadAdapter implements PaymentReadRepository {
  constructor(
    private readonly read: PrismaReadService,
    private readonly write: PrismaWriteService,
  ) {}
  findById(id: string, consistency: ReadConsistency = 'eventual'): Promise<Payment | null> {
    const client = consistency === 'primary' ? this.write.client : this.read.client
    return client.payment.findUnique({ where: { id } })
  }
  list(limit: number, offset: number, consistency: ReadConsistency = 'eventual'): Promise<Payment[]> {
    const client = consistency === 'primary' ? this.write.client : this.read.client
    return client.payment.findMany({ take: limit, skip: offset, orderBy: { id: 'asc' } })
  }
}
