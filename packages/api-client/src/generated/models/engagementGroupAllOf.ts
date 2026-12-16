// @ts-nocheck

export type EngagementGroupAllOf = {
  /**
   * @minLength 1
   * @maxLength 250
   */
  Name: string;
  /**
   * @minLength 1
   * @maxLength 250
   */
  SystemName: string;
  /** @nullable */
  MetricUids?: string[] | null;
};
