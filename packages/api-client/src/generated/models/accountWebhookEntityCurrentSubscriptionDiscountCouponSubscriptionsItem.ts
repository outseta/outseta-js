// @ts-nocheck
import type { AccountWebhookEntityCurrentSubscriptionDiscountCouponSubscriptionsItemDiscountCoupon } from './accountWebhookEntityCurrentSubscriptionDiscountCouponSubscriptionsItemDiscountCoupon';

export type AccountWebhookEntityCurrentSubscriptionDiscountCouponSubscriptionsItem = {
  /**
   * @maxLength 10
   * @nullable
   */
  Uid?: string | null;
  /** @nullable */
  _objectType?: string | null;
  Created: string;
  Updated: string;
  /** @nullable */
  RedeemedDate?: string | null;
  /** @nullable */
  ExpireDate?: string | null;
  /** @nullable */
  DiscountCoupon?: AccountWebhookEntityCurrentSubscriptionDiscountCouponSubscriptionsItemDiscountCoupon;
};
