// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListCampaignsInput = {
	/**
	 * Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.
	 */
	advertiser_id: string;
	/**
	 * Filters on the campaigns. When not set, all campaigns that are not deleted are returned.
	 */
	filtering?: {
		/**
		 * Filter by campaign IDs. Max size: 100.
		 *
		 * @maxItems 100
		 *
		 * Items: A campaign ID.
		 */
		campaign_ids?: string[];
		/**
		 * Filter by campaign name. Fuzzy match is supported.
		 */
		campaign_name?: string;
		/**
		 * Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).
		 */
		campaign_automation_type?: '' | 'MANUAL' | 'SMART_PLUS' | 'UPGRADED_SMART_PLUS';
		/**
		 * Filter by campaign origins (campaign sources). Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App), `TT_ADS_PLATFORM` (a non-Promote campaign created through the API or in TikTok Ads Manager). Default value: `["TT_ADS_PLATFORM"]`. Only the following settings can be retrieved for a Promote campaign: `advertiser_id`, `campaign_id`, `create_time`, `campaign_name`, `operation_status`, `secondary_status`. To learn more about the availability of and the supported filters for Promote campaigns, see [Promote campaigns](https://business-api.tiktok.com/portal/docs?id=1785880454546433).
		 */
		campaign_system_origins?: '' | 'PROMOTE' | 'TT_ADS_PLATFORM';
		/**
		 * Filter by primary status. To include deleted campaigns, use `STATUS_DELETE` or `STATUS_ALL`. Campaigns do not have the statuses `STATUS_TIME_DONE`, `STATUS_RF_CLOSED` and `STATUS_FROZEN` (they apply to R&F ad groups and ads), so they are not offered. See [Enumeration - Primary status](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
		 */
		primary_status?:
			| ''
			| 'STATUS_DELETE'
			| 'STATUS_DELIVERY_OK'
			| 'STATUS_DISABLE'
			| 'STATUS_NOT_DELIVERY'
			| 'STATUS_ALL'
			| 'STATUS_NOT_DELETE';
		/**
		 * Filter by campaign secondary status. See [Supported secondary statuses for a primary status](https://business-api.tiktok.com/portal/docs?id=1757239620352002) for the values that are valid with the `primary_status` you set. `CAMPAIGN_STATUS_IDENTITY_USED_BY_GMV_MAX_AD` is not supported as a filter by this TikTok endpoint.
		 */
		secondary_status?:
			| ''
			| 'CAMPAIGN_STATUS_DELETE'
			| 'CAMPAIGN_STATUS_ADVERTISER_AUDIT_DENY'
			| 'CAMPAIGN_STATUS_ADVERTISER_AUDIT'
			| 'ADVERTISER_CONTRACT_PENDING'
			| 'ADVERTISER_ACCOUNT_PUNISH'
			| 'CAMPAIGN_STATUS_BUDGET_EXCEED'
			| 'CAMPAIGN_STATUS_DISABLE'
			| 'CAMPAIGN_STATUS_AWAITING_RELEASE'
			| 'CAMPAIGN_STATUS_ENABLE'
			| 'CAMPAIGN_STATUS_ALL'
			| 'CAMPAIGN_STATUS_NOT_DELETE'
			| 'CAMPAIGN_STATUS_TTS_TT_ASSET_UNAVAILABLE'
			| 'CAMPAIGN_STATUS_TTS_TT_IDENTITY_UNAVAILABLE'
			| 'CAMPAIGN_STATUS_TIKTOK_SHOP_UNAVAILABLE'
			| 'CAMPAIGN_STATUS_REVIEW_DISAPPROVED'
			| 'CAMPAIGN_STATUS_AD_UNAVAILABLE'
			| 'CAMPAIGN_STATUS_PRODUCT_UNAVAILABLE'
			| 'CAMPAIGN_STATUS_LIVE_GMV_MAX_AUTHORIZATION_CANCEL'
			| 'CAMPAIGN_STATUS_PRODUCT_GMV_MAX_AUTHORIZATION_CANCEL'
			| 'CAMPAIGN_STATUS_IDENTITY_USED_BY_LIVE_GMV_MAX'
			| 'CAMPAIGN_STATUS_PRODUCT_USED_BY_PRODUCT_GMV_MAX';
		/**
		 * Filter by advertising objective. See [Enumeration - Advertising objective](https://business-api.tiktok.com/portal/docs?id=1737174886619138). `RF_REACH` is an allowlisted objective (Reservation Reach & Frequency or TikTok Pulse); it is available only to allowlisted advertisers. `TOPVIEW_REACH` cannot be used as a filter on this endpoint; to filter TopView campaigns, use `buying_types` = `RESERVATION_TOP_VIEW` instead.
		 */
		objective_type?:
			| ''
			| 'APP_PROMOTION'
			| 'WEB_CONVERSIONS'
			| 'REACH'
			| 'BRAND_CONSIDERATION'
			| 'TRAFFIC'
			| 'VIDEO_VIEWS'
			| 'PRODUCT_SALES'
			| 'ENGAGEMENT'
			| 'LEAD_GENERATION'
			| 'RF_REACH';
		/**
		 * Sales destination, the destination where you want to drive your sales. Enum values: `TIKTOK_SHOP` (TikTok Shop: drive sales on your TikTok Shop), `WEBSITE` (website: drive sales on your website), `APP` (app: drive sales on your app, product catalog required), `WEB_AND_APP` (website and app: drive sales on both your website and your app).
		 */
		sales_destination?: '' | 'TIKTOK_SHOP' | 'WEBSITE' | 'APP' | 'WEB_AND_APP';
		/**
		 * Filter by buying types. Enum values: `AUCTION` (Auction ads), `RESERVATION_RF` (Reservation Reach & Frequency ads and TikTok Pulse ads), `RESERVATION_TOP_VIEW` (Reservation TopView ads). Default value: `["AUCTION", "RESERVATION_RF"]`. To learn more about the availability of TopView ads in the API, see [TopView](https://business-api.tiktok.com/portal/docs?id=1804258360285186). **Note**: The enum value `RESERVATION_TOP_VIEW` cannot be combined with other values. To filter TopView ads, set this field to `["RESERVATION_TOP_VIEW"]`.
		 */
		buying_types?: '' | 'AUCTION' | 'RESERVATION_RF' | 'RESERVATION_TOP_VIEW';
		/**
		 * Filter by whether the campaign is an automated campaign type. Supported values: `true` (the campaign is either a Smart+ Campaign or a Smart Performance Web Campaign), `false` (the campaign is a standard campaign type). **Note**: If you do not specify this field, you will get all campaigns.
		 */
		is_smart_performance_campaign?: boolean;
		/**
		 * Filter by whether the campaign is a Smart+, Search Ads Campaign, or neither. Enum values: `SPC` (Smart+ Campaigns), `SEARCH_CAMPAIGN` (Search Ads Campaigns), `OTHER` (non-Smart+ non-Search Ads Campaigns). If you do not specify this field, you will get all campaigns.
		 */
		creative_campaign_type?: '' | 'SPC' | 'SEARCH_CAMPAIGN' | 'OTHER';
		/**
		 * Filter by whether split test has been enabled for the campaign or not. `true`: Only get campaigns with enabled split test, `false`: Only get disabled campaigns. **Note**: If you do not specify this field, you will get all campaigns.
		 */
		split_test_enabled?: boolean;
		/**
		 * Filter by product source of the campaign. Enum values: `CATALOG` (Catalog), `STORE` (TikTok Shop, or TikTok Showcase). If you pass in this field, the results will only include campaigns with the Product Sales advertising objective (`objective_type` = `PRODUCT_SALES`). The `objective_type` filter, if specified at the same time, can only be set as `PRODUCT_SALES`.
		 */
		campaign_product_source?: '' | 'CATALOG' | 'STORE';
		/**
		 * Filter by optimization goal. See [Enumeration - Optimization goal](https://business-api.tiktok.com/portal/docs?id=1737174886619138#item-link-Optimization%20Goal).
		 */
		optimization_goal?:
			| ''
			| 'CLICK'
			| 'CONVERT'
			| 'INSTALL'
			| 'IN_APP_EVENT'
			| 'SHOW'
			| 'REACH'
			| 'LEAD_GENERATION'
			| 'LEADS'
			| 'WEBSITE_ENGAGEMENT'
			| 'CONVERSATION'
			| 'FOLLOWERS'
			| 'PAGE_VISIT'
			| 'VALUE'
			| 'AUTOMATIC_VALUE_OPTIMIZATION'
			| 'GMV'
			| 'PURCHASES'
			| 'INITIATE_CHECKOUTS'
			| 'MT_LIVE_ROOM'
			| 'PRODUCT_CLICK_IN_LIVE'
			| 'ENGAGED_VIEW'
			| 'ENGAGED_VIEW_FIFTEEN'
			| 'TRAFFIC_LANDING_PAGE_VIEW'
			| 'DESTINATION_VISIT'
			| 'PREFERRED_LEAD';
		/**
		 * Filter regular campaigns or iOS 14 (Dedicated) campaigns.
		 */
		campaign_type?: '' | 'REGULAR_CAMPAIGN' | 'IOS14_CAMPAIGN';
		/**
		 * Returns campaigns created later than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.
		 */
		creation_filter_start_time?: string;
		/**
		 * Returns campaigns created earlier than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.
		 */
		creation_filter_end_time?: string;
	};
	/**
	 * Fields of each campaign to return. When not specified, all fields are returned.
	 */
	fields?:
		| ''
		| 'advertiser_id'
		| 'campaign_id'
		| 'campaign_system_origin'
		| 'create_time'
		| 'modify_time'
		| 'objective_type'
		| 'app_promotion_type'
		| 'virtual_objective_type'
		| 'sales_destination'
		| 'is_search_campaign'
		| 'campaign_automation_type'
		| 'is_smart_performance_campaign'
		| 'campaign_type'
		| 'app_id'
		| 'is_advanced_dedicated_campaign'
		| 'disable_skan_campaign'
		| 'bid_align_type'
		| 'campaign_app_profile_page_state'
		| 'rf_campaign_type'
		| 'campaign_product_source'
		| 'catalog_enabled'
		| 'campaign_name'
		| 'special_industries'
		| 'budget_optimize_on'
		| 'bid_type'
		| 'deep_bid_type'
		| 'roas_bid'
		| 'optimization_goal'
		| 'budget_mode'
		| 'budget'
		| 'rta_id'
		| 'rta_bid_enabled'
		| 'rta_product_selection_enabled'
		| 'operation_status'
		| 'secondary_status'
		| 'postback_window_mode'
		| 'is_new_structure'
		| 'objective'
		| 'po_number';
	/**
	 * Types of fields to remove from the response. `NULL_FIELD` removes fields with `null` values.
	 */
	exclude_field_types_in_response?: '' | 'NULL_FIELD';
	/**
	 * Current page number. Default: `1`. Minimum: `1`. Use `data.page_info.total_page` from the response to know how many pages there are.
	 */
	page?: number;
	/**
	 * Number of results per page. Default: `10`. Range: `1`-`1000`.
	 */
	page_size?: number;
};

