// @ts-nocheck
import type { AccountWebhookEntityLatestSubscriptionDiscountCouponSubscriptionsItemDiscountCoupon } from './accountWebhookEntityLatestSubscriptionDiscountCouponSubscriptionsItemDiscountCoupon';

export type AccountWebhookEntityLatestSubscriptionDiscountCouponSubscriptionsItem = {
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
  DiscountCoupon?: AccountWebhookEntityLatestSubscriptionDiscountCouponSubscriptionsItemDiscountCoupon;
};
