// @ts-nocheck

export type AccountWebhookEntityTaxIdsItem = {
  /**
   * @maxLength 10
   * @nullable
   */
  Uid?: string | null;
  /** @nullable */
  _objectType?: string | null;
  Created: string;
  Updated: string;
  /**
   * @maxLength 255
   * @nullable
   */
  StripeId?: string | null;
  IsLivemode?: boolean;
  /**
   * @maxLength 50
   * @nullable
   */
  TaxId?: string | null;
  /**
   * @maxLength 20
   * @nullable
   */
  TaxIdType?: string | null;
  IsInvalid?: boolean;
};