export type ListCampaignsOutput = {
	/**
	 * Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * Return message, `OK` on success.
	 */
	message?: string;
	/**
	 * Log ID of the request. Give it to TikTok support when troubleshooting.
	 */
	request_id?: string;
	/**
	 * Response data: the campaigns of this page and the pagination information.
	 */
	data?: {
		/**
		 * A list of campaigns. The returned fields are generated based on the `fields` specified in the request parameters. All fields are returned by default.
		 *
		 * Items: A campaign.
		 */
		list?: {
			/**
			 * Advertiser ID.
			 */
			advertiser_id?: string;
			/**
			 * Campaign ID.
			 */
			campaign_id?: string;
			/**
			 * Returned for Promote campaigns only. Not returned for non-Promote campaigns. The origin (source) of the campaign. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App). Only the following settings can be retrieved for a Promote campaign (`campaign_system_origin` is `PROMOTE`): `advertiser_id`, `campaign_id`, `create_time`, `campaign_name`, `operation_status`, `secondary_status`.
			 */
			campaign_system_origin?: string;
			/**
			 * Time at which the campaign was created.
			 */
			create_time?: string;
			/**
			 * Time at which the campaign was modified.
			 */
			modify_time?: string;
			/**
			 * Advertising objective. For enum values, see [Enumeration-Advertising Objectives](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			objective_type?: string;
			/**
			 * App promotion type. Enum values: `APP_INSTALL` (app install: get new users to install your app), `APP_RETARGETING` (app retargeting: re-engage existing users to take action in your app), `APP_PREREGISTRATION` (app pre-registration: get new users to pre-register before your app launches), `APP_POSTS_PROMOTION` (app posts promotion: promote TikTok posts to increase app awareness and measure conversions). **Note**: Currently, creating App posts promotion campaigns via API is not supported. You can only update or retrieve such campaigns via API.
			 */
			app_promotion_type?: string;
			/**
			 * The new objective type. Enum value: `SALES`. Use this field to create a campaign with the Sales objective, the combined objective for Website Conversions and Product Sales objectives. Learn more about the Sales objective.
			 */
			virtual_objective_type?: string;
			/**
			 * Sales destination, the destination where you want to drive your sales. Enum values: `TIKTOK_SHOP` (TikTok Shop: drive sales on your TikTok Shop), `WEBSITE` (website: drive sales on your website), `APP` (app: drive sales on your app, product catalog required), `WEB_AND_APP` (website and app: drive sales on both your website and your app).
			 */
			sales_destination?: string;
			/**
			 * Whether the campaign is a Search Ads Campaign. With Search Ads Campaigns, you can select keywords and serve ads within TikTok's search result page. Supported values: `true`, `false`.
			 */
			is_search_campaign?: boolean;
			/**
			 * Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).
			 */
			campaign_automation_type?: string;
			/**
			 * Whether the campaign is an automated campaign type. Supported values: `true` (the campaign is a legacy Smart+ Campaign), `false` (the campaign is a Manual Campaign or an Upgraded Smart+ Campaign). To determine whether a campaign is a Manual Campaign or an Upgraded Smart+ Campaign, check the returned `campaign_automation_type`: when it is `MANUAL`, the campaign is a Manual Campaign; when it is `UPGRADED_SMART_PLUS`, the campaign is an Upgraded Smart+ Campaign.
			 */
			is_smart_performance_campaign?: boolean;
			/**
			 * Campaign Type, indicates the campaign is a regular campaign or iOS 14 campaign. Enum values: `REGULAR_CAMPAIGN`, `IOS14_CAMPAIGN`.
			 */
			campaign_type?: string;
			/**
			 * The Application ID of the promoted app. You can get `app_id` by using the [/app/list/](https://business-api.tiktok.com/portal/docs?id=1740859313270786) endpoint.
			 */
			app_id?: string;
			/**
			 * Whether the campaign is an Advanced Dedicated Campaign. Advanced Dedicated Campaigns leverage advanced delivery models that benefit from real-time signals. Enum values: `true`, `false`.
			 */
			is_advanced_dedicated_campaign?: boolean;
			/**
			 * Whether to disable SKAN (SKAdNetwork) attribution, Apple's conversion attribution solution for iOS campaigns. When `true`, SKAN attribution is disabled: the campaign will not be bound by [Dedicated Campaign quota limits](https://business-api.tiktok.com/portal/docs?id=1752256248260610) and you will be able to retrieve [Self Attribution Network (SAN) metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553#item-link-SAN%20metrics) for the campaign. However, you cannot retrieve [SKAN reporting metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553#item-link-SKAN%20metrics) for the campaign.
			 */
			disable_skan_campaign?: boolean;
			/**
			 * The attribution type for the Dedicated Campaign. The type determines which attribution network the target CPA (`conversion_bid_price`) or ROAS (`roas_bid`) at the ad group level is based on. Enum values: `SAN`, `SKAN`.
			 */
			bid_align_type?: string;
			/**
			 * Indicates the status of App Profile Page. Enum values: `INVALID`, `UNSET`, `ON`, `OFF`.
			 */
			campaign_app_profile_page_state?: string;
			/**
			 * When `objective_type` is specified as `RF_REACH`, this field specifies the specific Reservation campaign type. Enum values: `STANDARD` (Reach & Frequency campaign), `PULSE` (TikTok Pulse campaign), `TOPVIEW` (TopView campaign).
			 */
			rf_campaign_type?: string;
			/**
			 * Returned only when `objective_type` for the campaign is `PRODUCT_SALES` and the product source is configured for the campaign. Product source of the campaign. Enum values: `CATALOG` (Catalog), `STORE` (TikTok Shop, or TikTok Showcase).
			 */
			campaign_product_source?: string;
			/**
			 * Whether to use your catalog to automatically advertise relevant products or services to people based on their unique interests, intent and actions.
			 */
			catalog_enabled?: boolean;
			/**
			 * Campaign name.
			 */
			campaign_name?: string;
			/**
			 * Special ad categories. Enum values: `HOUSING` (ads for real estate listings, homeowners insurance, mortgage loans or other related opportunities), `EMPLOYMENT` (ads for job offers, internship, professional certification programs or other related opportunities), `CREDIT` (ads for credit card offers, auto loans, long-term financing or other related opportunities). **Note**: Using special ad categories in Shopping Ads with campaign product source as Catalog and in Shopping Ads with campaign product source as non-Catalog are currently separate allowlist-only features. If you would like to access them, please contact your TikTok representative.
			 *
			 * Items: An item of special industries.
			 */
			special_industries?: string[];
			/**
			 * Returned only for campaigns with Campaign Budget Optimization (CBO) enabled. Whether CBO is enabled. Enum values: `true` (enabled). For details about CBO, see [Campaign Budget Optimization](https://business-api.tiktok.com/portal/docs?id=1739381757818881). **Note**: For Smart+ Campaigns or Smart Performance Web Campaigns, the value of this field will be `true` because CBO is enabled by default for these campaigns.
			 */
			budget_optimize_on?: boolean;
			/**
			 * Bidding strategy on the campaign level.
			 */
			bid_type?: string;
			/**
			 * Bidding strategy for in-app events. For enum values and their descriptions, see [Enumeration - Deep-level Bidding Strategy](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			deep_bid_type?: string;
			/**
			 * ROAS goal for Value Optimization.
			 */
			roas_bid?: number;
			/**
			 * Optimization goal.
			 */
			optimization_goal?: string;
			/**
			 * Budget mode. Enum values: `BUDGET_MODE_INFINITE` (unlimited budget), `BUDGET_MODE_TOTAL` (lifetime budget), `BUDGET_MODE_DAY` (daily budget), `BUDGET_MODE_DYNAMIC_DAILY_BUDGET` (dynamic daily budget: the average daily budget over a week; daily costs will not exceed 125% of the average daily budget, and weekly costs will not exceed the average daily budget * 7).
			 */
			budget_mode?: string;
			/**
			 * Campaign budget.
			 */
			budget?: number;
			/**
			 * Realtime API (RTA) ID, the RTA strategy identifier.
			 */
			rta_id?: string;
			/**
			 * Whether to use RTA bid. Supported values: `true` (enabled), `false` (not enabled).
			 */
			rta_bid_enabled?: boolean;
			/**
			 * Whether to use RTA to automatically select products. Enum values: `true` (enabled), `false` (not enabled).
			 */
			rta_product_selection_enabled?: boolean;
			/**
			 * Operation status. Enum values: `ENABLE` (the campaign is enabled, in 'ON' status), `DISABLE` (the campaign is disabled, in 'OFF' status).
			 */
			operation_status?: string;
			/**
			 * Campaign status (Secondary status). For enum values, see [Enumeration- Campaign Status - Secondary Status](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: This field is not returned in the sandbox environment because the campaign is not actually delivered.
			 */
			secondary_status?: string;
			/**
			 * The mode that determines which SKAN 4.0 postback you want to secure. Enum values: `POSTBACK_WINDOW_MODE1` (secures the first postback, which corresponds to the 0-2 day attribution window; the data can take up to 4 days to return, and the campaign will wait for 4 days to release the campaign quota), `POSTBACK_WINDOW_MODE2` (secures the first two postbacks, which correspond to the 3-7 day attribution window; the data can take up to 13 days to return, and the campaign will wait for 13 days to release the campaign quota), `POSTBACK_WINDOW_MODE3` (secures all three postbacks, which correspond to the 8-35 day attribution window).
			 */
			postback_window_mode?: string;
			/**
			 * Whether the campaign is a new structure (for the same campaign, the structure of campaign, ad groups and ads are the same).
			 */
			is_new_structure?: boolean;
			/**
			 * Campaign type (application or landing page). Enum values: `APP` (application), `LANDING_PAGE` (Landing page).
			 */
			objective?: string;
			/**
			 * PO (purchase order) number. PO numbers are useful for invoice tracking and reconciliation. [Learn more about PO numbers on monthly invoices](https://ads.tiktok.com/help/article/update-po-number-on-monthly-invoices).
			 */
			po_number?: string;
		}[];
		/**
		 * Pagination information.
		 */
		page_info?: {
			/**
			 * Current page number.
			 */
			page?: number;
			/**
			 * Paging size.
			 */
			page_size?: number;
			/**
			 * Total number of results.
			 */
			total_number?: number;
			/**
			 * Total pages of results.
			 */
			total_page?: number;
		};
	};
};

/**
 * List campaigns
 * Returns the campaigns of a TikTok ad account, with optional filters and paging.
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
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'listCampaigns',
		},
		payload,
	);
	return response;
}
