// @ts-nocheck

/**
 * Request body for POST and PUT /api/v1/support/settings/blocked-senders.
 */
export interface BlockedSendersRequest {
  /**
   * Each entry is a full address (person@example.com) or a domain (@example.com).
   * @nullable
   */
  Entries?: string[] | null;
}
