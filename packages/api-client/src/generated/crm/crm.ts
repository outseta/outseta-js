// @ts-nocheck
import type {
  Account,
  AccountAddAccountBody,
  AccountAddAccountParams,
  AccountAddPersonToAccountBody,
  AccountCancelAccountBody,
  AccountExpireCurrentSubscriptionBody,
  AccountExtendRenewalBody,
  AccountExtendTrialBody,
  AccountGetAllAccounts200,
  AccountGetAllAccountsParams,
  AccountUpdateAccountBody,
  AccountUpdateMembershipBody,
  Deal,
  DealAddDealBody,
  DealGetAllDeals200,
  DealGetAllDealsParams,
  DealUpdateDealBody,
  Person,
  PersonAccount,
  PersonAddPersonBody,
  PersonForgotPasswordBody,
  PersonGetAllPeople200,
  PersonGetAllPeopleParams,
  PersonRequestMagicLinkBody,
  PersonSetTemporaryPasswordBody,
  PersonUpdatePersonBody,
  SegmentAddTagToEntityBody,
  SegmentGetTagsForEntity200,
  SegmentGetTagsForEntityParams,
  SegmentSetTagsForEntityBody
} from '.././models';

import { customFetch } from '../../client';

// https://stackoverflow.com/questions/49579094/typescript-conditional-types-filter-out-readonly-properties-pick-only-requir/49579497#49579497
type IfEquals<X, Y, A = X, B = never> = (<T>() => T extends X ? 1 : 2) extends <
T,
>() => T extends Y ? 1 : 2
? A
: B;

type WritableKeys<T> = {
[P in keyof T]-?: IfEquals<
  { [Q in P]: T[P] },
  { -readonly [Q in P]: T[P] },
  P
>;
}[keyof T];

type UnionToIntersection<U> =
  (U extends any ? (k: U)=>void : never) extends ((k: infer I)=>void) ? I : never;
type DistributeReadOnlyOverUnions<T> = T extends any ? NonReadonly<T> : never;

type Writable<T> = Pick<T, WritableKeys<T>>;
type NonReadonly<T> = [T] extends [UnionToIntersection<T>] ? {
  [P in keyof Writable<T>]: T[P] extends object
    ? NonReadonly<NonNullable<T[P]>>
    : T[P];
} : DistributeReadOnlyOverUnions<T>;


/**
 * Returns the deals associated with your account.
 * @summary Retrieve all deals.
 */
export type dealGetAllDealsResponse200 = {
  data: DealGetAllDeals200
  status: 200
}

export type dealGetAllDealsResponse400 = {
  data: void
  status: 400
}

export type dealGetAllDealsResponse401 = {
  data: void
  status: 401
}
    
export type dealGetAllDealsResponseSuccess = (dealGetAllDealsResponse200) & {
  headers: Headers;
};
export type dealGetAllDealsResponseError = (dealGetAllDealsResponse400 | dealGetAllDealsResponse401) & {
  headers: Headers;
};

export type dealGetAllDealsResponse = (dealGetAllDealsResponseSuccess | dealGetAllDealsResponseError)

