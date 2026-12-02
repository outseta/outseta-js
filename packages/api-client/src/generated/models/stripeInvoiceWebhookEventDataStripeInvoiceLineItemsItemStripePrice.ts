// @ts-nocheck
import type { StripeInvoiceWebhookEventDataStripeInvoiceLineItemsItemStripePriceStripeProduct } from './stripeInvoiceWebhookEventDataStripeInvoiceLineItemsItemStripePriceStripeProduct';

/**
 * @nullable
 */
export type StripeInvoiceWebhookEventDataStripeInvoiceLineItemsItemStripePrice = {
  /**
   * @maxLength 10
   * @nullable
   */
  Uid?: string | null;
  /** @nullable */
  _objectType?: string | null;
  /** @minLength 1 */
  Created?: string;
  /** @minLength 1 */
  Updated?: string;
  /**
   * @maxLength 255
   * @nullable
   */
  StripeId?: string | null;
  IsLivemode?: boolean;
  /**
   * @maxLength 36
   * @nullable
   */
  BillingScheme?: string | null;
  /**
   * @maxLength 36
   * @nullable
   */
  Currency?: string | null;
  /** @nullable */
  CustomUnitAmount_Maximum?: number | null;
  /** @nullable */
  CustomUnitAmount_Minimum?: number | null;
  /** @nullable */
  CustomUnitAmount_Preset?: number | null;
  IsActive?: boolean;
  /**
   * @maxLength 250
   * @nullable
   */
  Nickname?: string | null;
  /**
   * @maxLength 36
   * @nullable
   */
  Recurring_Interval?: string | null;
  /** @nullable */
  Recurring_IntervalCount?: number | null;
  /**
   * @maxLength 36
   * @nullable
   */
  Recurring_UsageType?: string | null;
  /** @nullable */
  StripeProduct?: StripeInvoiceWebhookEventDataStripeInvoiceLineItemsItemStripePriceStripeProduct;
  /**
   * @maxLength 36
   * @nullable
   */
  TaxBehavior?: string | null;
  /**
   * @maxLength 36
   * @nullable
   */
  TiersMode?: string | null;
  /** @nullable */
  TransformQuantity_DivideBy?: number | null;
  /**
   * @maxLength 36
   * @nullable
   */
  Type?: string | null;
  /** @nullable */
  UnitAmount?: number | null;
  /** @nullable */
  UnitAmountDecimal?: number | null;
  ShowInSignUpForm?: boolean;
  /** @nullable */
  CurrencySymbol?: string | null;
  /** @nullable */
  CurrencyUnitAmount?: number | null;
  /** @nullable */
  CurrencyUnitAmountDecimal?: number | null;
  /** @nullable */
  Recurring_IntervalDays?: number | null;
  /** @nullable */
  Recurring_Description?: string | null;
  /** @nullable */
  StripeMeterId?: string | null;
  /** @nullable */
  StripeProductId?: string | null;
} | null;
