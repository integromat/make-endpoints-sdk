// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type GetCampaignInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * Numeric ID of the campaign, for example `360035215`.
	 */
	id: number;
};

export type GetCampaignOutput = {
	/**
	 * Numeric ID of the campaign.
	 */
	id?: number;
	/**
	 * URN of the ad account, `urn:li:sponsoredAccount:{id}`.
	 */
	account?: string;
	/**
	 * URN of the campaign group, `urn:li:sponsoredCampaignGroup:{id}`.
	 */
	campaignGroup?: string;
	/**
	 * Name of the campaign.
	 */
	name?: string;
	/**
	 * Campaign type. Possible values: `TEXT_AD`, `SPONSORED_UPDATES`, `SPONSORED_INMAILS`, `DYNAMIC`.
	 */
	type?: string;
	/**
	 * Ad format of the campaign. Possible values: `CAROUSEL`, `FOLLOW_COMPANY`, `JOBS`, `SINGLE_VIDEO`, `SPONSORED_INMAIL`, `SPONSORED_MESSAGE`, `SPONSORED_UPDATE_EVENT`, `SPOTLIGHT`, `STANDARD_UPDATE`, `TEXT_AD`, or `UNSUPPORTED` for legacy creatives.
	 */
	format?: string;
	/**
	 * User-managed status. Possible values: `ACTIVE`, `PAUSED`, `ARCHIVED`, `COMPLETED`, `CANCELED`, `DRAFT`, `PENDING_DELETION`, `REMOVED`.
	 */
	status?: string;
	/**
	 * Objective of the campaign. Possible values: `BRAND_AWARENESS`, `ENGAGEMENT`, `JOB_APPLICANTS`, `LEAD_GENERATION`, `WEBSITE_CONVERSIONS`, `WEBSITE_VISIT`, `VIDEO_VIEWS`.
	 */
	objectiveType?: string;
	/**
	 * Pricing model. Possible values: `CPM`, `CPC`, `CPV`.
	 */
	costType?: string;
	/**
	 * How spending is optimized. Possible values: `NONE`, `ENHANCED_CONVERSION`, `MAX_IMPRESSION`, `MAX_CLICK`, `MAX_CONVERSION`, `MAX_VIDEO_VIEW`, `MAX_LEAD`, `MAX_QUALIFIED_LEAD`, `MAX_REACH`, `TARGET_COST_PER_CLICK`, `TARGET_COST_PER_IMPRESSION`, `TARGET_COST_PER_VIDEO_VIEW`, `CAP_COST_AND_MAXIMIZE_CLICKS`, `CAP_COST_AND_MAXIMIZE_IMPRESSIONS`, `CAP_COST_AND_MAXIMIZE_VIDEO_VIEWS`, `CAP_COST_AND_MAXIMIZE_LEADS`.
	 */
	optimizationTargetType?: string;
	/**
	 * How creatives are rotated. Possible values: `ROUND_ROBIN`, `OPTIMIZED`.
	 */
	creativeSelection?: string;
	/**
	 * Spend pacing strategy. Possible values: `LIFETIME`, `ACCELERATED`. Absent when the campaign is paced on the daily forecast.
	 */
	pacingStrategy?: string;
	/**
	 * Whether the campaign delivers to stories. Read-only.
	 */
	storyDeliveryEnabled?: boolean;
	/**
	 * Political advertising declaration. Possible values: `POLITICAL`, `NOT_POLITICAL`, `NOT_DECLARED`.
	 */
	politicalIntent?: string;
	/**
	 * URN of the beneficiary of the campaign, for example `urn:li:organization:{id}`.
	 */
	associatedEntity?: string;
	/**
	 * Whether Audience Expansion is enabled.
	 */
	audienceExpansionEnabled?: boolean;
	/**
	 * Whether the campaign is served on the LinkedIn Audience Network.
	 */
	offsiteDeliveryEnabled?: boolean;
	/**
	 * Whether the campaign is a Connected TV only campaign.
	 */
	connectedTelevisionOnly?: boolean;
	/**
	 * Whether the campaign belongs to a test account.
	 */
	test?: boolean;
	/**
	 * Maximum amount to spend per day (UTC).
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
	 * Maximum amount to spend over the life of the campaign.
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
	 * Bid, target cost or cost cap per click, impression or other event, depending on the pricing model.
	 */
	unitCost?: {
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
	 * Locale of the campaign.
	 */
	locale?: {
		/**
		 * Lowercase two-letter ISO 639 language code, for example `en`.
		 */
		language?: string;
		/**
		 * Uppercase two-letter ISO 3166 country code, for example `US`.
		 */
		country?: string;
	};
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
	 * Targeting criteria of the campaign: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN to an array of entity URNs.
	 */
	targetingCriteria?: Record<string, JSONValue>;
	/**
	 * Deprecated. Legacy targeting of campaigns created before `targetingCriteria`; LinkedIn still returns it for such campaigns. Absent once a campaign uses `targetingCriteria`.
	 */
	targeting?: {
		/**
		 * Deprecated. Object keyed by facet name with the included entity values.
		 */
		includedTargetingFacets?: Record<string, JSONValue>;
		/**
		 * Deprecated. Object keyed by facet name with the excluded entity values.
		 */
		excludedTargetingFacets?: Record<string, JSONValue>;
	};
	/**
	 * LinkedIn Audience Network placement preferences.
	 */
	offsitePreferences?: {
		/**
		 * IAB categories the campaign is served on or excluded from. Exclude takes precedence over include.
		 */
		iabCategories?: {
			/**
			 * IAB category URNs to serve on, for example `urn:li:iabCategory:IAB5`.
			 *
			 * Items: An IAB category URN.
			 */
			include?: string[];
			/**
			 * IAB category URNs to exclude, for example `urn:li:iabCategory:IAB20`.
			 *
			 * Items: An IAB category URN.
			 */
			exclude?: string[];
		};
		/**
		 * Uploaded publisher files with web domains or app store URLs. Only allowlists are accepted in `include` and only blocklists in `exclude`.
		 */
		publisherRestrictionFiles?: {
			/**
			 * Publisher file URNs to serve on, `urn:li:adPublisherFile:{id}`.
			 *
			 * Items: A publisher file URN.
			 */
			include?: string[];
			/**
			 * Publisher file URNs not to serve on, `urn:li:adPublisherFile:{id}`.
			 *
			 * Items: A publisher file URN.
			 */
			exclude?: string[];
		};
	};
	/**
	 * Additional optimization customization on top of the optimization target type.
	 */
	optimizationPreference?: {
		/**
		 * Frequency cap of the campaign. Supported for the `BRAND_AWARENESS` objective.
		 */
		frequencyOptimizationPreference?: {
			/**
			 * Type of frequency optimization. Possible value: `MAX_FREQUENCY`.
			 */
			optimizationType?: string;
			/**
			 * Maximum number of times the campaign is shown to a member in the time span. Between 3 and 30 for `MAX_FREQUENCY`.
			 */
			frequency?: number;
			/**
			 * Time span of the frequency rule.
			 */
			timeSpan?: {
				/**
				 * Length of the time span. Allowed value: `7`.
				 */
				duration?: number;
				/**
				 * Unit of the duration. Allowed value: `DAY`.
				 */
				unit?: string;
			};
		};
	};
	/**
	 * System-controlled serving statuses, for example `RUNNABLE`, `STOPPED`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `CAMPAIGN_START_DATE_HOLD`, `CAMPAIGN_END_DATE_HOLD`, `CAMPAIGN_TOTAL_BUDGET_HOLD`, `CAMPAIGN_AUDIENCE_COUNT_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_STATUS_HOLD`, `BILLING_HOLD`, `ACCOUNT_END_DATE_HOLD`.
	 *
	 * Items: A serving status value.
	 */
	servingStatuses?: string[];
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
 * Get a campaign
 * Returns a campaign of an ad account by its ID.
 */
export async function getCampaign(
	this: EndpointFunctionThis,
	payload: {
		input: GetCampaignInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetCampaignOutput>> {
	const response = await this.endpointCaller<GetCampaignOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'getCampaign',
		},
		payload,
	);
	return response;
}
