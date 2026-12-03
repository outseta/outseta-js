// @ts-nocheck
import {
  useMutation,
  useQuery
} from '../../query';
import type {
  MutationFunction,
  QueryFunction,
  QueryKey,
  UseMutationOptions,
  UseMutationResult,
  UseQueryOptions,
  UseQueryResult
} from '../../query';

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
} from '../outsetaAPI.schemas';

import { customFetch } from '../../mutator';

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



type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];



/**
 * Returns the deals associated with your account.
 * @summary Retrieve all deals.
 */
export const dealGetAllDeals = (
    params?: DealGetAllDealsParams,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<DealGetAllDeals200>(
      {url: `/api/v1/crm/deals`, method: 'GET',
        params, signal
    },
      options);
    }
  



export const getDealGetAllDealsQueryKey = (params?: DealGetAllDealsParams,) => {
    return [
    `/api/v1/crm/deals`, ...(params ? [params]: [])
    ] as const;
    }

    
export const getDealGetAllDealsQueryOptions = <TData = Awaited<ReturnType<typeof dealGetAllDeals>>, TError = void>(params?: DealGetAllDealsParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof dealGetAllDeals>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getDealGetAllDealsQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof dealGetAllDeals>>> = ({ signal }) => dealGetAllDeals(params, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof dealGetAllDeals>>, TError, TData> & { queryKey: QueryKey }
}

export type DealGetAllDealsQueryResult = NonNullable<Awaited<ReturnType<typeof dealGetAllDeals>>>
export type DealGetAllDealsQueryError = void


/**
 * @summary Retrieve all deals.
 */

export function useDealGetAllDeals<TData = Awaited<ReturnType<typeof dealGetAllDeals>>, TError = void>(
 params?: DealGetAllDealsParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof dealGetAllDeals>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
  
 ):  UseQueryResult<TData, TError> & { queryKey: QueryKey } {

  const queryOptions = getDealGetAllDealsQueryOptions(params,options)

  const query = useQuery(queryOptions) as  UseQueryResult<TData, TError> & { queryKey: QueryKey };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * @summary Add a new deal.
 */
export const dealAddDeal = (
    dealAddDealBody: NonReadonly<DealAddDealBody>,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Deal>(
      {url: `/api/v1/crm/deals`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: dealAddDealBody, signal
    },
      options);
    }
  


export const getDealAddDealMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof dealAddDeal>>, TError,{data: NonReadonly<DealAddDealBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof dealAddDeal>>, TError,{data: NonReadonly<DealAddDealBody>}, TContext> => {

const mutationKey = ['dealAddDeal'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof dealAddDeal>>, {data: NonReadonly<DealAddDealBody>}> = (props) => {
          const {data} = props ?? {};

          return  dealAddDeal(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type DealAddDealMutationResult = NonNullable<Awaited<ReturnType<typeof dealAddDeal>>>
    export type DealAddDealMutationBody = NonReadonly<DealAddDealBody>
    export type DealAddDealMutationError = void

    /**
 * @summary Add a new deal.
 */
export const useDealAddDeal = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof dealAddDeal>>, TError,{data: NonReadonly<DealAddDealBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof dealAddDeal>>,
        TError,
        {data: NonReadonly<DealAddDealBody>},
        TContext
      > => {

      const mutationOptions = getDealAddDealMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Retrieve a deal.
 */
export const dealGetDeal = (
    dealUid: string | null,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Deal>(
      {url: `/api/v1/crm/deals/${dealUid}`, method: 'GET', signal
    },
      options);
    }
  



export const getDealGetDealQueryKey = (dealUid?: string | null,) => {
    return [
    `/api/v1/crm/deals/${dealUid}`
    ] as const;
    }

    
export const getDealGetDealQueryOptions = <TData = Awaited<ReturnType<typeof dealGetDeal>>, TError = void>(dealUid: string | null, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof dealGetDeal>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getDealGetDealQueryKey(dealUid);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof dealGetDeal>>> = ({ signal }) => dealGetDeal(dealUid, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(dealUid), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof dealGetDeal>>, TError, TData> & { queryKey: QueryKey }
}

export type DealGetDealQueryResult = NonNullable<Awaited<ReturnType<typeof dealGetDeal>>>
export type DealGetDealQueryError = void


/**
 * @summary Retrieve a deal.
 */

export function useDealGetDeal<TData = Awaited<ReturnType<typeof dealGetDeal>>, TError = void>(
 dealUid: string | null, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof dealGetDeal>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
  
 ):  UseQueryResult<TData, TError> & { queryKey: QueryKey } {

  const queryOptions = getDealGetDealQueryOptions(dealUid,options)

  const query = useQuery(queryOptions) as  UseQueryResult<TData, TError> & { queryKey: QueryKey };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * @summary Update a deal.
 */
export const dealUpdateDeal = (
    dealUid: string | null,
    dealUpdateDealBody: NonReadonly<DealUpdateDealBody>,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Deal>(
      {url: `/api/v1/crm/deals/${dealUid}`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: dealUpdateDealBody
    },
      options);
    }
  


export const getDealUpdateDealMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof dealUpdateDeal>>, TError,{dealUid: string | null;data: NonReadonly<DealUpdateDealBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof dealUpdateDeal>>, TError,{dealUid: string | null;data: NonReadonly<DealUpdateDealBody>}, TContext> => {

const mutationKey = ['dealUpdateDeal'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof dealUpdateDeal>>, {dealUid: string | null;data: NonReadonly<DealUpdateDealBody>}> = (props) => {
          const {dealUid,data} = props ?? {};

          return  dealUpdateDeal(dealUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type DealUpdateDealMutationResult = NonNullable<Awaited<ReturnType<typeof dealUpdateDeal>>>
    export type DealUpdateDealMutationBody = NonReadonly<DealUpdateDealBody>
    export type DealUpdateDealMutationError = void

    /**
 * @summary Update a deal.
 */
export const useDealUpdateDeal = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof dealUpdateDeal>>, TError,{dealUid: string | null;data: NonReadonly<DealUpdateDealBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof dealUpdateDeal>>,
        TError,
        {dealUid: string | null;data: NonReadonly<DealUpdateDealBody>},
        TContext
      > => {

      const mutationOptions = getDealUpdateDealMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Delete a deal.
 */
export const dealDeleteDeal = (
    dealUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/deals/${dealUid}`, method: 'DELETE',
        responseType: 'blob'
    },
      options);
    }
  


export const getDealDeleteDealMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof dealDeleteDeal>>, TError,{dealUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof dealDeleteDeal>>, TError,{dealUid: string | null}, TContext> => {

const mutationKey = ['dealDeleteDeal'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof dealDeleteDeal>>, {dealUid: string | null}> = (props) => {
          const {dealUid} = props ?? {};

          return  dealDeleteDeal(dealUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type DealDeleteDealMutationResult = NonNullable<Awaited<ReturnType<typeof dealDeleteDeal>>>
    
    export type DealDeleteDealMutationError = void

    /**
 * @summary Delete a deal.
 */
export const useDealDeleteDeal = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof dealDeleteDeal>>, TError,{dealUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof dealDeleteDeal>>,
        TError,
        {dealUid: string | null},
        TContext
      > => {

      const mutationOptions = getDealDeleteDealMutationOptions(options);

      return useMutation(mutationOptions);
    }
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
export const registrationRegisterAccount = (
    account: NonReadonly<Account>,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Account>(
      {url: `/api/v1/crm/registrations`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: account, signal
    },
      options);
    }
  


export const getRegistrationRegisterAccountMutationOptions = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof registrationRegisterAccount>>, TError,{data: NonReadonly<Account>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof registrationRegisterAccount>>, TError,{data: NonReadonly<Account>}, TContext> => {

const mutationKey = ['registrationRegisterAccount'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof registrationRegisterAccount>>, {data: NonReadonly<Account>}> = (props) => {
          const {data} = props ?? {};

          return  registrationRegisterAccount(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type RegistrationRegisterAccountMutationResult = NonNullable<Awaited<ReturnType<typeof registrationRegisterAccount>>>
    export type RegistrationRegisterAccountMutationBody = NonReadonly<Account>
    export type RegistrationRegisterAccountMutationError = unknown

    /**
 * @summary Register a new account.
 */
export const useRegistrationRegisterAccount = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof registrationRegisterAccount>>, TError,{data: NonReadonly<Account>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof registrationRegisterAccount>>,
        TError,
        {data: NonReadonly<Account>},
        TContext
      > => {

      const mutationOptions = getRegistrationRegisterAccountMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Send the uids of the tags to add. Tags that the record already carries stay on it, and
naming one of them again changes nothing, so the same request is safe to repeat. To
replace the whole set instead, use PUT on this same path.
            
A tag belongs to one entity type, so use tags whose EntityType matches this record.
List them with GET /attribute/tags. A uid in the list that names no tag is skipped.
 * @summary Add tags to a record.
 */
export const segmentAddTagToEntity = (
    entityUid: string | null,
    segmentAddTagToEntityBody: SegmentAddTagToEntityBody,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/segments/${entityUid}/tags`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: segmentAddTagToEntityBody,
        responseType: 'blob', signal
    },
      options);
    }
  


export const getSegmentAddTagToEntityMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof segmentAddTagToEntity>>, TError,{entityUid: string | null;data: SegmentAddTagToEntityBody}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof segmentAddTagToEntity>>, TError,{entityUid: string | null;data: SegmentAddTagToEntityBody}, TContext> => {

const mutationKey = ['segmentAddTagToEntity'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof segmentAddTagToEntity>>, {entityUid: string | null;data: SegmentAddTagToEntityBody}> = (props) => {
          const {entityUid,data} = props ?? {};

          return  segmentAddTagToEntity(entityUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type SegmentAddTagToEntityMutationResult = NonNullable<Awaited<ReturnType<typeof segmentAddTagToEntity>>>
    export type SegmentAddTagToEntityMutationBody = SegmentAddTagToEntityBody
    export type SegmentAddTagToEntityMutationError = void

    /**
 * @summary Add tags to a record.
 */
export const useSegmentAddTagToEntity = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof segmentAddTagToEntity>>, TError,{entityUid: string | null;data: SegmentAddTagToEntityBody}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof segmentAddTagToEntity>>,
        TError,
        {entityUid: string | null;data: SegmentAddTagToEntityBody},
        TContext
      > => {

      const mutationOptions = getSegmentAddTagToEntityMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Returns the tags themselves, not the links that hold them. The same tags are also
available on the record: ask for them with the fields parameter, for example
fields=Uid,Tags.Uid,Tags.Name,Tags.TagColor. Tags cost an extra query, so the record
leaves them out unless fields names Tags or is a plain wildcard.
 * @summary Retrieve the tags on a record.
 */
export const segmentGetTagsForEntity = (
    entityUid: string | null,
    params?: SegmentGetTagsForEntityParams,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<SegmentGetTagsForEntity200>(
      {url: `/api/v1/crm/segments/${entityUid}/tags`, method: 'GET',
        params, signal
    },
      options);
    }
  



export const getSegmentGetTagsForEntityQueryKey = (entityUid?: string | null,
    params?: SegmentGetTagsForEntityParams,) => {
    return [
    `/api/v1/crm/segments/${entityUid}/tags`, ...(params ? [params]: [])
    ] as const;
    }

    
export const getSegmentGetTagsForEntityQueryOptions = <TData = Awaited<ReturnType<typeof segmentGetTagsForEntity>>, TError = void>(entityUid: string | null,
    params?: SegmentGetTagsForEntityParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof segmentGetTagsForEntity>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getSegmentGetTagsForEntityQueryKey(entityUid,params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof segmentGetTagsForEntity>>> = ({ signal }) => segmentGetTagsForEntity(entityUid,params, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(entityUid), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof segmentGetTagsForEntity>>, TError, TData> & { queryKey: QueryKey }
}

export type SegmentGetTagsForEntityQueryResult = NonNullable<Awaited<ReturnType<typeof segmentGetTagsForEntity>>>
export type SegmentGetTagsForEntityQueryError = void


/**
 * @summary Retrieve the tags on a record.
 */

export function useSegmentGetTagsForEntity<TData = Awaited<ReturnType<typeof segmentGetTagsForEntity>>, TError = void>(
 entityUid: string | null,
    params?: SegmentGetTagsForEntityParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof segmentGetTagsForEntity>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
  
 ):  UseQueryResult<TData, TError> & { queryKey: QueryKey } {

  const queryOptions = getSegmentGetTagsForEntityQueryOptions(entityUid,params,options)

  const query = useQuery(queryOptions) as  UseQueryResult<TData, TError> & { queryKey: QueryKey };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * Send the full set of tags the record must end with. A tag that the list leaves out is
taken off the record, and one that the list names is added. Send an empty list to take
every tag off. To add tags without disturbing the others, use POST on this same path.
            
A tag belongs to one entity type, so use tags whose EntityType matches this record.
List them with GET /attribute/tags. A uid in the list that names no tag is skipped.
 * @summary Replace the tags on a record.
 */
export const segmentSetTagsForEntity = (
    entityUid: string | null,
    segmentSetTagsForEntityBody: SegmentSetTagsForEntityBody,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/segments/${entityUid}/tags`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: segmentSetTagsForEntityBody,
        responseType: 'blob'
    },
      options);
    }
  


export const getSegmentSetTagsForEntityMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof segmentSetTagsForEntity>>, TError,{entityUid: string | null;data: SegmentSetTagsForEntityBody}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof segmentSetTagsForEntity>>, TError,{entityUid: string | null;data: SegmentSetTagsForEntityBody}, TContext> => {

const mutationKey = ['segmentSetTagsForEntity'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof segmentSetTagsForEntity>>, {entityUid: string | null;data: SegmentSetTagsForEntityBody}> = (props) => {
          const {entityUid,data} = props ?? {};

          return  segmentSetTagsForEntity(entityUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type SegmentSetTagsForEntityMutationResult = NonNullable<Awaited<ReturnType<typeof segmentSetTagsForEntity>>>
    export type SegmentSetTagsForEntityMutationBody = SegmentSetTagsForEntityBody
    export type SegmentSetTagsForEntityMutationError = void

    /**
 * @summary Replace the tags on a record.
 */
export const useSegmentSetTagsForEntity = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof segmentSetTagsForEntity>>, TError,{entityUid: string | null;data: SegmentSetTagsForEntityBody}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof segmentSetTagsForEntity>>,
        TError,
        {entityUid: string | null;data: SegmentSetTagsForEntityBody},
        TContext
      > => {

      const mutationOptions = getSegmentSetTagsForEntityMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * The tag itself is kept and stays available for other records. If the record does not
carry the tag, nothing changes and the call still succeeds.
 * @summary Remove one tag from a record.
 */
export const segmentRemoveTagFromEntity = (
    entityUid: string | null,
    tagUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/segments/${entityUid}/tags/${tagUid}`, method: 'DELETE',
        responseType: 'blob'
    },
      options);
    }
  


export const getSegmentRemoveTagFromEntityMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof segmentRemoveTagFromEntity>>, TError,{entityUid: string | null;tagUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof segmentRemoveTagFromEntity>>, TError,{entityUid: string | null;tagUid: string | null}, TContext> => {

const mutationKey = ['segmentRemoveTagFromEntity'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof segmentRemoveTagFromEntity>>, {entityUid: string | null;tagUid: string | null}> = (props) => {
          const {entityUid,tagUid} = props ?? {};

          return  segmentRemoveTagFromEntity(entityUid,tagUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type SegmentRemoveTagFromEntityMutationResult = NonNullable<Awaited<ReturnType<typeof segmentRemoveTagFromEntity>>>
    
    export type SegmentRemoveTagFromEntityMutationError = void

    /**
 * @summary Remove one tag from a record.
 */
export const useSegmentRemoveTagFromEntity = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof segmentRemoveTagFromEntity>>, TError,{entityUid: string | null;tagUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof segmentRemoveTagFromEntity>>,
        TError,
        {entityUid: string | null;tagUid: string | null},
        TContext
      > => {

      const mutationOptions = getSegmentRemoveTagFromEntityMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Optionally filtered by segment (segmentUid) or search query (q).
 * @summary Retrieve all accounts.
 */
export const accountGetAllAccounts = (
    params?: AccountGetAllAccountsParams,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<AccountGetAllAccounts200>(
      {url: `/api/v1/crm/accounts`, method: 'GET',
        params, signal
    },
      options);
    }
  



export const getAccountGetAllAccountsQueryKey = (params?: AccountGetAllAccountsParams,) => {
    return [
    `/api/v1/crm/accounts`, ...(params ? [params]: [])
    ] as const;
    }

    
export const getAccountGetAllAccountsQueryOptions = <TData = Awaited<ReturnType<typeof accountGetAllAccounts>>, TError = void>(params?: AccountGetAllAccountsParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof accountGetAllAccounts>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getAccountGetAllAccountsQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof accountGetAllAccounts>>> = ({ signal }) => accountGetAllAccounts(params, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof accountGetAllAccounts>>, TError, TData> & { queryKey: QueryKey }
}

export type AccountGetAllAccountsQueryResult = NonNullable<Awaited<ReturnType<typeof accountGetAllAccounts>>>
export type AccountGetAllAccountsQueryError = void


/**
 * @summary Retrieve all accounts.
 */

export function useAccountGetAllAccounts<TData = Awaited<ReturnType<typeof accountGetAllAccounts>>, TError = void>(
 params?: AccountGetAllAccountsParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof accountGetAllAccounts>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
  
 ):  UseQueryResult<TData, TError> & { queryKey: QueryKey } {

  const queryOptions = getAccountGetAllAccountsQueryOptions(params,options)

  const query = useQuery(queryOptions) as  UseQueryResult<TData, TError> & { queryKey: QueryKey };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * To add an account with an existing person, the Account payload include something like this:
{ ... other Account properties ..., "PersonAccount": [ { "Person": { "Uid": [personUid] }, "IsPrimary": "true" } ] }
 * @summary Add a new account.
 */
export const accountAddAccount = (
    accountAddAccountBody: NonReadonly<AccountAddAccountBody>,
    params?: AccountAddAccountParams,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: accountAddAccountBody,
        params,
        responseType: 'blob', signal
    },
      options);
    }
  


export const getAccountAddAccountMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountAddAccount>>, TError,{data: NonReadonly<AccountAddAccountBody>;params?: AccountAddAccountParams}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountAddAccount>>, TError,{data: NonReadonly<AccountAddAccountBody>;params?: AccountAddAccountParams}, TContext> => {

const mutationKey = ['accountAddAccount'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountAddAccount>>, {data: NonReadonly<AccountAddAccountBody>;params?: AccountAddAccountParams}> = (props) => {
          const {data,params} = props ?? {};

          return  accountAddAccount(data,params,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountAddAccountMutationResult = NonNullable<Awaited<ReturnType<typeof accountAddAccount>>>
    export type AccountAddAccountMutationBody = NonReadonly<AccountAddAccountBody>
    export type AccountAddAccountMutationError = void

    /**
 * @summary Add a new account.
 */
export const useAccountAddAccount = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountAddAccount>>, TError,{data: NonReadonly<AccountAddAccountBody>;params?: AccountAddAccountParams}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountAddAccount>>,
        TError,
        {data: NonReadonly<AccountAddAccountBody>;params?: AccountAddAccountParams},
        TContext
      > => {

      const mutationOptions = getAccountAddAccountMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Retrieve an account.
 */
export const accountGetAccount = (
    accountUid: string | null,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Account>(
      {url: `/api/v1/crm/accounts/${accountUid}`, method: 'GET', signal
    },
      options);
    }
  



export const getAccountGetAccountQueryKey = (accountUid?: string | null,) => {
    return [
    `/api/v1/crm/accounts/${accountUid}`
    ] as const;
    }

    
export const getAccountGetAccountQueryOptions = <TData = Awaited<ReturnType<typeof accountGetAccount>>, TError = void>(accountUid: string | null, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof accountGetAccount>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getAccountGetAccountQueryKey(accountUid);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof accountGetAccount>>> = ({ signal }) => accountGetAccount(accountUid, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(accountUid), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof accountGetAccount>>, TError, TData> & { queryKey: QueryKey }
}

export type AccountGetAccountQueryResult = NonNullable<Awaited<ReturnType<typeof accountGetAccount>>>
export type AccountGetAccountQueryError = void


/**
 * @summary Retrieve an account.
 */

export function useAccountGetAccount<TData = Awaited<ReturnType<typeof accountGetAccount>>, TError = void>(
 accountUid: string | null, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof accountGetAccount>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
  
 ):  UseQueryResult<TData, TError> & { queryKey: QueryKey } {

  const queryOptions = getAccountGetAccountQueryOptions(accountUid,options)

  const query = useQuery(queryOptions) as  UseQueryResult<TData, TError> & { queryKey: QueryKey };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * @summary Delete an account record.
 */
export const accountDeleteAccount = (
    accountUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}`, method: 'DELETE',
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountDeleteAccountMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountDeleteAccount>>, TError,{accountUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountDeleteAccount>>, TError,{accountUid: string | null}, TContext> => {

const mutationKey = ['accountDeleteAccount'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountDeleteAccount>>, {accountUid: string | null}> = (props) => {
          const {accountUid} = props ?? {};

          return  accountDeleteAccount(accountUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountDeleteAccountMutationResult = NonNullable<Awaited<ReturnType<typeof accountDeleteAccount>>>
    
    export type AccountDeleteAccountMutationError = void

    /**
 * @summary Delete an account record.
 */
export const useAccountDeleteAccount = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountDeleteAccount>>, TError,{accountUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountDeleteAccount>>,
        TError,
        {accountUid: string | null},
        TContext
      > => {

      const mutationOptions = getAccountDeleteAccountMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * You can update one or multiple properties on the object. Any property that you
include in the json schema will be updated. To update custom properties just
include them in the same way that they are included when you do a get on the object.
 * @summary Update account information.
 */
export const accountUpdateAccount = (
    accountUid: string | null,
    accountUpdateAccountBody: NonReadonly<AccountUpdateAccountBody>,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Account>(
      {url: `/api/v1/crm/accounts/${accountUid}`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: accountUpdateAccountBody
    },
      options);
    }
  


export const getAccountUpdateAccountMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountUpdateAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountUpdateAccountBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountUpdateAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountUpdateAccountBody>}, TContext> => {

const mutationKey = ['accountUpdateAccount'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountUpdateAccount>>, {accountUid: string | null;data: NonReadonly<AccountUpdateAccountBody>}> = (props) => {
          const {accountUid,data} = props ?? {};

          return  accountUpdateAccount(accountUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountUpdateAccountMutationResult = NonNullable<Awaited<ReturnType<typeof accountUpdateAccount>>>
    export type AccountUpdateAccountMutationBody = NonReadonly<AccountUpdateAccountBody>
    export type AccountUpdateAccountMutationError = void

    /**
 * @summary Update account information.
 */
export const useAccountUpdateAccount = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountUpdateAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountUpdateAccountBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountUpdateAccount>>,
        TError,
        {accountUid: string | null;data: NonReadonly<AccountUpdateAccountBody>},
        TContext
      > => {

      const mutationOptions = getAccountUpdateAccountMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Add a person to an existing account. Set sendWelcomeEmail=true to send a welcome email to the person added.
 */
export const accountAddPersonToAccount = (
    accountUid: string | null,
    accountAddPersonToAccountBody: NonReadonly<AccountAddPersonToAccountBody>,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<PersonAccount>(
      {url: `/api/v1/crm/accounts/${accountUid}/memberships`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: accountAddPersonToAccountBody, signal
    },
      options);
    }
  


export const getAccountAddPersonToAccountMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountAddPersonToAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountAddPersonToAccountBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountAddPersonToAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountAddPersonToAccountBody>}, TContext> => {

const mutationKey = ['accountAddPersonToAccount'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountAddPersonToAccount>>, {accountUid: string | null;data: NonReadonly<AccountAddPersonToAccountBody>}> = (props) => {
          const {accountUid,data} = props ?? {};

          return  accountAddPersonToAccount(accountUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountAddPersonToAccountMutationResult = NonNullable<Awaited<ReturnType<typeof accountAddPersonToAccount>>>
    export type AccountAddPersonToAccountMutationBody = NonReadonly<AccountAddPersonToAccountBody>
    export type AccountAddPersonToAccountMutationError = void

    /**
 * @summary Add a person to an existing account. Set sendWelcomeEmail=true to send a welcome email to the person added.
 */
export const useAccountAddPersonToAccount = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountAddPersonToAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountAddPersonToAccountBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountAddPersonToAccount>>,
        TError,
        {accountUid: string | null;data: NonReadonly<AccountAddPersonToAccountBody>},
        TContext
      > => {

      const mutationOptions = getAccountAddPersonToAccountMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Update the membership that links a person to an account — for example, to make a different
person the account's primary contact. The membershipUid identifies which membership to update;
send the changed PersonAccount fields (such as IsPrimary) in the request body.
 * @summary Update an account membership.
 */
export const accountUpdateMembership = (
    accountUid: string | null,
    membershipUid: string | null,
    accountUpdateMembershipBody: NonReadonly<AccountUpdateMembershipBody>,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/memberships/${membershipUid}`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: accountUpdateMembershipBody,
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountUpdateMembershipMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountUpdateMembership>>, TError,{accountUid: string | null;membershipUid: string | null;data: NonReadonly<AccountUpdateMembershipBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountUpdateMembership>>, TError,{accountUid: string | null;membershipUid: string | null;data: NonReadonly<AccountUpdateMembershipBody>}, TContext> => {

const mutationKey = ['accountUpdateMembership'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountUpdateMembership>>, {accountUid: string | null;membershipUid: string | null;data: NonReadonly<AccountUpdateMembershipBody>}> = (props) => {
          const {accountUid,membershipUid,data} = props ?? {};

          return  accountUpdateMembership(accountUid,membershipUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountUpdateMembershipMutationResult = NonNullable<Awaited<ReturnType<typeof accountUpdateMembership>>>
    export type AccountUpdateMembershipMutationBody = NonReadonly<AccountUpdateMembershipBody>
    export type AccountUpdateMembershipMutationError = void

    /**
 * @summary Update an account membership.
 */
export const useAccountUpdateMembership = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountUpdateMembership>>, TError,{accountUid: string | null;membershipUid: string | null;data: NonReadonly<AccountUpdateMembershipBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountUpdateMembership>>,
        TError,
        {accountUid: string | null;membershipUid: string | null;data: NonReadonly<AccountUpdateMembershipBody>},
        TContext
      > => {

      const mutationOptions = getAccountUpdateMembershipMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Note that you cannot remove the primary contact of an account.
 * @summary Remove a person from an account.
 */
export const accountDeleteMembership = (
    accountUid: string | null,
    membershipUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/memberships/${membershipUid}`, method: 'DELETE',
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountDeleteMembershipMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountDeleteMembership>>, TError,{accountUid: string | null;membershipUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountDeleteMembership>>, TError,{accountUid: string | null;membershipUid: string | null}, TContext> => {

const mutationKey = ['accountDeleteMembership'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountDeleteMembership>>, {accountUid: string | null;membershipUid: string | null}> = (props) => {
          const {accountUid,membershipUid} = props ?? {};

          return  accountDeleteMembership(accountUid,membershipUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountDeleteMembershipMutationResult = NonNullable<Awaited<ReturnType<typeof accountDeleteMembership>>>
    
    export type AccountDeleteMembershipMutationError = void

    /**
 * @summary Remove a person from an account.
 */
export const useAccountDeleteMembership = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountDeleteMembership>>, TError,{accountUid: string | null;membershipUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountDeleteMembership>>,
        TError,
        {accountUid: string | null;membershipUid: string | null},
        TContext
      > => {

      const mutationOptions = getAccountDeleteMembershipMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * The account needs to be in subscribing stage. The stage will automatically change over to
cancelling. If the account has a subscription attached to it then at the subscription
renewal the subscription will end and the account will be automatically set to expired.
 * @summary Add a cancellation request to an account.
 */
export const accountCancelAccount = (
    accountUid: string | null,
    accountCancelAccountBody: NonReadonly<AccountCancelAccountBody>,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/cancel`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: accountCancelAccountBody,
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountCancelAccountMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountCancelAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountCancelAccountBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountCancelAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountCancelAccountBody>}, TContext> => {

const mutationKey = ['accountCancelAccount'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountCancelAccount>>, {accountUid: string | null;data: NonReadonly<AccountCancelAccountBody>}> = (props) => {
          const {accountUid,data} = props ?? {};

          return  accountCancelAccount(accountUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountCancelAccountMutationResult = NonNullable<Awaited<ReturnType<typeof accountCancelAccount>>>
    export type AccountCancelAccountMutationBody = NonReadonly<AccountCancelAccountBody>
    export type AccountCancelAccountMutationError = void

    /**
 * @summary Add a cancellation request to an account.
 */
export const useAccountCancelAccount = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountCancelAccount>>, TError,{accountUid: string | null;data: NonReadonly<AccountCancelAccountBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountCancelAccount>>,
        TError,
        {accountUid: string | null;data: NonReadonly<AccountCancelAccountBody>},
        TContext
      > => {

      const mutationOptions = getAccountCancelAccountMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Remove a previous cancellation request from an account.
 */
export const accountRemoveCancellation = (
    accountUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/remove-cancellation`, method: 'PUT',
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountRemoveCancellationMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountRemoveCancellation>>, TError,{accountUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountRemoveCancellation>>, TError,{accountUid: string | null}, TContext> => {

const mutationKey = ['accountRemoveCancellation'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountRemoveCancellation>>, {accountUid: string | null}> = (props) => {
          const {accountUid} = props ?? {};

          return  accountRemoveCancellation(accountUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountRemoveCancellationMutationResult = NonNullable<Awaited<ReturnType<typeof accountRemoveCancellation>>>
    
    export type AccountRemoveCancellationMutationError = void

    /**
 * @summary Remove a previous cancellation request from an account.
 */
export const useAccountRemoveCancellation = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountRemoveCancellation>>, TError,{accountUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountRemoveCancellation>>,
        TError,
        {accountUid: string | null},
        TContext
      > => {

      const mutationOptions = getAccountRemoveCancellationMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Extend the date that a trial subscription expires.
 */
export const accountExtendTrial = (
    accountUid: string | null,
    accountExtendTrialBody: AccountExtendTrialBody,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/extend-trial`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: accountExtendTrialBody,
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountExtendTrialMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountExtendTrial>>, TError,{accountUid: string | null;data: AccountExtendTrialBody}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountExtendTrial>>, TError,{accountUid: string | null;data: AccountExtendTrialBody}, TContext> => {

const mutationKey = ['accountExtendTrial'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountExtendTrial>>, {accountUid: string | null;data: AccountExtendTrialBody}> = (props) => {
          const {accountUid,data} = props ?? {};

          return  accountExtendTrial(accountUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountExtendTrialMutationResult = NonNullable<Awaited<ReturnType<typeof accountExtendTrial>>>
    export type AccountExtendTrialMutationBody = AccountExtendTrialBody
    export type AccountExtendTrialMutationError = void

    /**
 * @summary Extend the date that a trial subscription expires.
 */
export const useAccountExtendTrial = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountExtendTrial>>, TError,{accountUid: string | null;data: AccountExtendTrialBody}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountExtendTrial>>,
        TError,
        {accountUid: string | null;data: AccountExtendTrialBody},
        TContext
      > => {

      const mutationOptions = getAccountExtendTrialMutationOptions(options);

      return useMutation(mutationOptions);
    }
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
export const accountExtendRenewal = (
    accountUid: string | null,
    accountExtendRenewalBody: AccountExtendRenewalBody,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/extend-renewal`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: accountExtendRenewalBody,
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountExtendRenewalMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountExtendRenewal>>, TError,{accountUid: string | null;data: AccountExtendRenewalBody}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountExtendRenewal>>, TError,{accountUid: string | null;data: AccountExtendRenewalBody}, TContext> => {

const mutationKey = ['accountExtendRenewal'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountExtendRenewal>>, {accountUid: string | null;data: AccountExtendRenewalBody}> = (props) => {
          const {accountUid,data} = props ?? {};

          return  accountExtendRenewal(accountUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountExtendRenewalMutationResult = NonNullable<Awaited<ReturnType<typeof accountExtendRenewal>>>
    export type AccountExtendRenewalMutationBody = AccountExtendRenewalBody
    export type AccountExtendRenewalMutationError = void

    /**
 * @summary Set the renewal date or expiration date of the current subscription.
 */
export const useAccountExtendRenewal = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountExtendRenewal>>, TError,{accountUid: string | null;data: AccountExtendRenewalBody}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountExtendRenewal>>,
        TError,
        {accountUid: string | null;data: AccountExtendRenewalBody},
        TContext
      > => {

      const mutationOptions = getAccountExtendRenewalMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Pass personUid as a query parameter to send to a specific person, or personUid=* to send
to all people on the account. If no personUid is provided, the email is sent to the
primary contact. The email is sent even when the Registration confirmation email is
turned off under Email > Transactional emails.
 * @summary Send a confirmation email to people on an account.
 */
export const accountSendConfirmationEmail = (
    accountUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/send-confirmation-email`, method: 'PUT',
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountSendConfirmationEmailMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountSendConfirmationEmail>>, TError,{accountUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountSendConfirmationEmail>>, TError,{accountUid: string | null}, TContext> => {

const mutationKey = ['accountSendConfirmationEmail'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountSendConfirmationEmail>>, {accountUid: string | null}> = (props) => {
          const {accountUid} = props ?? {};

          return  accountSendConfirmationEmail(accountUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountSendConfirmationEmailMutationResult = NonNullable<Awaited<ReturnType<typeof accountSendConfirmationEmail>>>
    
    export type AccountSendConfirmationEmailMutationError = void

    /**
 * @summary Send a confirmation email to people on an account.
 */
export const useAccountSendConfirmationEmail = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountSendConfirmationEmail>>, TError,{accountUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountSendConfirmationEmail>>,
        TError,
        {accountUid: string | null},
        TContext
      > => {

      const mutationOptions = getAccountSendConfirmationEmailMutationOptions(options);

      return useMutation(mutationOptions);
    }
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
export const accountExpireCurrentSubscription = (
    accountUid: string | null,
    accountExpireCurrentSubscriptionBody: NonReadonly<AccountExpireCurrentSubscriptionBody>,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/accounts/${accountUid}/expire-current-subscription`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: accountExpireCurrentSubscriptionBody,
        responseType: 'blob'
    },
      options);
    }
  


export const getAccountExpireCurrentSubscriptionMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountExpireCurrentSubscription>>, TError,{accountUid: string | null;data: NonReadonly<AccountExpireCurrentSubscriptionBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof accountExpireCurrentSubscription>>, TError,{accountUid: string | null;data: NonReadonly<AccountExpireCurrentSubscriptionBody>}, TContext> => {

const mutationKey = ['accountExpireCurrentSubscription'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof accountExpireCurrentSubscription>>, {accountUid: string | null;data: NonReadonly<AccountExpireCurrentSubscriptionBody>}> = (props) => {
          const {accountUid,data} = props ?? {};

          return  accountExpireCurrentSubscription(accountUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type AccountExpireCurrentSubscriptionMutationResult = NonNullable<Awaited<ReturnType<typeof accountExpireCurrentSubscription>>>
    export type AccountExpireCurrentSubscriptionMutationBody = NonReadonly<AccountExpireCurrentSubscriptionBody>
    export type AccountExpireCurrentSubscriptionMutationError = void

    /**
 * @summary Cancel an account's current subscription immediately.
 */
export const useAccountExpireCurrentSubscription = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof accountExpireCurrentSubscription>>, TError,{accountUid: string | null;data: NonReadonly<AccountExpireCurrentSubscriptionBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof accountExpireCurrentSubscription>>,
        TError,
        {accountUid: string | null;data: NonReadonly<AccountExpireCurrentSubscriptionBody>},
        TContext
      > => {

      const mutationOptions = getAccountExpireCurrentSubscriptionMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Returns the people associated with your account.
 * @summary Retrieve all people.
 */
export const personGetAllPeople = (
    params?: PersonGetAllPeopleParams,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<PersonGetAllPeople200>(
      {url: `/api/v1/crm/people`, method: 'GET',
        params, signal
    },
      options);
    }
  



export const getPersonGetAllPeopleQueryKey = (params?: PersonGetAllPeopleParams,) => {
    return [
    `/api/v1/crm/people`, ...(params ? [params]: [])
    ] as const;
    }

    
export const getPersonGetAllPeopleQueryOptions = <TData = Awaited<ReturnType<typeof personGetAllPeople>>, TError = void>(params?: PersonGetAllPeopleParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof personGetAllPeople>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPersonGetAllPeopleQueryKey(params);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof personGetAllPeople>>> = ({ signal }) => personGetAllPeople(params, requestOptions, signal);

      

      

   return  { queryKey, queryFn, ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof personGetAllPeople>>, TError, TData> & { queryKey: QueryKey }
}

export type PersonGetAllPeopleQueryResult = NonNullable<Awaited<ReturnType<typeof personGetAllPeople>>>
export type PersonGetAllPeopleQueryError = void


/**
 * @summary Retrieve all people.
 */

export function usePersonGetAllPeople<TData = Awaited<ReturnType<typeof personGetAllPeople>>, TError = void>(
 params?: PersonGetAllPeopleParams, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof personGetAllPeople>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
  
 ):  UseQueryResult<TData, TError> & { queryKey: QueryKey } {

  const queryOptions = getPersonGetAllPeopleQueryOptions(params,options)

  const query = useQuery(queryOptions) as  UseQueryResult<TData, TError> & { queryKey: QueryKey };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * @summary Add a new person.
 */
export const personAddPerson = (
    personAddPersonBody: NonReadonly<PersonAddPersonBody>,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Person>(
      {url: `/api/v1/crm/people`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: personAddPersonBody, signal
    },
      options);
    }
  


export const getPersonAddPersonMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personAddPerson>>, TError,{data: NonReadonly<PersonAddPersonBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof personAddPerson>>, TError,{data: NonReadonly<PersonAddPersonBody>}, TContext> => {

const mutationKey = ['personAddPerson'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof personAddPerson>>, {data: NonReadonly<PersonAddPersonBody>}> = (props) => {
          const {data} = props ?? {};

          return  personAddPerson(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PersonAddPersonMutationResult = NonNullable<Awaited<ReturnType<typeof personAddPerson>>>
    export type PersonAddPersonMutationBody = NonReadonly<PersonAddPersonBody>
    export type PersonAddPersonMutationError = void

    /**
 * @summary Add a new person.
 */
export const usePersonAddPerson = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personAddPerson>>, TError,{data: NonReadonly<PersonAddPersonBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof personAddPerson>>,
        TError,
        {data: NonReadonly<PersonAddPersonBody>},
        TContext
      > => {

      const mutationOptions = getPersonAddPersonMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Retrieve a person.
 */
export const personGetPerson = (
    personUid: string | null,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Person>(
      {url: `/api/v1/crm/people/${personUid}`, method: 'GET', signal
    },
      options);
    }
  



export const getPersonGetPersonQueryKey = (personUid?: string | null,) => {
    return [
    `/api/v1/crm/people/${personUid}`
    ] as const;
    }

    
export const getPersonGetPersonQueryOptions = <TData = Awaited<ReturnType<typeof personGetPerson>>, TError = void>(personUid: string | null, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof personGetPerson>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
) => {

const {query: queryOptions, request: requestOptions} = options ?? {};

  const queryKey =  queryOptions?.queryKey ?? getPersonGetPersonQueryKey(personUid);

  

    const queryFn: QueryFunction<Awaited<ReturnType<typeof personGetPerson>>> = ({ signal }) => personGetPerson(personUid, requestOptions, signal);

      

      

   return  { queryKey, queryFn, enabled: !!(personUid), ...queryOptions} as UseQueryOptions<Awaited<ReturnType<typeof personGetPerson>>, TError, TData> & { queryKey: QueryKey }
}

export type PersonGetPersonQueryResult = NonNullable<Awaited<ReturnType<typeof personGetPerson>>>
export type PersonGetPersonQueryError = void


/**
 * @summary Retrieve a person.
 */

export function usePersonGetPerson<TData = Awaited<ReturnType<typeof personGetPerson>>, TError = void>(
 personUid: string | null, options?: { query?:UseQueryOptions<Awaited<ReturnType<typeof personGetPerson>>, TError, TData>, request?: SecondParameter<typeof customFetch>}
  
 ):  UseQueryResult<TData, TError> & { queryKey: QueryKey } {

  const queryOptions = getPersonGetPersonQueryOptions(personUid,options)

  const query = useQuery(queryOptions) as  UseQueryResult<TData, TError> & { queryKey: QueryKey };

  query.queryKey = queryOptions.queryKey ;

  return query;
}




/**
 * You can update one or multiple properties on the object. Any property that you
include in the json schema will be updated. To update custom properties just
include them in the same way that they are included when you do a get on the object.
 * @summary Update a person record.
 */
export const personUpdatePerson = (
    personUid: string | null,
    personUpdatePersonBody: NonReadonly<PersonUpdatePersonBody>,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Person>(
      {url: `/api/v1/crm/people/${personUid}`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: personUpdatePersonBody
    },
      options);
    }
  


export const getPersonUpdatePersonMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personUpdatePerson>>, TError,{personUid: string | null;data: NonReadonly<PersonUpdatePersonBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof personUpdatePerson>>, TError,{personUid: string | null;data: NonReadonly<PersonUpdatePersonBody>}, TContext> => {

const mutationKey = ['personUpdatePerson'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof personUpdatePerson>>, {personUid: string | null;data: NonReadonly<PersonUpdatePersonBody>}> = (props) => {
          const {personUid,data} = props ?? {};

          return  personUpdatePerson(personUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PersonUpdatePersonMutationResult = NonNullable<Awaited<ReturnType<typeof personUpdatePerson>>>
    export type PersonUpdatePersonMutationBody = NonReadonly<PersonUpdatePersonBody>
    export type PersonUpdatePersonMutationError = void

    /**
 * @summary Update a person record.
 */
export const usePersonUpdatePerson = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personUpdatePerson>>, TError,{personUid: string | null;data: NonReadonly<PersonUpdatePersonBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof personUpdatePerson>>,
        TError,
        {personUid: string | null;data: NonReadonly<PersonUpdatePersonBody>},
        TContext
      > => {

      const mutationOptions = getPersonUpdatePersonMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * @summary Delete a person record.
 */
export const personDeletePerson = (
    personUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/people/${personUid}`, method: 'DELETE',
        responseType: 'blob'
    },
      options);
    }
  


export const getPersonDeletePersonMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personDeletePerson>>, TError,{personUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof personDeletePerson>>, TError,{personUid: string | null}, TContext> => {

const mutationKey = ['personDeletePerson'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof personDeletePerson>>, {personUid: string | null}> = (props) => {
          const {personUid} = props ?? {};

          return  personDeletePerson(personUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PersonDeletePersonMutationResult = NonNullable<Awaited<ReturnType<typeof personDeletePerson>>>
    
    export type PersonDeletePersonMutationError = void

    /**
 * @summary Delete a person record.
 */
export const usePersonDeletePerson = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personDeletePerson>>, TError,{personUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof personDeletePerson>>,
        TError,
        {personUid: string | null},
        TContext
      > => {

      const mutationOptions = getPersonDeletePersonMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * The user needs to update the password with the next login.
 * @summary Set a temporary password for a user.
 */
export const personSetTemporaryPassword = (
    personUid: string | null,
    personSetTemporaryPasswordBody: PersonSetTemporaryPasswordBody,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/people/${personUid}/setTemporaryPassword`, method: 'PUT',
      headers: {'Content-Type': 'application/json', },
      data: personSetTemporaryPasswordBody,
        responseType: 'blob'
    },
      options);
    }
  


export const getPersonSetTemporaryPasswordMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personSetTemporaryPassword>>, TError,{personUid: string | null;data: PersonSetTemporaryPasswordBody}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof personSetTemporaryPassword>>, TError,{personUid: string | null;data: PersonSetTemporaryPasswordBody}, TContext> => {

const mutationKey = ['personSetTemporaryPassword'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof personSetTemporaryPassword>>, {personUid: string | null;data: PersonSetTemporaryPasswordBody}> = (props) => {
          const {personUid,data} = props ?? {};

          return  personSetTemporaryPassword(personUid,data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PersonSetTemporaryPasswordMutationResult = NonNullable<Awaited<ReturnType<typeof personSetTemporaryPassword>>>
    export type PersonSetTemporaryPasswordMutationBody = PersonSetTemporaryPasswordBody
    export type PersonSetTemporaryPasswordMutationError = void

    /**
 * @summary Set a temporary password for a user.
 */
export const usePersonSetTemporaryPassword = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personSetTemporaryPassword>>, TError,{personUid: string | null;data: PersonSetTemporaryPasswordBody}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof personSetTemporaryPassword>>,
        TError,
        {personUid: string | null;data: PersonSetTemporaryPasswordBody},
        TContext
      > => {

      const mutationOptions = getPersonSetTemporaryPasswordMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Use this when a user is locked out of their authenticator. All prior recovery codes are
invalidated. Existing TOTP/Email mechanisms are intentionally left in place — the admin
returns the new codes to the user out of band, the user logs in with one, then re-enrolls
their device. Mirrors the temporary-password flow at SetTemporaryPassword.
 * @summary Regenerate 2FA recovery codes for a user.
 */
export const personRegenerateTwoFactorRecoveryCodes = (
    personUid: string | null,
 options?: SecondParameter<typeof customFetch>,) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/people/${personUid}/regenerateTwoFactorRecoveryCodes`, method: 'PUT',
        responseType: 'blob'
    },
      options);
    }
  


export const getPersonRegenerateTwoFactorRecoveryCodesMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personRegenerateTwoFactorRecoveryCodes>>, TError,{personUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof personRegenerateTwoFactorRecoveryCodes>>, TError,{personUid: string | null}, TContext> => {

const mutationKey = ['personRegenerateTwoFactorRecoveryCodes'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof personRegenerateTwoFactorRecoveryCodes>>, {personUid: string | null}> = (props) => {
          const {personUid} = props ?? {};

          return  personRegenerateTwoFactorRecoveryCodes(personUid,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PersonRegenerateTwoFactorRecoveryCodesMutationResult = NonNullable<Awaited<ReturnType<typeof personRegenerateTwoFactorRecoveryCodes>>>
    
    export type PersonRegenerateTwoFactorRecoveryCodesMutationError = void

    /**
 * @summary Regenerate 2FA recovery codes for a user.
 */
export const usePersonRegenerateTwoFactorRecoveryCodes = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personRegenerateTwoFactorRecoveryCodes>>, TError,{personUid: string | null}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof personRegenerateTwoFactorRecoveryCodes>>,
        TError,
        {personUid: string | null},
        TContext
      > => {

      const mutationOptions = getPersonRegenerateTwoFactorRecoveryCodesMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Sends an email to the user with a link to a page where they can reset their password.
The reset password token in the link is valid for 24 hours.
 * @summary Initiate the forgot password flow.
 */
export const personForgotPassword = (
    personForgotPasswordBody: NonReadonly<PersonForgotPasswordBody>,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/people/forgotPassword`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: personForgotPasswordBody,
        responseType: 'blob', signal
    },
      options);
    }
  


export const getPersonForgotPasswordMutationOptions = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personForgotPassword>>, TError,{data: NonReadonly<PersonForgotPasswordBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof personForgotPassword>>, TError,{data: NonReadonly<PersonForgotPasswordBody>}, TContext> => {

const mutationKey = ['personForgotPassword'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof personForgotPassword>>, {data: NonReadonly<PersonForgotPasswordBody>}> = (props) => {
          const {data} = props ?? {};

          return  personForgotPassword(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PersonForgotPasswordMutationResult = NonNullable<Awaited<ReturnType<typeof personForgotPassword>>>
    export type PersonForgotPasswordMutationBody = NonReadonly<PersonForgotPasswordBody>
    export type PersonForgotPasswordMutationError = void

    /**
 * @summary Initiate the forgot password flow.
 */
export const usePersonForgotPassword = <TError = void,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personForgotPassword>>, TError,{data: NonReadonly<PersonForgotPasswordBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof personForgotPassword>>,
        TError,
        {data: NonReadonly<PersonForgotPasswordBody>},
        TContext
      > => {

      const mutationOptions = getPersonForgotPasswordMutationOptions(options);

      return useMutation(mutationOptions);
    }
    /**
 * Sends an email containing a single-use, time-limited link that signs
the recipient in without a password. Always responds 200 regardless
of whether the email matches a known user or whether the feature is
enabled, so the endpoint cannot be used to enumerate accounts.
 * @summary Request a passwordless magic link to sign in.
 */
export const personRequestMagicLink = (
    personRequestMagicLinkBody: NonReadonly<PersonRequestMagicLinkBody>,
 options?: SecondParameter<typeof customFetch>,signal?: AbortSignal
) => {
      
      
      return customFetch<Blob>(
      {url: `/api/v1/crm/people/requestMagicLink`, method: 'POST',
      headers: {'Content-Type': 'application/json', },
      data: personRequestMagicLinkBody,
        responseType: 'blob', signal
    },
      options);
    }
  


export const getPersonRequestMagicLinkMutationOptions = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personRequestMagicLink>>, TError,{data: NonReadonly<PersonRequestMagicLinkBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
): UseMutationOptions<Awaited<ReturnType<typeof personRequestMagicLink>>, TError,{data: NonReadonly<PersonRequestMagicLinkBody>}, TContext> => {

const mutationKey = ['personRequestMagicLink'];
const {mutation: mutationOptions, request: requestOptions} = options ?
      options.mutation && 'mutationKey' in options.mutation && options.mutation.mutationKey ?
      options
      : {...options, mutation: {...options.mutation, mutationKey}}
      : {mutation: { mutationKey, }, request: undefined};

      


      const mutationFn: MutationFunction<Awaited<ReturnType<typeof personRequestMagicLink>>, {data: NonReadonly<PersonRequestMagicLinkBody>}> = (props) => {
          const {data} = props ?? {};

          return  personRequestMagicLink(data,requestOptions)
        }

        


  return  { mutationFn, ...mutationOptions }}

    export type PersonRequestMagicLinkMutationResult = NonNullable<Awaited<ReturnType<typeof personRequestMagicLink>>>
    export type PersonRequestMagicLinkMutationBody = NonReadonly<PersonRequestMagicLinkBody>
    export type PersonRequestMagicLinkMutationError = unknown

    /**
 * @summary Request a passwordless magic link to sign in.
 */
export const usePersonRequestMagicLink = <TError = unknown,
    TContext = unknown>(options?: { mutation?:UseMutationOptions<Awaited<ReturnType<typeof personRequestMagicLink>>, TError,{data: NonReadonly<PersonRequestMagicLinkBody>}, TContext>, request?: SecondParameter<typeof customFetch>}
 ): UseMutationResult<
        Awaited<ReturnType<typeof personRequestMagicLink>>,
        TError,
        {data: NonReadonly<PersonRequestMagicLinkBody>},
        TContext
      > => {

      const mutationOptions = getPersonRequestMagicLinkMutationOptions(options);

      return useMutation(mutationOptions);
    }
    