export const getDealGetAllDealsUrl = (params?: DealGetAllDealsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    
    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/crm/deals?${stringifiedParams}` : `/api/v1/crm/deals`
}

export const dealGetAllDeals = async (params?: DealGetAllDealsParams, options?: RequestInit): Promise<dealGetAllDealsResponse> => {
  
  return customFetch<dealGetAllDealsResponse>(getDealGetAllDealsUrl(params),
  {      
    ...options,
    method: 'GET'
    
    
  }
);}


/**
 * @summary Add a new deal.
 */
export type dealAddDealResponse200 = {
  data: Deal
  status: 200
}

export type dealAddDealResponse401 = {
  data: void
  status: 401
}
    
export type dealAddDealResponseSuccess = (dealAddDealResponse200) & {
  headers: Headers;
};
export type dealAddDealResponseError = (dealAddDealResponse401) & {
  headers: Headers;
};

export type dealAddDealResponse = (dealAddDealResponseSuccess | dealAddDealResponseError)

export const getDealAddDealUrl = () => {


  

  return `/api/v1/crm/deals`
}

export const dealAddDeal = async (dealAddDealBody: NonReadonly<DealAddDealBody>, options?: RequestInit): Promise<dealAddDealResponse> => {
  
  return customFetch<dealAddDealResponse>(getDealAddDealUrl(),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      dealAddDealBody,)
  }
);}


/**
 * @summary Retrieve a deal.
 */
export type dealGetDealResponse200 = {
  data: Deal
  status: 200
}

export type dealGetDealResponse400 = {
  data: void
  status: 400
}

export type dealGetDealResponse401 = {
  data: void
  status: 401
}

export type dealGetDealResponse404 = {
  data: void
  status: 404
}
    
export type dealGetDealResponseSuccess = (dealGetDealResponse200) & {
  headers: Headers;
};
export type dealGetDealResponseError = (dealGetDealResponse400 | dealGetDealResponse401 | dealGetDealResponse404) & {
  headers: Headers;
};

export type dealGetDealResponse = (dealGetDealResponseSuccess | dealGetDealResponseError)

export const getDealGetDealUrl = (dealUid: string | null,) => {


  

  return `/api/v1/crm/deals/${dealUid}`
}

export const dealGetDeal = async (dealUid: string | null, options?: RequestInit): Promise<dealGetDealResponse> => {
  
  return customFetch<dealGetDealResponse>(getDealGetDealUrl(dealUid),
  {      
    ...options,
    method: 'GET'
    
    
  }
);}


/**
 * @summary Update a deal.
 */
export type dealUpdateDealResponse200 = {
  data: Deal
  status: 200
}

export type dealUpdateDealResponse400 = {
  data: void
  status: 400
}

export type dealUpdateDealResponse401 = {
  data: void
  status: 401
}

export type dealUpdateDealResponse404 = {
  data: void
  status: 404
}
    
export type dealUpdateDealResponseSuccess = (dealUpdateDealResponse200) & {
  headers: Headers;
};
export type dealUpdateDealResponseError = (dealUpdateDealResponse400 | dealUpdateDealResponse401 | dealUpdateDealResponse404) & {
  headers: Headers;
};

export type dealUpdateDealResponse = (dealUpdateDealResponseSuccess | dealUpdateDealResponseError)

export const getDealUpdateDealUrl = (dealUid: string | null,) => {


  

  return `/api/v1/crm/deals/${dealUid}`
}

export const dealUpdateDeal = async (dealUid: string | null,
    dealUpdateDealBody: NonReadonly<DealUpdateDealBody>, options?: RequestInit): Promise<dealUpdateDealResponse> => {
  
  return customFetch<dealUpdateDealResponse>(getDealUpdateDealUrl(dealUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      dealUpdateDealBody,)
  }
);}


/**
 * @summary Delete a deal.
 */
export type dealDeleteDealResponse200 = {
  data: Blob
  status: 200
}

export type dealDeleteDealResponse400 = {
  data: void
  status: 400
}

export type dealDeleteDealResponse401 = {
  data: void
  status: 401
}

export type dealDeleteDealResponse404 = {
  data: void
  status: 404
}
    
export type dealDeleteDealResponseSuccess = (dealDeleteDealResponse200) & {
  headers: Headers;
};
export type dealDeleteDealResponseError = (dealDeleteDealResponse400 | dealDeleteDealResponse401 | dealDeleteDealResponse404) & {
  headers: Headers;
};

export type dealDeleteDealResponse = (dealDeleteDealResponseSuccess | dealDeleteDealResponseError)

export const getDealDeleteDealUrl = (dealUid: string | null,) => {


  

  return `/api/v1/crm/deals/${dealUid}`
}

export const dealDeleteDeal = async (dealUid: string | null, options?: RequestInit): Promise<dealDeleteDealResponse> => {
  
  return customFetch<dealDeleteDealResponse>(getDealDeleteDealUrl(dealUid),
  {      
    ...options,
    method: 'DELETE'
    
    
  }
);}


/**
 * This is the same endpoint the sign up embed uses to create accounts. At a minimum you
must pass one Primary Contact with an Email address. With Outseta billing, also pass one
Subscription record with a reference to a Plan and a BillingRenewalTerm (1 = Monthly,
2 = Yearly, 3 = Quarterly, 4 = One Time). With Stripe billing, do not pass Subscriptions;
to start a purchase, pass StripePrice as an array of Stripe price ID strings (e.g.
["price_123"]). Other fields (e.g. Account Name, Billing Address, Payment
Information, etc.) can be passed as desired. A confirmation email will be sent to the
user unless you've specifically toggled this option off on the AUTH > SIGN UP AND LOGIN
page.
 * @summary Register a new account.
 */
export type registrationRegisterAccountResponse200 = {
  data: Account
  status: 200
}
    
export type registrationRegisterAccountResponseSuccess = (registrationRegisterAccountResponse200) & {
  headers: Headers;
};
;

export type registrationRegisterAccountResponse = (registrationRegisterAccountResponseSuccess)

export const getRegistrationRegisterAccountUrl = () => {


  

  return `/api/v1/crm/registrations`
}

export const registrationRegisterAccount = async (account: NonReadonly<Account>, options?: RequestInit): Promise<registrationRegisterAccountResponse> => {
  
  return customFetch<registrationRegisterAccountResponse>(getRegistrationRegisterAccountUrl(),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      account,)
  }
);}


/**
 * Send the uids of the tags to add. Tags that the record already carries stay on it, and
naming one of them again changes nothing, so the same request is safe to repeat. To
replace the whole set instead, use PUT on this same path.
            
A tag belongs to one entity type, so use tags whose EntityType matches this record.
List them with GET /attribute/tags. A uid in the list that names no tag is skipped.
 * @summary Add tags to a record.
 */
export type segmentAddTagToEntityResponse200 = {
  data: Blob
  status: 200
}

export type segmentAddTagToEntityResponse400 = {
  data: void
  status: 400
}

export type segmentAddTagToEntityResponse401 = {
  data: void
  status: 401
}

export type segmentAddTagToEntityResponse404 = {
  data: void
  status: 404
}
    
export type segmentAddTagToEntityResponseSuccess = (segmentAddTagToEntityResponse200) & {
  headers: Headers;
};
export type segmentAddTagToEntityResponseError = (segmentAddTagToEntityResponse400 | segmentAddTagToEntityResponse401 | segmentAddTagToEntityResponse404) & {
  headers: Headers;
};

export type segmentAddTagToEntityResponse = (segmentAddTagToEntityResponseSuccess | segmentAddTagToEntityResponseError)

export const getSegmentAddTagToEntityUrl = (entityUid: string | null,) => {


  

  return `/api/v1/crm/segments/${entityUid}/tags`
}

export const segmentAddTagToEntity = async (entityUid: string | null,
    segmentAddTagToEntityBody: SegmentAddTagToEntityBody, options?: RequestInit): Promise<segmentAddTagToEntityResponse> => {
  
  return customFetch<segmentAddTagToEntityResponse>(getSegmentAddTagToEntityUrl(entityUid),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      segmentAddTagToEntityBody,)
  }
);}


/**
 * Returns the tags themselves, not the links that hold them. The same tags are also
available on the record: ask for them with the fields parameter, for example
fields=Uid,Tags.Uid,Tags.Name,Tags.TagColor. Tags cost an extra query, so the record
leaves them out unless fields names Tags or is a plain wildcard.
 * @summary Retrieve the tags on a record.
 */
export type segmentGetTagsForEntityResponse200 = {
  data: SegmentGetTagsForEntity200
  status: 200
}

export type segmentGetTagsForEntityResponse400 = {
  data: void
  status: 400
}

export type segmentGetTagsForEntityResponse401 = {
  data: void
  status: 401
}
    
export type segmentGetTagsForEntityResponseSuccess = (segmentGetTagsForEntityResponse200) & {
  headers: Headers;
};
export type segmentGetTagsForEntityResponseError = (segmentGetTagsForEntityResponse400 | segmentGetTagsForEntityResponse401) & {
  headers: Headers;
};

export type segmentGetTagsForEntityResponse = (segmentGetTagsForEntityResponseSuccess | segmentGetTagsForEntityResponseError)

export const getSegmentGetTagsForEntityUrl = (entityUid: string | null,
    params?: SegmentGetTagsForEntityParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    
    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/crm/segments/${entityUid}/tags?${stringifiedParams}` : `/api/v1/crm/segments/${entityUid}/tags`
}

