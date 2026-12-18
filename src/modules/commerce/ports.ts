/**
 * Contrato de pagamentos — PREPARAÇÃO, sem implementação.
 *
 * O gateway ainda não foi contratado. Nenhum provedor é integrado ou simulado aqui.
 * Quando houver um gateway, cria-se um adaptador que implementa `PaymentGateway`
 * (ex.: modules/commerce/gateways/<provedor>.ts) e o restante do sistema não muda.
 *
 * Regras que todo adaptador deve respeitar (ver docs/ARCHITECTURE.md):
 * - A confirmação de pagamento vem SOMENTE do webhook autenticado, nunca do navegador.
 * - Eventos são idempotentes: `eventId` é persistido e eventos repetidos são ignorados.
 * - Dados de cartão nunca passam pelo nosso servidor nem são armazenados.
 * - A matrícula só é criada após o pedido mudar para "paid" no backend.
 */

export type OrderStatus = "pending" | "paid" | "failed" | "canceled" | "refunded" | "partially_refunded";

export interface Money {
  /** Valor em centavos, evitando erros de ponto flutuante. */
  amountCents: number;
  currency: "BRL";
}

export interface CheckoutRequest {
  orderId: string;
  customer: { name: string; email: string };
  items: { sku: string; description: string; unitPrice: Money; quantity: number }[];
  returnUrl: string;
}

export interface CheckoutSession {
  providerReference: string;
  /** URL do checkout hospedado pelo provedor. */
  redirectUrl: string;
}

export interface VerifiedPaymentEvent {
  /** Identificador único do evento no provedor — chave de idempotência. */
  eventId: string;
  orderId: string;
  status: OrderStatus;
  amount: Money;
  occurredAt: Date;
}

export interface PaymentGateway {
  readonly id: string;
  createCheckout(request: CheckoutRequest): Promise<CheckoutSession>;
  /**
   * Valida assinatura/autenticidade do webhook e devolve o evento normalizado.
   * Deve lançar erro se a assinatura for inválida.
   */
  verifyWebhook(rawBody: string, headers: Headers): Promise<VerifiedPaymentEvent>;
  refund(providerReference: string, amount?: Money): Promise<void>;
}
