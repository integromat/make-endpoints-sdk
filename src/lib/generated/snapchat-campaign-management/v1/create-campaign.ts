// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateCampaignInput = {
	/**
	 * The Snapchat ID of the ad account to create the campaigns in. Get it from the listAdAccounts endpoint.
	 */
	ad_account_id: string;
	/**
	 * The campaigns to create, all in the ad account `ad_account_id`. Up to 30 campaigns per request. Snapchat returns one result item per campaign, in the same order.
	 *
	 * Items: A campaign to create.
	 */
	campaigns: {
		/**
		 * The Snapchat ID of the ad account. Use the same value as the `ad_account_id` path input.
		 */
		ad_account_id: string;
		/**
		 * The campaign name. Maximum 375 characters.
		 */
		name: string;
		/**
		 * The campaign status.
		 */
		status: 'ACTIVE' | 'PAUSED';
		/**
		 * When the campaign starts (ISO 8601 date and time).
		 */
		start_time: string;
		/**
		 * When the campaign ends (ISO 8601 date and time). Must be after `start_time`.
		 */
		end_time?: string;
		/**
		 * The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000 (see [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values)). The campaign daily budget must be at least 0.25 times the sum of its ad squad budgets. With `pacing_level` `CAMPAIGN`, at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required. The editable attributes table gives a minimum of 20,000,000 (20.00) for updates; the create docs state no minimum.
		 */
		daily_budget_micro?: number;
		/**
		 * The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000. It can be increased or removed; a lower cap must be at least 1.1 times the amount already spent. With `pacing_level` `CAMPAIGN`, at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required.
		 */
		lifetime_spend_cap_micro?: number;
		/**
		 * The apps to track for app install and post-install attribution. Needed for campaigns with `APP_INSTALL`, `DEEP_LINK`, `LENS_APP_INSTALL` or `LENS_DEEP_LINK` ads, and `STORY` ads that swipe up to an app install or deep link. Set it when you create the campaign: attribution needs it from the start.
		 */
		measurement_spec?: {
			/**
			 * The App Store ID of the iOS app, for example `1234`.
			 */
			ios_app_id?: string;
			/**
			 * The package name of the Android app, for example `com.snapchat.android`. It is a package name, not a web URL.
			 */
			android_app_url?: string;
		};
		/**
		 * The campaign objective. It replaces the deprecated `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals the ad squads can use.
		 */
		objective_v2_properties?: {
			/**
			 * The objective type.
			 */
			objective_v2_type?:
				| ''
				| 'AWARENESS_AND_ENGAGEMENT'
				| 'SALES'
				| 'TRAFFIC'
				| 'APP_PROMOTION'
				| 'LEADS';
			/**
			 * The promotion type. `PROMOTE_PLACES` is generally not available to create through the API. The business logic table also names `PROMOTE_STORIES`, which is not an accepted value here.
			 */
			promotion_type?:
				| ''
				| 'PROMOTE_PLACES'
				| 'PROMOTE_SHOWS'
				| 'APP_INSTALL'
				| 'APP_REENGAGEMENT';
		};
		/**
		 * The buy model. Default `AUCTION`. `RESERVED` is for Reach & Frequency campaigns, a beta feature available only to whitelisted ad accounts (see [Reach & Frequency](https://developers.snap.com/marketing-api/Ads-API/reach-and-frequency)). Smart Budgets (`pacing_level` `CAMPAIGN`) need `AUCTION`. Campaigns with `RESERVED` generally cannot be modified through the API.
		 */
		buy_model?: '' | 'AUCTION' | 'RESERVED';
		/**
		 * The regulation settings. Each setting must first be enabled at the ad account level.
		 */
		regulations?: {
			/**
			 * Set to `true` for campaigns that run housing, credit or employment (HCE) ads; such campaigns need it. Ad squads in an HCE campaign have fewer optimization goals.
			 */
			restricted_delivery_signals?: boolean;
			/**
			 * Candidate or ballot information for political ads, for example `Voting rights for dogs`. Optional, but may be required in some states. The paying advertiser must first be enabled at the ad account level.
			 */
			candidate_ballot_information?: string;
		};
		/**
		 * The app install configuration for every ad squad in the campaign, including SKAdNetwork enrollment. Leave it out for Snapchat attribution optimization. Once set, ad squads cannot use a different `mobile_app_id`.
		 */
		mobile_app_properties?: {
			/**
			 * The attribution and optimization logic. Required when `skad_network_status` is `ENROLLED`. `UNIFIED` and `UNIFIED_WITH_SKAN_MEASURE` need a Snap App with AppsFlyer or Adjust as its mobile measurement partner.
			 */
			app_optimization_type?: '' | 'SKAN' | 'UNIFIED' | 'UNIFIED_WITH_SKAN_MEASURE';
			/**
			 * The SKAdNetwork enrollment of the campaign.
			 */
			skad_network_status?: '' | 'ENROLLED' | 'NOT_ENROLLED';
			/**
			 * The Snap App ID of the mobile app. Required when `skad_network_status` is `ENROLLED`. Ad squads in the campaign must use the same ID in `event_sources`.
			 */
			mobile_app_id?: string;
		};
		/**
		 * The Smart Budgets rules that every ad squad in the campaign must mirror. Required when `pacing_level` is `CAMPAIGN`. Smart Budgets cannot be used with Dynamic Ads.
		 */
		shared_properties?: {
			/**
			 * The conversion location.
			 */
			shared_conversion_location?: '' | 'APP' | 'WEB' | 'CALL' | 'TEXT' | 'LEAD_FORM';
			/**
			 * The conversion window every ad squad must use, with `shared_optimization_goal` `PIXEL_PURCHASE`. Valid windows depend on the Pixel.
			 */
			shared_conversion_window?: '' | 'SWIPE_28DAY_VIEW_1DAY' | 'SWIPE_7DAY';
			/**
			 * The optimization goal every ad squad must use. Required when `shared_properties` is sent.
			 */
			shared_optimization_goal?: '' | 'IMPRESSIONS' | 'PIXEL_PURCHASE';
			/**
			 * The bid strategy every ad squad must use. Required when `shared_properties` is sent. The shared properties table spells the automatic option `AUTOBID`, while the examples and the ad squad `bid_strategy` use `AUTO_BID`; both values are offered. Check `TARGET_COST` eligibility first with the Target Cost check described in the [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#target-cost-check) docs.
			 */
			shared_ad_squad_bid_strategy?:
				| ''
				| 'AUTO_BID'
				| 'AUTOBID'
				| 'LOWEST_COST_WITH_MAX_BID'
				| 'TARGET_COST';
			/**
			 * The target cost bid shared by all ad squads, in micro-currency.
			 */
			target_cost_in_micro?: number;
			/**
			 * The Snapchat ID of the Pixel every ad squad must use. The Pixel must be accessible to the ad account. Required when `shared_optimization_goal` is `PIXEL_PURCHASE`.
			 */
			shared_pixel_id?: string;
		};
		/**
		 * The Dynamic Product Ads settings. Required for Dynamic Product Ads campaigns. See [Dynamic Product Ads](https://developers.snap.com/marketing-api/Ads-API/dynamic-product-ads#create-the-campaign).
		 */
		product_properties?: {
			/**
			 * The Snapchat ID of the product catalog to attach. Required when `product_properties` is sent.
			 */
			catalog_id?: string;
		};
		/**
		 * Where pacing is set. `CAMPAIGN` turns on Smart Budgets: then `shared_properties` is required, `buy_model` must be `AUCTION`, and at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required.
		 */
		pacing_level?: '' | 'AD_SQUAD' | 'CAMPAIGN';
	}[];
};

