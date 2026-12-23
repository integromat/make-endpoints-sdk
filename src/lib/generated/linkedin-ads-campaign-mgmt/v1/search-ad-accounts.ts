// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type SearchAdAccountsInput = {
	/**
	 * LinkedIn `search` finder parameter, in the vendor's shape: each field is an object with a `values` list (OR within a field, AND across fields), and `test` is a plain boolean. Leave empty to return every ad account the connection can access.
	 */
	search?: {
		/**
		 * Status filter of the `search` finder: `status:(values:List(...))`. Leave empty to skip this filter.
		 */
		status?: {
			/**
			 * Values to match, any of them. Return only accounts with any of these statuses.
			 */
			values?: '' | 'ACTIVE' | 'CANCELED' | 'DRAFT' | 'PENDING_DELETION' | 'REMOVED';
		};
		/**
		 * Type filter of the `search` finder: `type:(values:List(...))`. Leave empty to skip this filter.
		 */
		type?: {
			/**
			 * Values to match, any of them. Return only accounts of any of these types.
			 */
			values?: '' | 'BUSINESS' | 'ENTERPRISE';
		};
		/**
		 * Reference filter of the `search` finder: `reference:(values:List(...))`. Leave empty to skip this filter.
		 */
		reference?: {
			/**
			 * Values to match, any of them. Return only accounts advertising on behalf of any of these entities.
			 *
			 * Items: URN of a person or organization, for example `urn:li:organization:2414183`.
			 */
			values?: string[];
		};
		/**
		 * Name filter of the `search` finder: `name:(values:List(...))`. Leave empty to skip this filter.
		 */
		name?: {
			/**
			 * Values to match, any of them. Return only accounts with any of these names.
			 *
			 * Items: Exact name of an ad account.
			 */
			values?: string[];
		};
		/**
		 * ID filter of the `search` finder: `id:(values:List(...))`. Leave empty to skip this filter.
		 */
		id?: {
			/**
			 * Values to match, any of them. Return only accounts with any of these URNs.
			 *
			 * Items: URN of an ad account, for example `urn:li:sponsoredAccount:512427088`.
			 */
			values?: string[];
		};
		/**
		 * Set to true to return only test accounts, false for only non-test accounts. When omitted both are returned.
		 */
		test?: boolean;
	};
	/**
	 * Sort order of the results by account ID. LinkedIn defaults to `ASCENDING`.
	 */
	sortOrder?: '' | 'ASCENDING' | 'DESCENDING';
	/**
	 * Number of elements to return. LinkedIn defaults to 100. Maximum 1000.
	 */
	pageSize?: number;
	/**
	 * Token from `metadata.nextPageToken` of the previous response to fetch the next page.
	 */
	pageToken?: string;
};

export type SearchAdAccountsOutput = {
	/**
	 * Ad accounts matching the search.
	 *
	 * Items: An ad account.
	 */
	elements?: {
		/**
		 * Unique numeric ID of the ad account.
		 */
		id?: number;
		/**
		 * Label of the ad account.
		 */
		name?: string;
		/**
		 * Type of the ad account. Possible values: `BUSINESS`, `ENTERPRISE`.
		 */
		type?: string;
		/**
		 * User-managed status of the ad account. Possible values: `ACTIVE`, `CANCELED`, `DRAFT`, `PENDING_DELETION`, `REMOVED`.
		 */
		status?: string;
		/**
		 * Three-letter ISO 4217 currency code of the account, for example `USD`.
		 */
		currency?: string;
		/**
		 * URN of the entity on whose behalf the account advertises, `urn:li:person:{id}` or `urn:li:organization:{id}`.
		 */
		reference?: string;
		/**
		 * System serving statuses. `RUNNABLE` when the account is eligible for serving, otherwise one or more reasons: `STOPPED`, `BILLING_HOLD`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `RESTRICTED_HOLD`, `INTERNAL_HOLD`.
		 *
		 * Items: A serving status value.
		 */
		servingStatuses?: string[];
		/**
		 * Whether the account is a test account.
		 */
		test?: boolean;
		/**
		 * Whether the campaign contact is notified about campaign optimization opportunities.
		 */
		notifiedOnCampaignOptimization?: boolean;
		/**
		 * Whether the creative contact is notified when a creative has been reviewed and approved.
		 */
		notifiedOnCreativeApproval?: boolean;
		/**
		 * Whether the creative contact is notified when a creative has been rejected.
		 */
		notifiedOnCreativeRejection?: boolean;
		/**
		 * Whether the campaign contact is notified when an associated campaign has completed.
		 */
		notifiedOnEndOfCampaign?: boolean;
		/**
		 * Whether the account owner is notified about new Campaign Manager features.
		 */
		notifiedOnNewFeaturesEnabled?: boolean;
		/**
		 * URN of the billing object associated with the account. ENTERPRISE accounts only. Available from API version `202611`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
		 */
		billingReference?: string;
		/**
		 * URN of the LinkedIn customer entity that originated the order, `urn:li:customer:{id}`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
		 */
		originatingCustomer?: string;
		/**
		 * Source product type of the campaigns under the account. Possible values: `MARKETING_SOLUTIONS`, `TALENT_SOLUTIONS`, `LINKEDIN_ON_LINKEDIN`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
		 */
		productType?: string;
		/**
		 * Creation and last modification stamps of the record.
		 */
		changeAuditStamps?: {
			/**
			 * When and by whom the record was created.
			 */
			created?: {
				/**
				 * Timestamp in milliseconds since the epoch.
				 */
				time?: number;
				/**
				 * URN of the member or system that performed the change, for example `urn:li:person:abc123`.
				 */
				actor?: string;
				/**
				 * URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.
				 */
				impersonator?: string;
			};
			/**
			 * When and by whom the record was last modified.
			 */
			lastModified?: {
				/**
				 * Timestamp in milliseconds since the epoch.
				 */
				time?: number;
				/**
				 * URN of the member or system that performed the change, for example `urn:li:person:abc123`.
				 */
				actor?: string;
				/**
				 * URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.
				 */
				impersonator?: string;
			};
		};
		/**
		 * Version information of the entity.
		 */
		version?: {
			/**
			 * Version tag of the entity. It starts at `1` and increases by one with every update.
			 */
			versionTag?: string;
		};
	}[];
	/**
	 * Cursor paging metadata of the search response.
	 */
	metadata?: {
		/**
		 * Token to pass as `pageToken` to fetch the next page. Absent or null on the last page.
		 */
		nextPageToken?: string;
	};
	/**
	 * Legacy index paging block LinkedIn still returns next to the cursor metadata. `start` and `count` do not reflect `pageSize`; use `metadata.nextPageToken` to page.
	 */
	paging?: {
		/**
		 * Legacy page size.
		 */
		count?: number;
		/**
		 * Legacy start index.
		 */
		start?: number;
		/**
		 * Paging links. Usually empty.
		 *
		 * Items: A paging link object.
		 */
		links?: Record<string, JSONValue>[];
	};
};

/**
 * Search ad accounts
 * Searches ad accounts by status, type, reference, name, ID or test flag.
 */
export async function searchAdAccounts(
	this: EndpointFunctionThis,
	payload: {
		input: SearchAdAccountsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<SearchAdAccountsOutput>> {
	const response = await this.endpointCaller<SearchAdAccountsOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'searchAdAccounts',
		},
		payload,
	);
	return response;
}
