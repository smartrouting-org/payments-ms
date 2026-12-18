export class CreatePaymentCommand {
  constructor(
    public readonly amountMinor: string,
    public readonly currency: string,
  ) {}
}