export type CreateCampaignOutput = {
	/**
	 * The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of this request.
	 */
	request_id?: string;
	/**
	 * One item per campaign.
	 *
	 * Items: The result for one campaign.
	 */
	campaigns?: {
		/**
		 * The status of this item, for example `SUCCESS` or `ERROR`.
		 */
		sub_request_status?: string;
		/**
		 * The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.
		 */
		sub_request_error_reason?: string;
		/**
		 * The campaign.
		 */
		campaign?: {
			/**
			 * The Snapchat ID of the campaign. Shown in the response examples; the attribute table does not list it.
			 */
			id?: string;
			/**
			 * When the campaign was created (ISO 8601). Shown in the response examples.
			 */
			created_at?: string;
			/**
			 * When the campaign was last updated (ISO 8601). Shown in the response examples.
			 */
			updated_at?: string;
			/**
			 * The campaign name. Maximum 375 characters.
			 */
			name?: string;
			/**
			 * The Snapchat ID of the ad account that owns the campaign.
			 */
			ad_account_id?: string;
			/**
			 * The campaign status. Values: `ACTIVE`, `PAUSED`.
			 */
			status?: string;
			/**
			 * When the campaign starts (ISO 8601).
			 */
			start_time?: string;
			/**
			 * When the campaign ends (ISO 8601).
			 */
			end_time?: string;
			/**
			 * The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).
			 */
			daily_budget_micro?: number;
			/**
			 * The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000.
			 */
			lifetime_spend_cap_micro?: number;
			/**
			 * The apps tracked for app install and post-install attribution on the ads of this campaign.
			 */
			measurement_spec?: {
				/**
				 * The App Store ID of the iOS app, for example `1234`.
				 */
				ios_app_id?: string;
				/**
				 * The package name of the Android app, for example `com.snapchat.android`.
				 */
				android_app_url?: string;
			};
			/**
			 * Deprecated. Replaced by `objective_v2_properties`; Snapchat still returns it and fills it in automatically. Documented values: `BRAND_AWARENESS` (default), `APP_CONVERSION`, `APP_INSTALL`, `CATALOG_SALES`, `ENGAGEMENT`, `LEAD_GENERATION`, `VIDEO_VIEW`, `WEB_CONVERSION`, `PROMOTE_STORIES`, `PROMOTE_PLACES`. Responses can also hold values outside this list, for example `APP_PROMOTION` or `SALES`.
			 */
			objective?: string;
			/**
			 * The campaign objective. It replaces `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals offered to the ad squads.
			 */
			objective_v2_properties?: {
				/**
				 * The objective type. Values: `AWARENESS_AND_ENGAGEMENT`, `SALES`, `TRAFFIC`, `APP_PROMOTION`, `LEADS`.
				 */
				objective_v2_type?: string;
				/**
				 * The promotion type. Values: `PROMOTE_PLACES`, `PROMOTE_SHOWS`, `APP_INSTALL`, `APP_REENGAGEMENT`.
				 */
				promotion_type?: string;
				/**
				 * Whether Snapchat filled in `objective_v2_properties` automatically from the old `objective` value. Shown only in the response examples; the docs do not describe it.
				 */
				is_auto_generated?: boolean;
			};
			/**
			 * The buy model. Values: `AUCTION` (default), `RESERVED` (Reach & Frequency campaigns).
			 */
			buy_model?: string;
			/**
			 * The reserved buy type, used only for Reach & Frequency campaigns. Value: `REACH_AND_FREQUENCY`.
			 */
			reserved_type?: string;
			/**
			 * The regulation settings of the campaign.
			 */
			regulations?: {
				/**
				 * Whether the campaign runs housing, credit or employment (HCE) ads.
				 */
				restricted_delivery_signals?: boolean;
				/**
				 * Candidate or ballot information for political ads.
				 */
				candidate_ballot_information?: string;
			};
			/**
			 * The delivery status codes of the campaign. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Campaign codes: `INVALID_CAMPAIGN_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_CAMPAIGN_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_REALTIME_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_DAILY_SPEND`, `NO_VALID_AD_SQUAD`, `INVALID_RF_FOR_RESERVED_BUY`, `INVALID_UNKNOWN_FORECAST_ERROR`, `INVALID_CAMPAIGN_HAS_NO_ACTIVE_AD_SQUAD`, `INVALID_TEST_ACCOUNT`. The response examples also show `DELIVERING` and `INVALID_UNKNOWN`, so the list is not closed.
			 *
			 * Items: A delivery status code.
			 */
			delivery_status?: string[];
			/**
			 * The app install configuration that applies to every ad squad in the campaign, including SKAdNetwork enrollment.
			 */
			mobile_app_properties?: {
				/**
				 * The attribution and optimization logic. Values: `SKAN`, `UNIFIED`, `UNIFIED_WITH_SKAN_MEASURE`.
				 */
				app_optimization_type?: string;
				/**
				 * The SKAdNetwork enrollment. Values: `ENROLLED`, `NOT_ENROLLED`.
				 */
				skad_network_status?: string;
				/**
				 * The Snap App ID of the mobile app.
				 */
				mobile_app_id?: string;
			};
			/**
			 * The Smart Budgets rules that every ad squad in the campaign must mirror.
			 */
			shared_properties?: {
				/**
				 * The conversion location. Values: `APP`, `WEB`, `CALL`, `TEXT`, `LEAD_FORM`.
				 */
				shared_conversion_location?: string;
				/**
				 * The conversion window every ad squad must use. Values in the docs: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.
				 */
				shared_conversion_window?: string;
				/**
				 * The optimization goal every ad squad must use. Values in the docs: `IMPRESSIONS`, `PIXEL_PURCHASE`.
				 */
				shared_optimization_goal?: string;
				/**
				 * The bid strategy every ad squad must use. The shared properties table lists `AUTOBID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`; the response examples return `AUTO_BID`.
				 */
				shared_ad_squad_bid_strategy?: string;
				/**
				 * The target cost bid shared by all ad squads, in micro-currency.
				 */
				target_cost_in_micro?: number;
				/**
				 * The Snapchat ID of the Pixel every ad squad must use.
				 */
				shared_pixel_id?: string;
			};
			/**
			 * `true` when the campaign is deleted. Returned only when the request sets `read_deleted_entities`.
			 */
			deleted?: boolean;
			/**
			 * The Dynamic Product Ads settings of the campaign. See [Dynamic Product Ads](https://developers.snap.com/marketing-api/Ads-API/dynamic-product-ads#create-the-campaign).
			 */
			product_properties?: {
				/**
				 * The Snapchat ID of the product catalog attached to the campaign.
				 */
				catalog_id?: string;
			};
			/**
			 * Where pacing is set. Values: `AD_SQUAD`, `CAMPAIGN` (Smart Budgets).
			 */
			pacing_level?: string;
			/**
			 * Read-only. Set automatically with Smart Budgets: the highest bid of the ad squads in the campaign, in micro-currency.
			 */
			auto_bid_max_bid_micro?: number;
			/**
			 * The creation state of the campaign, for example `PUBLISHED`. Shown only in the examples; the docs give no description or value list.
			 */
			creation_state?: string;
			/**
			 * The version number of the pacing properties, for example `0`. Shown only in the examples; the docs give no description.
			 */
			pacing_properties_version?: number;
			/**
			 * ID of the app that created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			created_by_app_id?: string;
			/**
			 * The user who created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			created_by_user?: string;
			/**
			 * ID of the app that last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			last_updated_by_app_id?: string;
			/**
			 * The user who last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			last_updated_by_user?: string;
		};
	}[];
};

/**
 * Create campaigns
 * Creates one or more campaigns in a Snapchat ad account.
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
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'createCampaign',
		},
		payload,
	);
	return response;
}