export const segmentGetTagsForEntity = async (entityUid: string | null,
    params?: SegmentGetTagsForEntityParams, options?: RequestInit): Promise<segmentGetTagsForEntityResponse> => {
  
  return customFetch<segmentGetTagsForEntityResponse>(getSegmentGetTagsForEntityUrl(entityUid,params),
  {      
    ...options,
    method: 'GET'
    
    
  }
);}


/**
 * Send the full set of tags the record must end with. A tag that the list leaves out is
taken off the record, and one that the list names is added. Send an empty list to take
every tag off. To add tags without disturbing the others, use POST on this same path.
            
A tag belongs to one entity type, so use tags whose EntityType matches this record.
List them with GET /attribute/tags. A uid in the list that names no tag is skipped.
 * @summary Replace the tags on a record.
 */
export type segmentSetTagsForEntityResponse200 = {
  data: Blob
  status: 200
}

export type segmentSetTagsForEntityResponse400 = {
  data: void
  status: 400
}

export type segmentSetTagsForEntityResponse401 = {
  data: void
  status: 401
}

export type segmentSetTagsForEntityResponse404 = {
  data: void
  status: 404
}
    
export type segmentSetTagsForEntityResponseSuccess = (segmentSetTagsForEntityResponse200) & {
  headers: Headers;
};
export type segmentSetTagsForEntityResponseError = (segmentSetTagsForEntityResponse400 | segmentSetTagsForEntityResponse401 | segmentSetTagsForEntityResponse404) & {
  headers: Headers;
};

export type segmentSetTagsForEntityResponse = (segmentSetTagsForEntityResponseSuccess | segmentSetTagsForEntityResponseError)

export const getSegmentSetTagsForEntityUrl = (entityUid: string | null,) => {


  

  return `/api/v1/crm/segments/${entityUid}/tags`
}

export const segmentSetTagsForEntity = async (entityUid: string | null,
    segmentSetTagsForEntityBody: SegmentSetTagsForEntityBody, options?: RequestInit): Promise<segmentSetTagsForEntityResponse> => {
  
  return customFetch<segmentSetTagsForEntityResponse>(getSegmentSetTagsForEntityUrl(entityUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      segmentSetTagsForEntityBody,)
  }
);}


/**
 * The tag itself is kept and stays available for other records. If the record does not
carry the tag, nothing changes and the call still succeeds.
 * @summary Remove one tag from a record.
 */
export type segmentRemoveTagFromEntityResponse200 = {
  data: Blob
  status: 200
}

export type segmentRemoveTagFromEntityResponse400 = {
  data: void
  status: 400
}

export type segmentRemoveTagFromEntityResponse401 = {
  data: void
  status: 401
}

export type segmentRemoveTagFromEntityResponse404 = {
  data: void
  status: 404
}
    
export type segmentRemoveTagFromEntityResponseSuccess = (segmentRemoveTagFromEntityResponse200) & {
  headers: Headers;
};
export type segmentRemoveTagFromEntityResponseError = (segmentRemoveTagFromEntityResponse400 | segmentRemoveTagFromEntityResponse401 | segmentRemoveTagFromEntityResponse404) & {
  headers: Headers;
};

export type segmentRemoveTagFromEntityResponse = (segmentRemoveTagFromEntityResponseSuccess | segmentRemoveTagFromEntityResponseError)

export const getSegmentRemoveTagFromEntityUrl = (entityUid: string | null,
    tagUid: string | null,) => {


  

  return `/api/v1/crm/segments/${entityUid}/tags/${tagUid}`
}

export const segmentRemoveTagFromEntity = async (entityUid: string | null,
    tagUid: string | null, options?: RequestInit): Promise<segmentRemoveTagFromEntityResponse> => {
  
  return customFetch<segmentRemoveTagFromEntityResponse>(getSegmentRemoveTagFromEntityUrl(entityUid,tagUid),
  {      
    ...options,
    method: 'DELETE'
    
    
  }
);}


/**
 * Optionally filtered by segment (segmentUid) or search query (q).
 * @summary Retrieve all accounts.
 */
export type accountGetAllAccountsResponse200 = {
  data: AccountGetAllAccounts200
  status: 200
}

export type accountGetAllAccountsResponse400 = {
  data: void
  status: 400
}

export type accountGetAllAccountsResponse401 = {
  data: void
  status: 401
}
    
export type accountGetAllAccountsResponseSuccess = (accountGetAllAccountsResponse200) & {
  headers: Headers;
};
export type accountGetAllAccountsResponseError = (accountGetAllAccountsResponse400 | accountGetAllAccountsResponse401) & {
  headers: Headers;
};

export type accountGetAllAccountsResponse = (accountGetAllAccountsResponseSuccess | accountGetAllAccountsResponseError)

export const getAccountGetAllAccountsUrl = (params?: AccountGetAllAccountsParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    
    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/crm/accounts?${stringifiedParams}` : `/api/v1/crm/accounts`
}

export const accountGetAllAccounts = async (params?: AccountGetAllAccountsParams, options?: RequestInit): Promise<accountGetAllAccountsResponse> => {
  
  return customFetch<accountGetAllAccountsResponse>(getAccountGetAllAccountsUrl(params),
  {      
    ...options,
    method: 'GET'
    
    
  }
);}


/**
 * To add an account with an existing person, the Account payload include something like this:
{ ... other Account properties ..., "PersonAccount": [ { "Person": { "Uid": [personUid] }, "IsPrimary": "true" } ] }
 * @summary Add a new account.
 */
export type accountAddAccountResponse200 = {
  data: Blob
  status: 200
}

export type accountAddAccountResponse401 = {
  data: void
  status: 401
}
    
export type accountAddAccountResponseSuccess = (accountAddAccountResponse200) & {
  headers: Headers;
};
export type accountAddAccountResponseError = (accountAddAccountResponse401) & {
  headers: Headers;
};

export type accountAddAccountResponse = (accountAddAccountResponseSuccess | accountAddAccountResponseError)

export const getAccountAddAccountUrl = (params?: AccountAddAccountParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    
    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/crm/accounts?${stringifiedParams}` : `/api/v1/crm/accounts`
}

