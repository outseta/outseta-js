// @ts-nocheck
import type { AccountWebhookEntityLatestSubscriptionSubscriptionAddOnsItemBillingRenewalTerm } from './accountWebhookEntityLatestSubscriptionSubscriptionAddOnsItemBillingRenewalTerm';
import type { AccountWebhookEntityLatestSubscriptionSubscriptionAddOnsItemAddOn } from './accountWebhookEntityLatestSubscriptionSubscriptionAddOnsItemAddOn';

export type AccountWebhookEntityLatestSubscriptionSubscriptionAddOnsItem = {
  /**
   * @maxLength 10
   * @nullable
   */
  Uid?: string | null;
  /** @nullable */
  _objectType?: string | null;
  Created: string;
  Updated: string;
  /** `1` - Monthly, `2` - Yearly, `3` - Quarterly, `4` - One Time */
  BillingRenewalTerm?: AccountWebhookEntityLatestSubscriptionSubscriptionAddOnsItemBillingRenewalTerm;
  /** @nullable */
  AddOn?: AccountWebhookEntityLatestSubscriptionSubscriptionAddOnsItemAddOn;
  /** @nullable */
  Quantity?: number | null;
  StartDate?: string;
  /** @nullable */
  EndDate?: string | null;
  /** @nullable */
  ExpirationDate?: string | null;
  /** @nullable */
  RenewalDate?: string | null;
  /** @nullable */
  NewRequiredQuantity?: number | null;
  /** @nullable */
  Rate?: number | null;
};
