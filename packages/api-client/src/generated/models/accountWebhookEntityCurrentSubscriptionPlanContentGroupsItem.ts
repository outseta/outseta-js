// @ts-nocheck

export type AccountWebhookEntityCurrentSubscriptionPlanContentGroupsItem = {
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
   * @minLength 1
   * @maxLength 50
   */
  Name: string;
  /**
   * @maxLength 1024
   * @nullable
   */
  AccessDeniedPath?: string | null;
  AllowAnyAuthenticatedUser?: boolean;
};
