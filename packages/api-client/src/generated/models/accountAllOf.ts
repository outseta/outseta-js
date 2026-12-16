// @ts-nocheck
import type { AccountAllOfBillingAddress } from './accountAllOfBillingAddress';
import type { AccountAllOfMailingAddress } from './accountAllOfMailingAddress';
import type { AccountStage } from './accountStage';
import type { AccountAllOfPaymentInformation } from './accountAllOfPaymentInformation';
import type { PersonAccount } from './personAccount';
import type { StripeInvoice } from './stripeInvoice';
import type { StripePaymentMethod } from './stripePaymentMethod';
import type { StripeSubscription } from './stripeSubscription';
import type { Subscription } from './subscription';
import type { Deal } from './deal';
import type { AccountTaxId } from './accountTaxId';
import type { StripeProduct } from './stripeProduct';
import type { AccountAllOfCurrentSubscription } from './accountAllOfCurrentSubscription';
import type { AccountAllOfTenantBillingSystem } from './accountAllOfTenantBillingSystem';
import type { AccountAllOfLatestSubscription } from './accountAllOfLatestSubscription';
import type { AccountAllOfPrimaryContact } from './accountAllOfPrimaryContact';
import type { AccountAllOfPrimarySubscription } from './accountAllOfPrimarySubscription';
import type { AccountAllOfPrimaryStripeSubscription } from './accountAllOfPrimaryStripeSubscription';
import type { AccountAllOfEngagementMetrics } from './accountAllOfEngagementMetrics';
import type { AccountAllOfStripeCheckoutMetadata } from './accountAllOfStripeCheckoutMetadata';

export type AccountAllOf = {
  /**
   * @minLength 1
   * @maxLength 250
   */
  Name: string;
  /**
   * @maxLength 250
   * @nullable
   */
  ClientIdentifier?: string | null;
  /**
   * @maxLength 3
   * @nullable
   */
  Currency?: string | null;
  /** @nullable */
  InvoiceNotes?: string | null;
  IsDemo?: boolean;
  /** @nullable */
  BillingAddress?: AccountAllOfBillingAddress;
  /** @nullable */
  MailingAddress?: AccountAllOfMailingAddress;
  AccountStage?: AccountStage;
  /** @nullable */
  PaymentInformation?: AccountAllOfPaymentInformation;
  /** @nullable */
  PersonAccount?: PersonAccount[] | null;
  /**
   * @maxLength 50
   * @nullable
   */
  StripeDefaultPaymentMethodId?: string | null;
  /** @nullable */
  StripeInvoices?: StripeInvoice[] | null;
  /** @nullable */
  StripePaymentMethods?: StripePaymentMethod[] | null;
  /** @nullable */
  StripeSubscriptions?: StripeSubscription[] | null;
  /** @nullable */
  Subscriptions?: Subscription[] | null;
  /** @nullable */
  Deals?: Deal[] | null;
  /** @nullable */
  LastLoginDateTime?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl1?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl2?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl3?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl4?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl5?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl6?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl7?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl8?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl9?: string | null;
  /**
   * @maxLength 255
   * @nullable
   */
  AccountSpecificPageUrl10?: string | null;
  /** @nullable */
  RewardFulReferralId?: string | null;
  /**
   * @maxLength 36
   * @nullable
   */
  ToltReferralId?: string | null;
  /** @nullable */
  TaxIds?: AccountTaxId[] | null;
  /**
   * @maxLength 20
   * @nullable
   */
  TaxStatus?: string | null;
  /** @nullable */
  AccountStageLabel?: string | null;
  /** @nullable */
  CurrentStripeProducts?: string | null;
  /** @nullable */
  CurrentStripeProductInstances?: StripeProduct[] | null;
  /** @nullable */
  CurrentSubscription?: AccountAllOfCurrentSubscription;
  /** @nullable */
  DomainName?: string | null;
  /** @nullable */
  TenantBillingSystem?: AccountAllOfTenantBillingSystem;
  HasLoggedIn?: boolean;
  /** @nullable */
  LatestSubscription?: AccountAllOfLatestSubscription;
  LifetimeRevenue?: number;
  /** @nullable */
  NextStripeInvoiceDate?: string | null;
  /** @nullable */
  Nonce?: string | null;
  /** @nullable */
  PrimaryContact?: AccountAllOfPrimaryContact;
  /** @nullable */
  PrimarySubscription?: AccountAllOfPrimarySubscription;
  /** @nullable */
  PrimaryStripeSubscription?: AccountAllOfPrimaryStripeSubscription;
  /** @nullable */
  EngagementMetrics?: AccountAllOfEngagementMetrics;
  /** @nullable */
  RecaptchaToken?: string | null;
  /** @nullable */
  StripeCheckoutMetadata?: AccountAllOfStripeCheckoutMetadata;
  /** @nullable */
  StripeNextInvoiceSequence?: number | null;
  /** @nullable */
  StripePrice?: string[] | null;
  /** @nullable */
  StripePriceIds?: string | null;
  /** @nullable */
  StripePromotionCode?: string | null;
  /** @nullable */
  TaxId?: string | null;
  TaxIdIsInvalid?: boolean;
  /** @nullable */
  TaxIdType?: string | null;
  /** @nullable */
  WebflowSlug?: string | null;
  [key: string]: unknown | null;
};