export const accountAddAccount = async (accountAddAccountBody: NonReadonly<AccountAddAccountBody>,
    params?: AccountAddAccountParams, options?: RequestInit): Promise<accountAddAccountResponse> => {
  
  return customFetch<accountAddAccountResponse>(getAccountAddAccountUrl(params),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountAddAccountBody,)
  }
);}


/**
 * @summary Retrieve an account.
 */
export type accountGetAccountResponse200 = {
  data: Account
  status: 200
}

export type accountGetAccountResponse400 = {
  data: void
  status: 400
}

export type accountGetAccountResponse401 = {
  data: void
  status: 401
}

export type accountGetAccountResponse404 = {
  data: void
  status: 404
}
    
export type accountGetAccountResponseSuccess = (accountGetAccountResponse200) & {
  headers: Headers;
};
export type accountGetAccountResponseError = (accountGetAccountResponse400 | accountGetAccountResponse401 | accountGetAccountResponse404) & {
  headers: Headers;
};

export type accountGetAccountResponse = (accountGetAccountResponseSuccess | accountGetAccountResponseError)

export const getAccountGetAccountUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}`
}

export const accountGetAccount = async (accountUid: string | null, options?: RequestInit): Promise<accountGetAccountResponse> => {
  
  return customFetch<accountGetAccountResponse>(getAccountGetAccountUrl(accountUid),
  {      
    ...options,
    method: 'GET'
    
    
  }
);}


/**
 * @summary Delete an account record.
 */
export type accountDeleteAccountResponse200 = {
  data: Blob
  status: 200
}

export type accountDeleteAccountResponse400 = {
  data: void
  status: 400
}

export type accountDeleteAccountResponse401 = {
  data: void
  status: 401
}

export type accountDeleteAccountResponse404 = {
  data: void
  status: 404
}
    
export type accountDeleteAccountResponseSuccess = (accountDeleteAccountResponse200) & {
  headers: Headers;
};
export type accountDeleteAccountResponseError = (accountDeleteAccountResponse400 | accountDeleteAccountResponse401 | accountDeleteAccountResponse404) & {
  headers: Headers;
};

export type accountDeleteAccountResponse = (accountDeleteAccountResponseSuccess | accountDeleteAccountResponseError)

export const getAccountDeleteAccountUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}`
}

export const accountDeleteAccount = async (accountUid: string | null, options?: RequestInit): Promise<accountDeleteAccountResponse> => {
  
  return customFetch<accountDeleteAccountResponse>(getAccountDeleteAccountUrl(accountUid),
  {      
    ...options,
    method: 'DELETE'
    
    
  }
);}


/**
 * You can update one or multiple properties on the object. Any property that you
include in the json schema will be updated. To update custom properties just
include them in the same way that they are included when you do a get on the object.
 * @summary Update account information.
 */
export type accountUpdateAccountResponse200 = {
  data: Account
  status: 200
}

export type accountUpdateAccountResponse400 = {
  data: void
  status: 400
}

export type accountUpdateAccountResponse401 = {
  data: void
  status: 401
}

export type accountUpdateAccountResponse404 = {
  data: void
  status: 404
}
    
export type accountUpdateAccountResponseSuccess = (accountUpdateAccountResponse200) & {
  headers: Headers;
};
export type accountUpdateAccountResponseError = (accountUpdateAccountResponse400 | accountUpdateAccountResponse401 | accountUpdateAccountResponse404) & {
  headers: Headers;
};

export type accountUpdateAccountResponse = (accountUpdateAccountResponseSuccess | accountUpdateAccountResponseError)

export const getAccountUpdateAccountUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}`
}

export const accountUpdateAccount = async (accountUid: string | null,
    accountUpdateAccountBody: NonReadonly<AccountUpdateAccountBody>, options?: RequestInit): Promise<accountUpdateAccountResponse> => {
  
  return customFetch<accountUpdateAccountResponse>(getAccountUpdateAccountUrl(accountUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountUpdateAccountBody,)
  }
);}


/**
 * @summary Add a person to an existing account. Set sendWelcomeEmail=true to send a welcome email to the person added.
 */
export type accountAddPersonToAccountResponse200 = {
  data: PersonAccount
  status: 200
}

export type accountAddPersonToAccountResponse400 = {
  data: void
  status: 400
}

export type accountAddPersonToAccountResponse401 = {
  data: void
  status: 401
}

export type accountAddPersonToAccountResponse404 = {
  data: void
  status: 404
}
    
export type accountAddPersonToAccountResponseSuccess = (accountAddPersonToAccountResponse200) & {
  headers: Headers;
};
export type accountAddPersonToAccountResponseError = (accountAddPersonToAccountResponse400 | accountAddPersonToAccountResponse401 | accountAddPersonToAccountResponse404) & {
  headers: Headers;
};

export type accountAddPersonToAccountResponse = (accountAddPersonToAccountResponseSuccess | accountAddPersonToAccountResponseError)

export const getAccountAddPersonToAccountUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/memberships`
}

export const accountAddPersonToAccount = async (accountUid: string | null,
    accountAddPersonToAccountBody: NonReadonly<AccountAddPersonToAccountBody>, options?: RequestInit): Promise<accountAddPersonToAccountResponse> => {
  
  return customFetch<accountAddPersonToAccountResponse>(getAccountAddPersonToAccountUrl(accountUid),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountAddPersonToAccountBody,)
  }
);}


/**
 * Update the membership that links a person to an account — for example, to make a different
person the account's primary contact. The membershipUid identifies which membership to update;
send the changed PersonAccount fields (such as IsPrimary) in the request body.
 * @summary Update an account membership.
 */
export type accountUpdateMembershipResponse200 = {
  data: Blob
  status: 200
}

export type accountUpdateMembershipResponse400 = {
  data: void
  status: 400
}

export type accountUpdateMembershipResponse401 = {
  data: void
  status: 401
}

export type accountUpdateMembershipResponse404 = {
  data: void
  status: 404
}
    
