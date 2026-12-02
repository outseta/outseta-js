// @ts-nocheck
import type { StripeInvoiceWebhookEventDataStripeInvoiceLineItemsItemStripePrice } from './stripeInvoiceWebhookEventDataStripeInvoiceLineItemsItemStripePrice';

export type StripeInvoiceWebhookEventDataStripeInvoiceLineItemsItem = {
  /**
   * @maxLength 10
   * @nullable
   */
  Uid?: string | null;
  /** @nullable */
  _objectType?: string | null;
  /** @minLength 1 */
  Created: string;
  /** @minLength 1 */
  Updated: string;
  /**
   * @maxLength 255
   * @nullable
   */
  StripeId?: string | null;
  IsLivemode?: boolean;
  Amount?: number;
  /**
   * @maxLength 3
   * @nullable
   */
  Currency?: string | null;
  /** @nullable */
  Description?: string | null;
  PeriodStart?: string;
  PeriodEnd?: string;
  /** @nullable */
  Quantity?: number | null;
  /** @nullable */
  StripePrice?: StripeInvoiceWebhookEventDataStripeInvoiceLineItemsItemStripePrice;
  /** @nullable */
  EndDate?: string | null;
  /**
   * @maxLength 20
   * @nullable
   */
  LineType?: string | null;
  /** @nullable */
  CurrencyAmount?: number | null;
};
