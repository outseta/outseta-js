// @ts-nocheck

export type StripeInvoiceWebhookEventDataStripeDiscountsItem = {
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
  /**
   * @maxLength 255
   * @nullable
   */
  CheckoutSessionId?: string | null;
  /** @nullable */
  End?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  InvoiceId?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  InvoiceItemId?: string | null;
  IsDeleted?: boolean;
  Start?: string;
  /**
   * @maxLength 255
   * @nullable
   */
  SubscriptionId?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  SubscriptionItemId?: string | null;
  /** @nullable */
  CouponId?: string | null;
  /** @nullable */
  CustomerId?: string | null;
  /** @nullable */
  PromotionCodeId?: string | null;
};
