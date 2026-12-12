// @ts-nocheck

export type AccountWebhookEntityStripePaymentMethodsItem = {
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
  /** @nullable */
  Card_Brand?: string | null;
  /** @nullable */
  Card_ExpMonth?: number | null;
  /** @nullable */
  Card_ExpYear?: number | null;
  /** @nullable */
  Card_Wallet_Type?: string | null;
  /** @nullable */
  BankName?: string | null;
  /** @nullable */
  Last4?: string | null;
  /** @nullable */
  Type?: string | null;
  /** @nullable */
  Label?: string | null;
};
