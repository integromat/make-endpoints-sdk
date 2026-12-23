// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type CreateCampaignInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * URN of the ad account, for example `urn:li:sponsoredAccount:512427088`. Must match the ad account of the path.
	 */
	account: string;
	/**
	 * URN of the campaign group, for example `urn:li:sponsoredCampaignGroup:600360846`.
	 */
	campaignGroup: string;
	/**
	 * Name of the campaign.
	 */
	name: string;
	/**
	 * Campaign type.
	 */
	type: 'TEXT_AD' | 'SPONSORED_UPDATES' | 'SPONSORED_INMAILS' | 'DYNAMIC';
	/**
	 * Ad format of the campaign. Required for `DYNAMIC`, carousel and video campaigns; otherwise LinkedIn sets it from the first creative.
	 */
	format?:
		| ''
		| 'CAROUSEL'
		| 'FOLLOW_COMPANY'
		| 'JOBS'
		| 'SINGLE_VIDEO'
		| 'SPONSORED_INMAIL'
		| 'SPONSORED_MESSAGE'
		| 'SPONSORED_UPDATE_EVENT'
		| 'SPOTLIGHT'
		| 'STANDARD_UPDATE'
		| 'TEXT_AD';
	/**
	 * Objective of the campaign. When the campaign group has an objective, the campaign inherits it.
	 */
	objectiveType?:
		| ''
		| 'BRAND_AWARENESS'
		| 'ENGAGEMENT'
		| 'JOB_APPLICANTS'
		| 'LEAD_GENERATION'
		| 'WEBSITE_CONVERSIONS'
		| 'WEBSITE_VISIT'
		| 'VIDEO_VIEWS';
	/**
	 * Pricing model. `CPM` is cost per thousand impressions (for `SPONSORED_INMAILS` cost per send is CPM x 1000), `CPC` cost per click, `CPV` cost per video view.
	 */
	costType: 'CPM' | 'CPC' | 'CPV';
	/**
	 * Locale of the campaign. The country and language combination must be one of the supported locales.
	 */
	locale: {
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
	 * Initial status. Use `DRAFT` to create the campaign without serving it, `ACTIVE` to start serving as soon as the schedule allows, or `PAUSED`.
	 */
	status: 'ACTIVE' | 'PAUSED' | 'DRAFT';
	/**
	 * Scheduled date range in which the campaign runs.
	 */
	runSchedule?: {
		/**
		 * Inclusive start timestamp in milliseconds since the epoch. Required by LinkedIn.
		 */
		start?: number;
		/**
		 * Exclusive end timestamp in milliseconds since the epoch. Omit for an open-ended schedule; required when `totalBudget` is set.
		 */
		end?: number;
	};
	/**
	 * Maximum amount to spend per day (UTC). Required unless `totalBudget` is provided.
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
	 * Maximum amount to spend over the life of the campaign. Required unless `dailyBudget` is provided; requires `runSchedule.end`.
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
	 * Bid amount (manual bidding), target cost or cost cap per click, impression or event. LinkedIn defaults to 0 in the account currency; set a non-negative value for manual, target cost or cost cap bidding.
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
	 * `NONE` and `ENHANCED_CONVERSION` keep manual bidding; `MAX_*` values enable auto-bidding; `TARGET_COST_PER_*` enable target cost bidding; `CAP_COST_AND_MAXIMIZE_*` enable cost cap bidding. LinkedIn defaults to `NONE`.
	 */
	optimizationTargetType?:
		| ''
		| 'NONE'
		| 'ENHANCED_CONVERSION'
		| 'MAX_IMPRESSION'
		| 'MAX_CLICK'
		| 'MAX_CONVERSION'
		| 'MAX_VIDEO_VIEW'
		| 'MAX_LEAD'
		| 'MAX_QUALIFIED_LEAD'
		| 'MAX_REACH'
		| 'TARGET_COST_PER_CLICK'
		| 'TARGET_COST_PER_IMPRESSION'
		| 'TARGET_COST_PER_VIDEO_VIEW'
		| 'CAP_COST_AND_MAXIMIZE_CLICKS'
		| 'CAP_COST_AND_MAXIMIZE_IMPRESSIONS'
		| 'CAP_COST_AND_MAXIMIZE_VIDEO_VIEWS'
		| 'CAP_COST_AND_MAXIMIZE_LEADS';
	/**
	 * How creatives are rotated. `OPTIMIZED` is not available for `SPONSORED_INMAILS`. LinkedIn defaults to `OPTIMIZED`.
	 */
	creativeSelection?: '' | 'ROUND_ROBIN' | 'OPTIMIZED';
	/**
	 * Targeting criteria of the campaign in the vendor format: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN (for example `urn:li:adTargetingFacet:locations`) to an array of entity URNs (for example `urn:li:geo:103644278`). Example: `{"include":{"and":[{"or":{"urn:li:adTargetingFacet:locations":["urn:li:geo:103644278"]}},{"or":{"urn:li:adTargetingFacet:interfaceLocales":["urn:li:locale:en_US"]}}]}}`. The `interfaceLocales` facet is required when targeting is set. Required by LinkedIn on creation unless the deprecated `targeting` object is provided, which this endpoint does not expose.
	 */
	targetingCriteria?: Record<string, JSONValue>;
	/**
	 * URN of the beneficiary of the campaign, for example `urn:li:organization:2414183`. Required for Sponsored Content, Dynamic Ads and Lead Gen Forms.
	 */
	associatedEntity?: string;
	/**
	 * Enable Audience Expansion for the campaign. LinkedIn defaults to false.
	 */
	audienceExpansionEnabled?: boolean;
	/**
	 * Serve the campaign on the LinkedIn Audience Network. Required by LinkedIn, no default. Must be true when `connectedTelevisionOnly` is true.
	 */
	offsiteDeliveryEnabled: boolean;
	/**
	 * Create a Connected TV only campaign. LinkedIn defaults to false.
	 */
	connectedTelevisionOnly?: boolean;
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
	 * Frequency cap on top of the optimization target type. Supported for the `BRAND_AWARENESS` objective.
	 */
	optimizationPreference?: {
		/**
		 * Frequency cap of the campaign. Supported for the `BRAND_AWARENESS` objective.
		 */
		frequencyOptimizationPreference?: {
			/**
			 * Type of frequency optimization. LinkedIn supports `MAX_FREQUENCY` only.
			 */
			optimizationType?: '' | 'MAX_FREQUENCY';
			/**
			 * Maximum number of times the campaign is shown to a member in the time span. Between 3 and 30 for `MAX_FREQUENCY`.
			 */
			frequency?: number;
			/**
			 * Time span of the frequency rule.
			 */
			timeSpan?: {
				/**
				 * Length of the time span. LinkedIn supports `7` only.
				 */
				duration?: number;
				/**
				 * Unit of the duration. LinkedIn supports `DAY` only.
				 */
				unit?: '' | 'DAY';
			};
		};
	};
	/**
	 * Spend pacing. Set on creation only; omit to pace on the daily forecast. Ignored when the campaign group uses budget optimization.
	 */
	pacingStrategy?: '' | 'LIFETIME' | 'ACCELERATED';
	/**
	 * Declaration whether the campaign is political advertising. Required by LinkedIn; use `NOT_DECLARED` when the advertiser has not declared it.
	 */
	politicalIntent: 'POLITICAL' | 'NOT_POLITICAL' | 'NOT_DECLARED';
};

export type CreateCampaignOutput = {
	/**
	 * Numeric ID of the created campaign, for example `164380864`, taken from the `x-restli-id` response header. Pass it as `id` to `getCampaign`; the campaign URN is `urn:li:sponsoredCampaign:{id}`.
	 */
	id?: string;
};

/**
 * Create a campaign
 * Creates a campaign in an ad account.
 */
export async function createCampaign(
	this: EndpointFunctionThis,
	payload: {
		input: CreateCampaignInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateCampaignOutput>> {
	const response = await this.endpointCaller<CreateCampaignOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'createCampaign',
		},
		payload,
	);
	return response;
}