export type accountUpdateMembershipResponseSuccess = (accountUpdateMembershipResponse200) & {
  headers: Headers;
};
export type accountUpdateMembershipResponseError = (accountUpdateMembershipResponse400 | accountUpdateMembershipResponse401 | accountUpdateMembershipResponse404) & {
  headers: Headers;
};

export type accountUpdateMembershipResponse = (accountUpdateMembershipResponseSuccess | accountUpdateMembershipResponseError)

export const getAccountUpdateMembershipUrl = (accountUid: string | null,
    membershipUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/memberships/${membershipUid}`
}

export const accountUpdateMembership = async (accountUid: string | null,
    membershipUid: string | null,
    accountUpdateMembershipBody: NonReadonly<AccountUpdateMembershipBody>, options?: RequestInit): Promise<accountUpdateMembershipResponse> => {
  
  return customFetch<accountUpdateMembershipResponse>(getAccountUpdateMembershipUrl(accountUid,membershipUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountUpdateMembershipBody,)
  }
);}


/**
 * Note that you cannot remove the primary contact of an account.
 * @summary Remove a person from an account.
 */
export type accountDeleteMembershipResponse200 = {
  data: Blob
  status: 200
}

export type accountDeleteMembershipResponse400 = {
  data: void
  status: 400
}

export type accountDeleteMembershipResponse401 = {
  data: void
  status: 401
}

export type accountDeleteMembershipResponse404 = {
  data: void
  status: 404
}
    
export type accountDeleteMembershipResponseSuccess = (accountDeleteMembershipResponse200) & {
  headers: Headers;
};
export type accountDeleteMembershipResponseError = (accountDeleteMembershipResponse400 | accountDeleteMembershipResponse401 | accountDeleteMembershipResponse404) & {
  headers: Headers;
};

export type accountDeleteMembershipResponse = (accountDeleteMembershipResponseSuccess | accountDeleteMembershipResponseError)

export const getAccountDeleteMembershipUrl = (accountUid: string | null,
    membershipUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/memberships/${membershipUid}`
}

export const accountDeleteMembership = async (accountUid: string | null,
    membershipUid: string | null, options?: RequestInit): Promise<accountDeleteMembershipResponse> => {
  
  return customFetch<accountDeleteMembershipResponse>(getAccountDeleteMembershipUrl(accountUid,membershipUid),
  {      
    ...options,
    method: 'DELETE'
    
    
  }
);}


/**
 * The account needs to be in subscribing stage. The stage will automatically change over to
cancelling. If the account has a subscription attached to it then at the subscription
renewal the subscription will end and the account will be automatically set to expired.
 * @summary Add a cancellation request to an account.
 */
export type accountCancelAccountResponse200 = {
  data: Blob
  status: 200
}

export type accountCancelAccountResponse400 = {
  data: void
  status: 400
}

export type accountCancelAccountResponse401 = {
  data: void
  status: 401
}

export type accountCancelAccountResponse404 = {
  data: void
  status: 404
}
    
export type accountCancelAccountResponseSuccess = (accountCancelAccountResponse200) & {
  headers: Headers;
};
export type accountCancelAccountResponseError = (accountCancelAccountResponse400 | accountCancelAccountResponse401 | accountCancelAccountResponse404) & {
  headers: Headers;
};

export type accountCancelAccountResponse = (accountCancelAccountResponseSuccess | accountCancelAccountResponseError)

export const getAccountCancelAccountUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/cancel`
}

export const accountCancelAccount = async (accountUid: string | null,
    accountCancelAccountBody: NonReadonly<AccountCancelAccountBody>, options?: RequestInit): Promise<accountCancelAccountResponse> => {
  
  return customFetch<accountCancelAccountResponse>(getAccountCancelAccountUrl(accountUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountCancelAccountBody,)
  }
);}


/**
 * @summary Remove a previous cancellation request from an account.
 */
export type accountRemoveCancellationResponse200 = {
  data: Blob
  status: 200
}

export type accountRemoveCancellationResponse400 = {
  data: void
  status: 400
}

export type accountRemoveCancellationResponse401 = {
  data: void
  status: 401
}

export type accountRemoveCancellationResponse404 = {
  data: void
  status: 404
}
    
export type accountRemoveCancellationResponseSuccess = (accountRemoveCancellationResponse200) & {
  headers: Headers;
};
export type accountRemoveCancellationResponseError = (accountRemoveCancellationResponse400 | accountRemoveCancellationResponse401 | accountRemoveCancellationResponse404) & {
  headers: Headers;
};

export type accountRemoveCancellationResponse = (accountRemoveCancellationResponseSuccess | accountRemoveCancellationResponseError)

export const getAccountRemoveCancellationUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/remove-cancellation`
}

export const accountRemoveCancellation = async (accountUid: string | null, options?: RequestInit): Promise<accountRemoveCancellationResponse> => {
  
  return customFetch<accountRemoveCancellationResponse>(getAccountRemoveCancellationUrl(accountUid),
  {      
    ...options,
    method: 'PUT'
    
    
  }
);}


/**
 * @summary Extend the date that a trial subscription expires.
 */
export type accountExtendTrialResponse200 = {
  data: Blob
  status: 200
}

export type accountExtendTrialResponse400 = {
  data: void
  status: 400
}

export type accountExtendTrialResponse401 = {
  data: void
  status: 401
}

export type accountExtendTrialResponse404 = {
  data: void
  status: 404
}
    
export type accountExtendTrialResponseSuccess = (accountExtendTrialResponse200) & {
  headers: Headers;
};
export type accountExtendTrialResponseError = (accountExtendTrialResponse400 | accountExtendTrialResponse401 | accountExtendTrialResponse404) & {
  headers: Headers;
};

export type accountExtendTrialResponse = (accountExtendTrialResponseSuccess | accountExtendTrialResponseError)

