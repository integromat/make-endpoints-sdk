// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListCampaignsInput = {
	/**
	 * The Snapchat ID of the ad account. Get it from the listAdAccounts endpoint.
	 */
	ad_account_id: string;
	/**
	 * Set to `true` to return the `deleted` attribute on deleted campaigns. Only `true` is documented. Cannot be combined with `sort`.
	 */
	read_deleted_entities?: boolean;
	/**
	 * Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated campaigns by creation time. Cannot be combined with `read_deleted_entities`.
	 */
	sort?: '' | 'updated_at-desc' | 'created_at-desc';
	/**
	 * The number of campaigns per page, from 50 to 1000. Default 1000.
	 */
	limit?: number;
	/**
	 * Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.
	 */
	cursor?: string;
};

export type ListCampaignsOutput = {
	/**
	 * The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.
	 */
	request_status?: string;
	/**
	 * The Snapchat ID of this request.
	 */
	request_id?: string;
	/**
	 * Paging details. Empty on the last page.
	 */
	paging?: {
		/**
		 * The full URL of the next page. Its `cursor` query value goes into the `cursor` input of the next call. Missing on the last page.
		 */
		next_link?: string;
	};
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
 * List campaigns
 * Lists the campaigns in a Snapchat ad account, one page per call.
 */
export async function listCampaigns(
	this: EndpointFunctionThis,
	payload: {
		input: ListCampaignsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListCampaignsOutput>> {
	const response = await this.endpointCaller<ListCampaignsOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'listCampaigns',
		},
		payload,
	);
	return response;
}
