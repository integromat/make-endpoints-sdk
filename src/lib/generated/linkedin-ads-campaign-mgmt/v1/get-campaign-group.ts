// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetCampaignGroupInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * Numeric ID of the campaign group, for example `600360846`.
	 */
	id: number;
};

export type GetCampaignGroupOutput = {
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
};

/**
 * Get a campaign group
 * Returns a campaign group of an ad account by its ID.
 */
export async function getCampaignGroup(
	this: EndpointFunctionThis,
	payload: {
		input: GetCampaignGroupInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetCampaignGroupOutput>> {
	const response = await this.endpointCaller<GetCampaignGroupOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'getCampaignGroup',
		},
		payload,
	);
	return response;
}