export const getAccountExtendTrialUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/extend-trial`
}

export const accountExtendTrial = async (accountUid: string | null,
    accountExtendTrialBody: AccountExtendTrialBody, options?: RequestInit): Promise<accountExtendTrialResponse> => {
  
  return customFetch<accountExtendTrialResponse>(getAccountExtendTrialUrl(accountUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountExtendTrialBody,)
  }
);}


/**
 * Acts on the account's current subscription. The account must be in the Subscribing,
Cancelling, Trialing, CancellingTrial or PastDue stage, and the request is rejected when
a future subscription (a scheduled plan change) is waiting to start on the account.
            
ToDate is the new renewal date. It must be after the subscription's start date, on or
after the date of the subscription's latest invoice, and not later than ExpirationDate.
Moving the renewal date earlier gives no credit for the rest of the current term.
            
ExpirationDate is the date the subscription ends. Outseta ends the subscription when it
reaches this date and sets its EndDate to it. When only ExpirationDate is sent and it is
before the current renewal date, the renewal date moves to the expiration date.
            
Every request sets the expiration date. If ExpirationDate is omitted, the subscription's
existing expiration date is removed, except when ToDate is later than it: then the
expiration date moves to ToDate. To remove the expiration date, send an empty body ({}).
To keep an expiration date while changing the renewal date, send both.
            
Times of day: ExpirationDate is first set to the time of day of the subscription's start
date, and the checks above compare ToDate with the time of day you send. For example, with
a subscription that started at 12:00 UTC, ToDate 2027-03-31T18:00:00Z is later than
ExpirationDate 2027-03-31T00:00:00Z and is rejected. Send ToDate with the time of day of the
current RenewalDate to avoid this. The saved renewal date keeps the time of day of the
current RenewalDate.
 * @summary Set the renewal date or expiration date of the current subscription.
 */
export type accountExtendRenewalResponse200 = {
  data: Blob
  status: 200
}

export type accountExtendRenewalResponse400 = {
  data: void
  status: 400
}

export type accountExtendRenewalResponse401 = {
  data: void
  status: 401
}

export type accountExtendRenewalResponse404 = {
  data: void
  status: 404
}
    
export type accountExtendRenewalResponseSuccess = (accountExtendRenewalResponse200) & {
  headers: Headers;
};
export type accountExtendRenewalResponseError = (accountExtendRenewalResponse400 | accountExtendRenewalResponse401 | accountExtendRenewalResponse404) & {
  headers: Headers;
};

export type accountExtendRenewalResponse = (accountExtendRenewalResponseSuccess | accountExtendRenewalResponseError)

export const getAccountExtendRenewalUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/extend-renewal`
}

export const accountExtendRenewal = async (accountUid: string | null,
    accountExtendRenewalBody: AccountExtendRenewalBody, options?: RequestInit): Promise<accountExtendRenewalResponse> => {
  
  return customFetch<accountExtendRenewalResponse>(getAccountExtendRenewalUrl(accountUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountExtendRenewalBody,)
  }
);}


/**
 * Pass personUid as a query parameter to send to a specific person, or personUid=* to send
to all people on the account. If no personUid is provided, the email is sent to the
primary contact. The email is sent even when the Registration confirmation email is
turned off under Email > Transactional emails.
 * @summary Send a confirmation email to people on an account.
 */
export type accountSendConfirmationEmailResponse200 = {
  data: Blob
  status: 200
}

export type accountSendConfirmationEmailResponse400 = {
  data: void
  status: 400
}

export type accountSendConfirmationEmailResponse401 = {
  data: void
  status: 401
}

export type accountSendConfirmationEmailResponse404 = {
  data: void
  status: 404
}
    
export type accountSendConfirmationEmailResponseSuccess = (accountSendConfirmationEmailResponse200) & {
  headers: Headers;
};
export type accountSendConfirmationEmailResponseError = (accountSendConfirmationEmailResponse400 | accountSendConfirmationEmailResponse401 | accountSendConfirmationEmailResponse404) & {
  headers: Headers;
};

export type accountSendConfirmationEmailResponse = (accountSendConfirmationEmailResponseSuccess | accountSendConfirmationEmailResponseError)

export const getAccountSendConfirmationEmailUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/send-confirmation-email`
}

export const accountSendConfirmationEmail = async (accountUid: string | null, options?: RequestInit): Promise<accountSendConfirmationEmailResponse> => {
  
  return customFetch<accountSendConfirmationEmailResponse>(getAccountSendConfirmationEmailUrl(accountUid),
  {      
    ...options,
    method: 'PUT'
    
    
  }
);}


/**
 * Applies to Outseta billing (v2) only. With Stripe Billing (v3), cancel the Stripe
subscription instead: POST /billing/stripe/subscriptions/{subscriptionUid}/cancel with
cancelImmediately=true.
            
The subscription and its add-ons end now, and the account moves to the Expired stage
(TrialExpired if it was in the Trialing stage). Any future subscription (a scheduled plan
change) is deleted. Unpaid invoices on the subscription are marked uncollectible, so no
more automatic payment attempts are made on them. You can still record a payment against
them. No call is made to Stripe, and the payment method is not changed.
            
The request is rejected when the account is already in the Expired or TrialExpired stage,
or when the subscription's renewal date is in the past.
            
The body is optional. Send CancelationReason and Comment to record why the account was
cancelled. Without a body, the reason records who made the request.
 * @summary Cancel an account's current subscription immediately.
 */
export type accountExpireCurrentSubscriptionResponse200 = {
  data: Blob
  status: 200
}

export type accountExpireCurrentSubscriptionResponse400 = {
  data: void
  status: 400
}

export type accountExpireCurrentSubscriptionResponse401 = {
  data: void
  status: 401
}

export type accountExpireCurrentSubscriptionResponse404 = {
  data: void
  status: 404
}
    
export type accountExpireCurrentSubscriptionResponseSuccess = (accountExpireCurrentSubscriptionResponse200) & {
  headers: Headers;
};
export type accountExpireCurrentSubscriptionResponseError = (accountExpireCurrentSubscriptionResponse400 | accountExpireCurrentSubscriptionResponse401 | accountExpireCurrentSubscriptionResponse404) & {
  headers: Headers;
};

export type accountExpireCurrentSubscriptionResponse = (accountExpireCurrentSubscriptionResponseSuccess | accountExpireCurrentSubscriptionResponseError)

export const getAccountExpireCurrentSubscriptionUrl = (accountUid: string | null,) => {


  

  return `/api/v1/crm/accounts/${accountUid}/expire-current-subscription`
}

export const accountExpireCurrentSubscription = async (accountUid: string | null,
    accountExpireCurrentSubscriptionBody: NonReadonly<AccountExpireCurrentSubscriptionBody>, options?: RequestInit): Promise<accountExpireCurrentSubscriptionResponse> => {
  
  return customFetch<accountExpireCurrentSubscriptionResponse>(getAccountExpireCurrentSubscriptionUrl(accountUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      accountExpireCurrentSubscriptionBody,)
  }
);}


/**
 * Returns the people associated with your account.
 * @summary Retrieve all people.
 */
export type personGetAllPeopleResponse200 = {
  data: PersonGetAllPeople200
  status: 200
}

export type personGetAllPeopleResponse401 = {
  data: void
  status: 401
}
    
export type personGetAllPeopleResponseSuccess = (personGetAllPeopleResponse200) & {
  headers: Headers;
};
export type personGetAllPeopleResponseError = (personGetAllPeopleResponse401) & {
  headers: Headers;
};

export type personGetAllPeopleResponse = (personGetAllPeopleResponseSuccess | personGetAllPeopleResponseError)

export const getPersonGetAllPeopleUrl = (params?: PersonGetAllPeopleParams,) => {
  const normalizedParams = new URLSearchParams();

  Object.entries(params || {}).forEach(([key, value]) => {
    
    if (value !== undefined) {
      normalizedParams.append(key, value === null ? 'null' : value.toString())
    }
  });

  const stringifiedParams = normalizedParams.toString();

  return stringifiedParams.length > 0 ? `/api/v1/crm/people?${stringifiedParams}` : `/api/v1/crm/people`
}

export const personGetAllPeople = async (params?: PersonGetAllPeopleParams, options?: RequestInit): Promise<personGetAllPeopleResponse> => {
  
  return customFetch<personGetAllPeopleResponse>(getPersonGetAllPeopleUrl(params),
  {      
    ...options,
    method: 'GET'
    
    
  }
);}


/**
 * @summary Add a new person.
 */
export type personAddPersonResponse200 = {
  data: Person
  status: 200
}

export type personAddPersonResponse401 = {
  data: void
  status: 401
}
    
export type personAddPersonResponseSuccess = (personAddPersonResponse200) & {
  headers: Headers;
};
export type personAddPersonResponseError = (personAddPersonResponse401) & {
  headers: Headers;
};

export type personAddPersonResponse = (personAddPersonResponseSuccess | personAddPersonResponseError)

export const getPersonAddPersonUrl = () => {


  

  return `/api/v1/crm/people`
}

export const personAddPerson = async (personAddPersonBody: NonReadonly<PersonAddPersonBody>, options?: RequestInit): Promise<personAddPersonResponse> => {
  
  return customFetch<personAddPersonResponse>(getPersonAddPersonUrl(),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      personAddPersonBody,)
  }
);}


/**
 * @summary Retrieve a person.
 */
export type personGetPersonResponse200 = {
  data: Person
  status: 200
}

export type personGetPersonResponse400 = {
  data: void
  status: 400
}

export type personGetPersonResponse401 = {
  data: void
  status: 401
}

export type personGetPersonResponse404 = {
  data: void
  status: 404
}
    
export type personGetPersonResponseSuccess = (personGetPersonResponse200) & {
  headers: Headers;
};
export type personGetPersonResponseError = (personGetPersonResponse400 | personGetPersonResponse401 | personGetPersonResponse404) & {
  headers: Headers;
};

export type personGetPersonResponse = (personGetPersonResponseSuccess | personGetPersonResponseError)

export const getPersonGetPersonUrl = (personUid: string | null,) => {


  

  return `/api/v1/crm/people/${personUid}`
}

export const personGetPerson = async (personUid: string | null, options?: RequestInit): Promise<personGetPersonResponse> => {
  
  return customFetch<personGetPersonResponse>(getPersonGetPersonUrl(personUid),
  {      
    ...options,
    method: 'GET'
    
    
  }
);}


/**
 * You can update one or multiple properties on the object. Any property that you
include in the json schema will be updated. To update custom properties just
include them in the same way that they are included when you do a get on the object.
 * @summary Update a person record.
 */
export type personUpdatePersonResponse200 = {
  data: Person
  status: 200
}

export type personUpdatePersonResponse400 = {
  data: void
  status: 400
}

export type personUpdatePersonResponse401 = {
  data: void
  status: 401
}

export type personUpdatePersonResponse404 = {
  data: void
  status: 404
}
    
export type personUpdatePersonResponseSuccess = (personUpdatePersonResponse200) & {
  headers: Headers;
};
export type personUpdatePersonResponseError = (personUpdatePersonResponse400 | personUpdatePersonResponse401 | personUpdatePersonResponse404) & {
  headers: Headers;
};

export type personUpdatePersonResponse = (personUpdatePersonResponseSuccess | personUpdatePersonResponseError)

export const getPersonUpdatePersonUrl = (personUid: string | null,) => {


  

  return `/api/v1/crm/people/${personUid}`
}

export const personUpdatePerson = async (personUid: string | null,
    personUpdatePersonBody: NonReadonly<PersonUpdatePersonBody>, options?: RequestInit): Promise<personUpdatePersonResponse> => {
  
  return customFetch<personUpdatePersonResponse>(getPersonUpdatePersonUrl(personUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      personUpdatePersonBody,)
  }
);}


/**
 * @summary Delete a person record.
 */
export type personDeletePersonResponse200 = {
  data: Blob
  status: 200
}

export type personDeletePersonResponse400 = {
  data: void
  status: 400
}

export type personDeletePersonResponse401 = {
  data: void
  status: 401
}

export type personDeletePersonResponse404 = {
  data: void
  status: 404
}
    
export type personDeletePersonResponseSuccess = (personDeletePersonResponse200) & {
  headers: Headers;
};
export type personDeletePersonResponseError = (personDeletePersonResponse400 | personDeletePersonResponse401 | personDeletePersonResponse404) & {
  headers: Headers;
};

export type personDeletePersonResponse = (personDeletePersonResponseSuccess | personDeletePersonResponseError)

export const getPersonDeletePersonUrl = (personUid: string | null,) => {


  

  return `/api/v1/crm/people/${personUid}`
}

export const personDeletePerson = async (personUid: string | null, options?: RequestInit): Promise<personDeletePersonResponse> => {
  
  return customFetch<personDeletePersonResponse>(getPersonDeletePersonUrl(personUid),
  {      
    ...options,
    method: 'DELETE'
    
    
  }
);}


/**
 * The user needs to update the password with the next login.
 * @summary Set a temporary password for a user.
 */
export type personSetTemporaryPasswordResponse200 = {
  data: Blob
  status: 200
}

export type personSetTemporaryPasswordResponse400 = {
  data: void
  status: 400
}

export type personSetTemporaryPasswordResponse401 = {
  data: void
  status: 401
}

export type personSetTemporaryPasswordResponse404 = {
  data: void
  status: 404
}
    
export type personSetTemporaryPasswordResponseSuccess = (personSetTemporaryPasswordResponse200) & {
  headers: Headers;
};
export type personSetTemporaryPasswordResponseError = (personSetTemporaryPasswordResponse400 | personSetTemporaryPasswordResponse401 | personSetTemporaryPasswordResponse404) & {
  headers: Headers;
};

export type personSetTemporaryPasswordResponse = (personSetTemporaryPasswordResponseSuccess | personSetTemporaryPasswordResponseError)

export const getPersonSetTemporaryPasswordUrl = (personUid: string | null,) => {


  

  return `/api/v1/crm/people/${personUid}/setTemporaryPassword`
}

export const personSetTemporaryPassword = async (personUid: string | null,
    personSetTemporaryPasswordBody: PersonSetTemporaryPasswordBody, options?: RequestInit): Promise<personSetTemporaryPasswordResponse> => {
  
  return customFetch<personSetTemporaryPasswordResponse>(getPersonSetTemporaryPasswordUrl(personUid),
  {      
    ...options,
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      personSetTemporaryPasswordBody,)
  }
);}


/**
 * Use this when a user is locked out of their authenticator. All prior recovery codes are
invalidated. Existing TOTP/Email mechanisms are intentionally left in place — the admin
returns the new codes to the user out of band, the user logs in with one, then re-enrolls
their device. Mirrors the temporary-password flow at SetTemporaryPassword.
 * @summary Regenerate 2FA recovery codes for a user.
 */
export type personRegenerateTwoFactorRecoveryCodesResponse200 = {
  data: Blob
  status: 200
}

export type personRegenerateTwoFactorRecoveryCodesResponse400 = {
  data: void
  status: 400
}

export type personRegenerateTwoFactorRecoveryCodesResponse401 = {
  data: void
  status: 401
}

export type personRegenerateTwoFactorRecoveryCodesResponse404 = {
  data: void
  status: 404
}
    
export type personRegenerateTwoFactorRecoveryCodesResponseSuccess = (personRegenerateTwoFactorRecoveryCodesResponse200) & {
  headers: Headers;
};
export type personRegenerateTwoFactorRecoveryCodesResponseError = (personRegenerateTwoFactorRecoveryCodesResponse400 | personRegenerateTwoFactorRecoveryCodesResponse401 | personRegenerateTwoFactorRecoveryCodesResponse404) & {
  headers: Headers;
};

export type personRegenerateTwoFactorRecoveryCodesResponse = (personRegenerateTwoFactorRecoveryCodesResponseSuccess | personRegenerateTwoFactorRecoveryCodesResponseError)

export const getPersonRegenerateTwoFactorRecoveryCodesUrl = (personUid: string | null,) => {


  

  return `/api/v1/crm/people/${personUid}/regenerateTwoFactorRecoveryCodes`
}

export const personRegenerateTwoFactorRecoveryCodes = async (personUid: string | null, options?: RequestInit): Promise<personRegenerateTwoFactorRecoveryCodesResponse> => {
  
  return customFetch<personRegenerateTwoFactorRecoveryCodesResponse>(getPersonRegenerateTwoFactorRecoveryCodesUrl(personUid),
  {      
    ...options,
    method: 'PUT'
    
    
  }
);}


/**
 * Sends an email to the user with a link to a page where they can reset their password.
The reset password token in the link is valid for 24 hours.
 * @summary Initiate the forgot password flow.
 */
export type personForgotPasswordResponse200 = {
  data: Blob
  status: 200
}

export type personForgotPasswordResponse401 = {
  data: void
  status: 401
}
    
export type personForgotPasswordResponseSuccess = (personForgotPasswordResponse200) & {
  headers: Headers;
};
export type personForgotPasswordResponseError = (personForgotPasswordResponse401) & {
  headers: Headers;
};

export type personForgotPasswordResponse = (personForgotPasswordResponseSuccess | personForgotPasswordResponseError)

export const getPersonForgotPasswordUrl = () => {


  

  return `/api/v1/crm/people/forgotPassword`
}

export const personForgotPassword = async (personForgotPasswordBody: NonReadonly<PersonForgotPasswordBody>, options?: RequestInit): Promise<personForgotPasswordResponse> => {
  
  return customFetch<personForgotPasswordResponse>(getPersonForgotPasswordUrl(),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      personForgotPasswordBody,)
  }
);}


/**
 * Sends an email containing a single-use, time-limited link that signs
the recipient in without a password. Always responds 200 regardless
of whether the email matches a known user or whether the feature is
enabled, so the endpoint cannot be used to enumerate accounts.
 * @summary Request a passwordless magic link to sign in.
 */
export type personRequestMagicLinkResponse200 = {
  data: Blob
  status: 200
}
    
export type personRequestMagicLinkResponseSuccess = (personRequestMagicLinkResponse200) & {
  headers: Headers;
};
;

export type personRequestMagicLinkResponse = (personRequestMagicLinkResponseSuccess)

export const getPersonRequestMagicLinkUrl = () => {


  

  return `/api/v1/crm/people/requestMagicLink`
}

export const personRequestMagicLink = async (personRequestMagicLinkBody: NonReadonly<PersonRequestMagicLinkBody>, options?: RequestInit): Promise<personRequestMagicLinkResponse> => {
  
  return customFetch<personRequestMagicLinkResponse>(getPersonRequestMagicLinkUrl(),
  {      
    ...options,
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    body: JSON.stringify(
      personRequestMagicLinkBody,)
  }
);}


