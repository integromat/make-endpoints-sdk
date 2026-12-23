// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type SearchCampaignGroupsInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * LinkedIn `search` finder parameter, in the vendor's shape: each field is an object with a `values` list (OR within a field, AND across fields), and `test` is a plain boolean. Leave empty to return every campaign group the connection can access.
	 */
	search?: {
		/**
		 * ID filter of the `search` finder: `id:(values:List(...))`. Leave empty to skip this filter.
		 */
		id?: {
			/**
			 * Values to match, any of them. Return only campaign groups with any of these URNs.
			 *
			 * Items: URN of a campaign group, for example `urn:li:sponsoredCampaignGroup:600360846`.
			 */
			values?: string[];
		};
		/**
		 * Status filter of the `search` finder: `status:(values:List(...))`. Leave empty to skip this filter.
		 */
		status?: {
			/**
			 * Values to match, any of them. Return only campaign groups with any of these statuses.
			 */
			values?:
				| ''
				| 'ACTIVE'
				| 'ARCHIVED'
				| 'CANCELED'
				| 'DRAFT'
				| 'PAUSED'
				| 'PENDING_DELETION'
				| 'REMOVED';
		};
		/**
		 * Name filter of the `search` finder: `name:(values:List(...))`. Leave empty to skip this filter.
		 */
		name?: {
			/**
			 * Values to match, any of them. Return only campaign groups with any of these names.
			 *
			 * Items: Exact name of a campaign group.
			 */
			values?: string[];
		};
		/**
		 * Set to true to return only test campaign groups, false for only non-test campaign groups. When omitted both are returned.
		 */
		test?: boolean;
	};
	/**
	 * Sort order of the results by campaign group ID. LinkedIn defaults to `ASCENDING`.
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

export type SearchCampaignGroupsOutput = {
	/**
	 * Campaign groups matching the search.
	 *
	 * Items: A campaign group.
	 */
	elements?: {
		/**
		 * Numeric ID of the campaign group.
		 */
		id?: number;
		/**
		 * URN of the ad account the campaign group belongs to, `urn:li:sponsoredAccount:{id}`.
		 */
		account?: string;
		/**
		 * Name of the campaign group.
		 */
		name?: string;
		/**
		 * User-managed status. Possible values: `ACTIVE`, `ARCHIVED`, `CANCELED`, `DRAFT`, `PAUSED`, `PENDING_DELETION`, `REMOVED`.
		 */
		status?: string;
		/**
		 * Scheduled date range in which the entity runs.
		 */
		runSchedule?: {
			/**
			 * Inclusive start timestamp in milliseconds since the epoch.
			 */
			start?: number;
			/**
			 * Exclusive end timestamp in milliseconds since the epoch. Not present for an open-ended schedule.
			 */
			end?: number;
		};
		/**
		 * Maximum amount to spend across all campaigns of the group for its duration, or the shared budget when budget optimization is `DYNAMIC`.
		 */
		totalBudget?: {
			/**
			 * The amount of money as a decimal number string, for example `30.00`.
			 */
			amount?: string;
			/**
			 * ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.
			 */
			currencyCode?: string;
		};
		/**
		 * Daily budget shared among the campaigns of the group. Only present when `budgetOptimization.budgetOptimizationStrategy` is `DYNAMIC`.
		 */
		dailyBudget?: {
			/**
			 * The amount of money as a decimal number string, for example `30.00`.
			 */
			amount?: string;
			/**
			 * ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.
			 */
			currencyCode?: string;
		};
		/**
		 * System-controlled serving statuses: `RUNNABLE`, `STOPPED`, `BILLING_HOLD`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`.
		 *
		 * Items: A serving status value.
		 */
		servingStatuses?: string[];
		/**
		 * Whether the group was created by the system to backfill existing campaigns (the default group of an account).
		 */
		backfilled?: boolean;
		/**
		 * Whether the campaign group belongs to a test account.
		 */
		test?: boolean;
		/**
		 * Campaign types allowed in the group. Returned only for ENTERPRISE accounts. Values: `TEXT_AD`, `SPONSORED_UPDATES`, `SPONSORED_INMAILS`, `DYNAMIC`.
		 *
		 * Items: A campaign type value.
		 */
		allowedCampaignTypes?: string[];
		/**
		 * Objective of the campaign group, inherited by its campaigns. Possible values: `BRAND_AWARENESS`, `ENGAGEMENT`, `JOB_APPLICANTS`, `LEAD_GENERATION`, `WEBSITE_CONVERSIONS`, `WEBSITE_VISIT`, `VIDEO_VIEWS`.
		 */
		objectiveType?: string;
		/**
		 * Budget optimization settings of the group.
		 */
		budgetOptimization?: {
			/**
			 * Bidding strategy shared by the campaigns of the group. Possible values: `MAXIMUM_DELIVERY`, `MANUAL`, `COST_CAP`.
			 */
			bidStrategy?: string;
			/**
			 * How the budget is allocated across campaigns. Possible value: `DYNAMIC`.
			 */
			budgetOptimizationStrategy?: string;
		};
		/**
		 * Beneficiary of the campaign group (enterprise accounts). Exactly one member is set. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
		 */
		beneficiaryReference?: {
			/**
			 * Company URN of the beneficiary, `urn:li:company:{id}`.
			 */
			company?: string;
			/**
			 * Organization URN of the beneficiary, `urn:li:organization:{id}`.
			 */
			organization?: string;
		};
		/**
		 * URN of the billing object. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
		 */
		billingReference?: string;
		/**
		 * URN of the parent of the billing object. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
		 */
		billingParentReference?: string;
		/**
		 * Whether the campaigns participate in an auction or have reserved inventory. Possible values: `AUCTION`, `RESERVATION`. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.
		 */
		buyingType?: string;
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
 * Search campaign groups
 * Searches the campaign groups of an ad account by ID, status, name or test flag.
 */
export async function searchCampaignGroups(
	this: EndpointFunctionThis,
	payload: {
		input: SearchCampaignGroupsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<SearchCampaignGroupsOutput>> {
	const response = await this.endpointCaller<SearchCampaignGroupsOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'searchCampaignGroups',
		},
		payload,
	);
	return response;
}
