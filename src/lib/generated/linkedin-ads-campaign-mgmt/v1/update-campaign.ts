// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UpdateCampaignInput = {
	/**
	 * Numeric ID of the ad account, for example `512427088`.
	 */
	adAccountId: number;
	/**
	 * Numeric ID of the campaign, for example `360035215`.
	 */
	id: number;
	/**
	 * New name of the campaign.
	 */
	name?: string;
	/**
	 * New status. Set `ACTIVE` together with `runSchedule` to reactivate a `COMPLETED` campaign; `PENDING_DELETION` starts the deletion of a non-draft campaign.
	 */
	status?: '' | 'ACTIVE' | 'PAUSED' | 'ARCHIVED' | 'DRAFT' | 'PENDING_DELETION';
	/**
	 * Scheduled date range in which the campaign runs.
	 */
	runSchedule?: {
		/**
		 * Start timestamp in milliseconds since the epoch. Immutable: resend the original start, for example when reactivating a completed campaign.
		 */
		start?: number;
		/**
		 * New exclusive end timestamp in milliseconds since the epoch.
		 */
		end?: number;
	};
	/**
	 * URN of the campaign group to move the campaign to, for example `urn:li:sponsoredCampaignGroup:600360846`.
	 */
	campaignGroup?: string;
	/**
	 * New pricing model: `CPM`, `CPC` or `CPV`.
	 */
	costType?: '' | 'CPM' | 'CPC' | 'CPV';
	/**
	 * New daily budget.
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
	 * New total budget. Use `delete` with `totalBudget` to remove it.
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
	 * New bid, target cost or cost cap. Update it together with `optimizationTargetType` when switching bidding strategies.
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
	 * Targeting criteria of the campaign in the vendor format: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN (for example `urn:li:adTargetingFacet:locations`) to an array of entity URNs (for example `urn:li:geo:103644278`). Example: `{"include":{"and":[{"or":{"urn:li:adTargetingFacet:locations":["urn:li:geo:103644278"]}},{"or":{"urn:li:adTargetingFacet:interfaceLocales":["urn:li:locale:en_US"]}}]}}`. The `interfaceLocales` facet is required when targeting is set. Replaces the whole targeting of the campaign.
	 */
	targetingCriteria?: Record<string, JSONValue>;
	/**
	 * New objective of the campaign.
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
	 * New optimization target type.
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
	 * New creative rotation mode.
	 */
	creativeSelection?: '' | 'ROUND_ROBIN' | 'OPTIMIZED';
	/**
	 * New beneficiary URN, for example `urn:li:organization:2414183`.
	 */
	associatedEntity?: string;
	/**
	 * Enable or disable Audience Expansion.
	 */
	audienceExpansionEnabled?: boolean;
	/**
	 * Enable or disable delivery on the LinkedIn Audience Network.
	 */
	offsiteDeliveryEnabled?: boolean;
	/**
	 * Switch the campaign to or from a Connected TV only campaign. LinkedIn validates the campaign as it will be after the patch (`offsiteDeliveryEnabled` must be true and publisher restriction files must be CTV lists).
	 */
	connectedTelevisionOnly?: boolean;
	/**
	 * New LinkedIn Audience Network placement preferences.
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
	 * New frequency cap settings.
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
	 * New locale of the campaign.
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
	 * New political advertising declaration; update it when the targeting changes.
	 */
	politicalIntent?: '' | 'POLITICAL' | 'NOT_POLITICAL' | 'NOT_DECLARED';
	/**
	 * Fields to remove from the campaign. Removing `totalBudget` makes the campaign budget unlimited.
	 */
	delete?: '' | 'totalBudget';
};

export type UpdateCampaignOutput = Record<string, never>;

/**
 * Update a campaign
 * Partially updates a campaign of an ad account, including reactivating a completed campaign or removing its total budget.
 */
export async function updateCampaign(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateCampaignInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateCampaignOutput>> {
	const response = await this.endpointCaller<UpdateCampaignOutput>(
		{
			appName: 'linkedin-ads-campaign-mgmt',
			appVersion: 1,
			endpointName: 'updateCampaign',
		},
		payload,
	);
	return response;
}
