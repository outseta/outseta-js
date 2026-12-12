// @ts-nocheck

export interface AbstractBean {
  /**
   * @maxLength 10
   * @nullable
   */
  Uid?: string | null;
  /** @nullable */
  _objectType?: string | null;
  readonly Created: string;
  readonly Updated: string;
}
