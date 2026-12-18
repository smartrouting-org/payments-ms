export interface Payment {
  id: string
  /** Entero decimal en unidades menores: evita errores de coma flotante. */
  amountMinor: string
  currency: string
  status: string
}

export interface CreatePaymentData {
  amountMinor: string
  currency: string
}

export type PaymentChanges = Partial<CreatePaymentData & { status: string }>

export class PaymentNotFoundError extends Error {
  constructor() {
    super('Registro no encontrado')
  }
}

export class PaymentValidationError extends Error {}

export function validateData(input: unknown, partial: false): CreatePaymentData
export function validateData(input: unknown, partial: true): PaymentChanges
export function validateData(input: unknown, partial: boolean): PaymentChanges {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new PaymentValidationError('Se requiere un objeto')
  const data = input as Record<string, unknown>
  const allowed = partial ? ['amountMinor', 'currency', 'status'] : ['amountMinor', 'currency']
  if (Object.keys(data).some((key) => !allowed.includes(key))) throw new PaymentValidationError('Campos no permitidos')
  const changes: PaymentChanges = {}
  if ('amountMinor' in data || !partial) {
    if (typeof data['amountMinor'] !== 'string' || !/^[1-9]\d{0,29}$/.test(data['amountMinor']))
      throw new PaymentValidationError('amountMinor debe ser un entero positivo de hasta 30 dígitos, como cadena')
    changes.amountMinor = data['amountMinor']
  }
  if ('currency' in data || !partial) {
    if (typeof data['currency'] !== 'string' || !/^[A-Z]{3}$/.test(data['currency']))
      throw new PaymentValidationError('currency debe contener tres letras mayúsculas')
    changes.currency = data['currency']
  }
  if ('status' in data) {
    if (typeof data['status'] !== 'string' || !['PENDING', 'COMPLETED', 'CANCELLED'].includes(data['status']))
      throw new PaymentValidationError('status no es válido')
    changes.status = data['status']
  }
  if (!Object.keys(changes).length) throw new PaymentValidationError('Indica al menos un campo')
  return changes
}

export function validateId(id: string): void {
  if (typeof id !== 'string' || !/^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$/.test(id))
    throw new PaymentValidationError('id no es válido')
}
