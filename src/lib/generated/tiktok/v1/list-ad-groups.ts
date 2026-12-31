// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListAdGroupsInput = {
	/**
	 * Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.
	 */
	advertiser_id: string;
	/**
	 * Filters on the ad groups. When not set, all ad groups that are not deleted are returned.
	 */
	filtering?: {
		/**
		 * List of campaign IDs. Max size: 100.
		 *
		 * @maxItems 100
		 *
		 * Items: A campaign ID.
		 */
		campaign_ids?: string[];
		/**
		 * List of ad group IDs. Max size: 100.
		 *
		 * @maxItems 100
		 *
		 * Items: An ad group ID.
		 */
		adgroup_ids?: string[];
		/**
		 * Ad group name.
		 */
		adgroup_name?: string;
		/**
		 * Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).
		 */
		campaign_automation_type?: '' | 'MANUAL' | 'SMART_PLUS' | 'UPGRADED_SMART_PLUS';
		/**
		 * The origins (sources) of the campaigns that the ad groups belong to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App), `TT_ADS_PLATFORM` (a non-Promote campaign created through the API or in TikTok Ads Manager). Default value: `["TT_ADS_PLATFORM"]`. Only the following settings can be retrieved for a Promote ad group: `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `create_time`, `budget`, `schedule_type`, `schedule_start_time`, `schedule_end_time`, `operation_status`, `secondary_status`. To learn more about the availability of and the supported filters for Promote ad groups, see [Promote campaigns](https://business-api.tiktok.com/portal/docs?id=1785880454546433).
		 */
		campaign_system_origins?: '' | 'PROMOTE' | 'TT_ADS_PLATFORM';
		/**
		 * Filter by primary status. Default: `STATUS_NOT_DELETE` (all statuses except deleted). Use `STATUS_ALL` to include deleted ad groups. See [Enumeration - Primary status](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
		 */
		primary_status?:
			| ''
			| 'STATUS_DELETE'
			| 'STATUS_DELIVERY_OK'
			| 'STATUS_DISABLE'
			| 'STATUS_NOT_DELIVERY'
			| 'STATUS_TIME_DONE'
			| 'STATUS_RF_CLOSED'
			| 'STATUS_FROZEN'
			| 'STATUS_ALL'
			| 'STATUS_NOT_DELETE';
		/**
		 * Filter by ad group secondary status. See [Supported secondary statuses for a primary status](https://business-api.tiktok.com/portal/docs?id=1757239620352002) for the values that are valid with the `primary_status` you set. `ADGROUP_STATUS_REVIEW_PARTIALLY_APPROVED`, `ADGROUP_STATUS_TRANSCODING_FAIL`, `ADGROUP_STATUS_ASSET_AUTHORIZATION_LOST`, `ADGROUP_STATUS_ADGROUP_QUOTA_LIMIT` and `ADGROUP_STATUS_ADGROUP_PRE_ONLINE` can appear in the response but are not supported as filters by TikTok, so they are not offered.
		 */
		secondary_status?:
			| ''
			| 'ADGROUP_STATUS_ALL'
			| 'ADGROUP_STATUS_NOT_DELETE'
			| 'ADGROUP_STATUS_DELETE'
			| 'ADGROUP_STATUS_CAMPAIGN_DELETE'
			| 'ADGROUP_STATUS_ADVERTISER_AUDIT_DENY'
			| 'ADGROUP_STATUS_ADVERTISER_AUDIT'
			| 'ADVERTISER_CONTRACT_PENDING'
			| 'ADVERTISER_ACCOUNT_PUNISH'
			| 'ADGROUP_STATUS_CAMPAIGN_EXCEED'
			| 'ADGROUP_STATUS_BUDGET_EXCEED'
			| 'ADGROUP_STATUS_BALANCE_EXCEED'
			| 'ADGROUP_STATUS_AUDIT_DENY'
			| 'ADGROUP_STATUS_REAUDIT'
			| 'ADGROUP_STATUS_AUDIT'
			| 'ADGROUP_STATUS_CREATE'
			| 'ADGROUP_STATUS_FROZEN'
			| 'ADGROUP_STATUS_NOT_START'
			| 'ADGROUP_STATUS_LIVE_NOT_START'
			| 'ADGROUP_STATUS_CAMPAIGN_DISABLE'
			| 'ADGROUP_STATUS_DISABLE'
			| 'ADGROUP_STATUS_SHADOW_ADGROUP_REAUDIT'
			| 'ADGROUP_STATUS_PIXEL_UNBIND'
			| 'ADGROUP_STATUS_PARTIAL_AUDIT_NO_DELIVERY'
			| 'ADGROUP_STATUS_PARTIAL_AUDIT_DELIVERY_OK'
			| 'ADGROUP_STATUS_INDUSTRY_QUALIFICATION_MISSING'
			| 'ADGROUP_STATUS_INDUSTRY_QUALIFICATION_EXPIRED'
			| 'ADGROUP_STATUS_INDUSTRY_QUALIFICATION_DENY'
			| 'ADGROUP_STATUS_IDENTITY_USED_BY_GMV_MAX_AD'
			| 'ADGROUP_STATUS_SEARCH_KEYWORDS_IN_REVIEW'
			| 'ADGROUP_STATUS_SEARCH_KEYWORDS_NOT_AVAILABLE'
			| 'ADGROUP_STATUS_SEARCH_KEYWORDS_PARTIAL_APPROVED'
			| 'ADGROUP_STATUS_DELIVERY_OK'
			| 'ADGROUP_STATUS_TIME_DONE'
			| 'ADGROUP_STATUS_RF_DEDUCTION_FAILED'
			| 'ADGROUP_STATUS_RF_NO_VALID_CREATIVE'
			| 'ADGROUP_STATUS_RF_CLOSED_OTHERS'
			| 'ADGROUP_STATUS_RF_SHORT_BALANCE'
			| 'ADGROUP_STATUS_RF_BOOKING'
			| 'ADGROUP_STATUS_RF_NO_DELIVERY_CREATIVE'
			| 'ADGROUP_STATUS_RF_SCHEDULE'
			| 'ADGROUP_STATUS_RF_TERMINATE'
			| 'ADGROUP_STATUS_RF_AD_AUDIT_DENY'
			| 'ADVERTISER_ACCOUNT_INVALID'
			| 'ADGROUP_STATUS_RF_ADGROUP_INVALID'
			| 'ADGROUP_STATUS_RF_WITHDRAW_ORDER'
			| 'ADGROUP_STATUS_RF_TIME_DONE'
			| 'ADGROUP_STATUS_PROMOTE_AD_NOT_APPROVED'
			| 'ADGROUP_STATUS_PROMOTE_WITHDRAW_ORDER';
		/**
		 * Filter by advertising objective. See [Enumeration - Advertising objective](https://business-api.tiktok.com/portal/docs?id=1737174886619138). `RF_REACH` is an allowlisted objective (Reservation Reach & Frequency or TikTok Pulse); it is available only to allowlisted advertisers.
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
			| 'RF_REACH'
			| 'TOPVIEW_REACH';
		/**
		 * Filter by buying types. Enum values: `AUCTION` (Auction ads), `RESERVATION_RF` (Reservation Reach & Frequency ads and TikTok Pulse ads), `RESERVATION_TOP_VIEW` (Reservation TopView ads). Default value: `["AUCTION", "RESERVATION_RF"]`. To learn more about the availability of TopView ads in the API, see [TopView](https://business-api.tiktok.com/portal/docs?id=1804258360285186). **Note**: The enum value `RESERVATION_TOP_VIEW` cannot be combined with other values. To filter TopView ads, set this field to `["RESERVATION_TOP_VIEW"]`.
		 */
		buying_types?: '' | 'AUCTION' | 'RESERVATION_RF' | 'RESERVATION_TOP_VIEW';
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
		 * The promotion type (optimization location) that you want to filter by. Enum values: `APP` (App), `WEBSITE` (Landing page), `INSTANT_FORM` (Instant Form), `LEAD_GEN_CLICK_TO_TT_DIRECT_MESSAGE` (TikTok direct message), `LEAD_GEN_CLICK_TO_SOCIAL_MEDIA_APP_MESSAGE` (Social media app), `LEAD_GEN_CLICK_TO_CALL` (Phone call). **Note**: This filter field is different from the `promotion_type` used for ad group creation, which is also returned in the response of this endpoint. `promotion_type` as filter is also supported in synchronous basic reports and synchronous DSA reports. See [Appendix-Mapping between different promotion types](https://business-api.tiktok.com/portal/docs?id=1758485431181314) to learn about how you can set this field to filter out certain promotion types that are used for ad group creation.
		 */
		promotion_type?:
			| ''
			| 'APP'
			| 'WEBSITE'
			| 'INSTANT_FORM'
			| 'LEAD_GEN_CLICK_TO_TT_DIRECT_MESSAGE'
			| 'LEAD_GEN_CLICK_TO_SOCIAL_MEDIA_APP_MESSAGE'
			| 'LEAD_GEN_CLICK_TO_CALL';
		/**
		 * Filter by bidding strategy.
		 */
		bid_strategy?:
			| ''
			| 'BID_STRATEGY_COST_CAP'
			| 'BID_STRATEGY_BID_CAP'
			| 'BID_STRATEGY_MAX_CONVERSION'
			| 'BID_STRATEGY_LOWEST_COST';
		/**
		 * Filter by the strategy used to deliver the creatives.
		 */
		creative_material_mode?: '' | 'CUSTOM' | 'SMART_CREATIVE';
		/**
		 * Filter by billing events (the events you pay for). See [Enumeration - Billing event](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
		 */
		billing_events?: '' | 'CPC' | 'CPM' | 'CPV' | 'GD' | 'OCPM';
		/**
		 * Filter by whether split test has been enabled for the ad group or not. `true`: Only get ad groups with enabled split test, `false`: Only get disabled ad groups. **Note**: If you do not specify this field, you will get all ad groups.
		 */
		split_test_enabled?: boolean;
		/**
		 * Returns ad groups created later than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.
		 */
		creation_filter_start_time?: string;
		/**
		 * Returns ad groups created earlier than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.
		 */
		creation_filter_end_time?: string;
	};
	/**
	 * Fields of each ad group to return. When not specified, all fields are returned.
	 */
	fields?:
		| ''
		| 'advertiser_id'
		| 'campaign_id'
		| 'campaign_name'
		| 'campaign_system_origin'
		| 'campaign_automation_type'
		| 'is_smart_performance_campaign'
		| 'adgroup_id'
		| 'adgroup_name'
		| 'create_time'
		| 'modify_time'
		| 'shopping_ads_type'
		| 'identity_id'
		| 'identity_type'
		| 'identity_authorized_bc_id'
		| 'product_source'
		| 'catalog_id'
		| 'catalog_authorized_bc_id'
		| 'store_id'
		| 'store_authorized_bc_id'
		| 'promotion_type'
		| 'promotion_target_type'
		| 'messaging_app_type'
		| 'messaging_app_account_id'
		| 'phone_region_code'
		| 'phone_region_calling_code'
		| 'phone_number'
		| 'promotion_website_type'
		| 'app_id'
		| 'app_type'
		| 'app_download_url'
		| 'pixel_id'
		| 'optimization_event'
		| 'custom_conversion_id'
		| 'app_config'
		| 'deep_funnel_optimization_status'
		| 'deep_funnel_event_source'
		| 'deep_funnel_event_source_id'
		| 'deep_funnel_optimization_event'
		| 'placement_type'
		| 'placements'
		| 'tiktok_subplacements'
		| 'search_result_enabled'
		| 'automated_keywords_enabled'
		| 'search_keywords'
		| 'comment_disabled'
		| 'video_download_disabled'
		| 'share_disabled'
		| 'blocked_pangle_app_ids'
		| 'audience_type'
		| 'audience_rule'
		| 'auto_targeting_enabled'
		| 'shopping_ads_retargeting_type'
		| 'shopping_ads_retargeting_actions_days'
		| 'included_custom_actions'
		| 'excluded_custom_actions'
		| 'shopping_ads_retargeting_custom_audience_relation'
		| 'location_ids'
		| 'zipcode_ids'
		| 'languages'
		| 'gender'
		| 'age_groups'
		| 'spending_power'
		| 'household_income'
		| 'audience_ids'
		| 'smart_audience_enabled'
		| 'excluded_audience_ids'
		| 'interest_category_ids'
		| 'interest_keyword_ids'
		| 'purchase_intention_keyword_ids'
		| 'actions'
		| 'smart_interest_behavior_enabled'
		| 'included_pangle_audience_package_ids'
		| 'excluded_pangle_audience_package_ids'
		| 'operating_systems'
		| 'min_android_version'
		| 'ios14_targeting'
		| 'min_ios_version'
		| 'ios14_quota_type'
		| 'device_model_ids'
		| 'network_types'
		| 'carrier_ids'
		| 'isp_ids'
		| 'device_price_ranges'
		| 'targeting_expansion'
		| 'saved_audience_id'
		| 'contextual_tag_ids'
		| 'brand_safety_type'
		| 'brand_safety_partner'
		| 'inventory_filter_enabled'
		| 'category_exclusion_ids'
		| 'vertical_sensitivity_id'
		| 'budget_mode'
		| 'budget'
		| 'scheduled_budget'
		| 'schedule_type'
		| 'schedule_start_time'
		| 'schedule_end_time'
		| 'predict_impression'
		| 'topview_reach_range'
		| 'pre_discount_cpm'
		| 'cpm'
		| 'discount_type'
		| 'discount_amount'
		| 'discount_percentage'
		| 'pre_discount_budget'
		| 'schedule_infos'
		| 'delivery_mode'
		| 'dayparting'
		| 'optimization_goal'
		| 'secondary_optimization_event'
		| 'message_event_set_id'
		| 'frequency'
		| 'frequency_schedule'
		| 'bid_type'
		| 'bid_price'
		| 'conversion_bid_price'
		| 'deep_bid_type'
		| 'roas_bid'
		| 'vbo_window'
		| 'bid_display_mode'
		| 'deep_cpa_bid'
		| 'cpv_video_duration'
		| 'next_day_retention'
		| 'click_attribution_window'
		| 'engaged_view_attribution_window'
		| 'view_attribution_window'
		| 'attribution_event_count'
		| 'billing_event'
		| 'pacing'
		| 'operation_status'
		| 'secondary_status'
		| 'statistic_type'
		| 'is_hfss'
		| 'is_lhf_compliance'
		| 'creative_material_mode'
		| 'adgroup_app_profile_page_state'
		| 'feed_type'
		| 'rf_purchased_type'
		| 'purchased_impression'
		| 'purchased_reach'
		| 'rf_estimated_cpr'
		| 'rf_estimated_frequency'
		| 'split_test_group_id'
		| 'split_test_status'
		| 'is_new_structure'
		| 'skip_learning_phase'
		| 'conversion_window';
	/**
	 * Types of fields to remove from the response. `NULL_FIELD` removes fields with `null` values.
	 */
	exclude_field_types_in_response?: '' | 'NULL_FIELD';
	/**
	 * Current page number. Default: `1`. Minimum: `1`. Use `data.page_info.total_page` from the response to know how many pages there are.
	 */
	page?: number;
	/**
	 * Number of results per page. Default: `10`. Range: `1`-`1000`. When `filtering.buying_types` is `RESERVATION_TOP_VIEW`, the maximum is `100`.
	 */
	page_size?: number;
};

export type ListAdGroupsOutput = {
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
	 * Response data: the ad groups of this page and the pagination information.
	 */
	data?: {
		/**
		 * Data list. The returned fields are generated based on the `fields` field in the request parameters. If not specified in the request, all fields are returned by default.
		 *
		 * Items: An ad group.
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
			 * The name of the campaign that the ad group belongs to.
			 */
			campaign_name?: string;
			/**
			 * Returned for Promote ad groups only. Not returned for non-Promote ad groups. The origin (source) of the campaign that the ad group belongs to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App). Only the following settings can be retrieved for a Promote ad group (`campaign_system_origin` is `PROMOTE` at the campaign level): `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `create_time`, `budget`, `schedule_type`, `schedule_start_time`, `schedule_end_time`, `operation_status`, `secondary_status`.
			 */
			campaign_system_origin?: string;
			/**
			 * Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).
			 */
			campaign_automation_type?: string;
			/**
			 * Whether the campaign is an automated campaign type. Supported values: `true` (the campaign is a legacy Smart+ Campaign), `false` (the campaign is a Manual Campaign or an Upgraded Smart+ Campaign). To determine whether a campaign is a Manual Campaign or an Upgraded Smart+ Campaign, check the returned `campaign_automation_type`: when it is `MANUAL`, the campaign is a Manual Campaign; when it is `UPGRADED_SMART_PLUS`, the campaign is an Upgraded Smart+ Campaign.
			 */
			is_smart_performance_campaign?: boolean;
			/**
			 * Ad group ID.
			 */
			adgroup_id?: string;
			/**
			 * Ad group name.
			 */
			adgroup_name?: string;
			/**
			 * The time at which the ad group was created, in the format of `"YYYY-MM-DD HH:MM:SS"`. Example: `"2023-01-01 00:00:01"`.
			 */
			create_time?: string;
			/**
			 * The time at which the ad group was modified, in the format of `"YYYY-MM-DD HH:MM:SS"`. Example: `"2023-01-01 00:00:01"`.
			 */
			modify_time?: string;
			/**
			 * Returned when `objective_type` at the campaign level is `PRODUCT_SALES`. Shopping ads type. Enum values: `VIDEO` (Video Shopping Ads), `LIVE` (Live Shopping Ads), `PRODUCT_SHOPPING_ADS` (Product Shopping Ads), `CATALOG_LISTING_ADS` (Catalog Listing Ads), `UNSET` (unset).
			 */
			shopping_ads_type?: string;
			/**
			 * Returned when `shopping_ads_type` is `VIDEO` and `product_source` is `SHOWCASE` or `shopping_ads_type` is `LIVE`. Identity ID.
			 */
			identity_id?: string;
			/**
			 * Returned when `shopping_ads_type` is `VIDEO` and `product_source` is `SHOWCASE` or `shopping_ads_type` is `LIVE`. Identity type. Enum values: `AUTH_CODE` (Authorized Post User), `TT_USER` (TikTok Business Account User), `BC_AUTH_TT` (the TikTok account that a Business Center is authorized to access). Returned when `objective_type` is `PRODUCT_SALES`. See [Identities](https://business-api.tiktok.com/portal/docs?id=1738958351620097) for details.
			 */
			identity_type?: string;
			/**
			 * Returned when `identity_type` is `BC_AUTH_TT`. ID of the Business Center that a TikTok Account User in Business Center identity is associated with.
			 */
			identity_authorized_bc_id?: string;
			/**
			 * Returned for Video Shopping Ads and Product Shopping Ads. Product source where you want to get products for promotion. Enum values: `UNSET`, `CATALOG` (Catalog), `STORE` (TikTok Shop), `SHOWCASE` (TikTok Showcase).
			 */
			product_source?: string;
			/**
			 * Returned in any of the following scenarios: `product_source` is `CATALOG` or `STORE`; `shopping_ads_type` is `LIVE` and this field is specified in the request. Catalog ID. **Note**: Starting June 30th, 2024, `catalog_id` will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` because the specified `catalog_id` will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them. If you update the existing ad groups, the existing `catalog_id`, if present for the ad groups, will no longer be returned.
			 */
			catalog_id?: string;
			/**
			 * Returned in any of the following scenarios: `shopping_ads_type` is `VIDEO` and `product_source` is `CATALOG` or `STORE`; `shopping_ads_type` is `LIVE` and this field is specified in the request. For catalogs in Business Center, this field returns the ID of the Business Center that a catalog belongs to. **Note**: Starting June 30th, 2024, `catalog_authorized_bc_id` will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` because the specified `catalog_authorized_bc_id` will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them.
			 */
			catalog_authorized_bc_id?: string;
			/**
			 * Returned in any of the following scenarios: `shopping_ads_type` is `VIDEO` and `product_source` is `STORE`; `shopping_ads_type` is `PRODUCT_SHOPPING_ADS` and `product_source` is `STORE`; `shopping_ads_type` is `LIVE` and this field is specified in the request. ID of the TikTok Shop.
			 */
			store_id?: string;
			/**
			 * Returned when `store_id` is passed. ID of the Business Center that is authorized to access the store (`store_id`).
			 */
			store_authorized_bc_id?: string;
			/**
			 * Promotion type (Optimization location). You can decide where you'd like to promote your products using this field. For value definitions, see [Enumeration - Promotion Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			promotion_type?: string;
			/**
			 * The promotion type for Lead Generation objective. Enum values: `INSTANT_PAGE` (Instant Form: a fast-loading in-app TikTok Instant Form to collect more leads), `EXTERNAL_WEBSITE` (Website Form: a landing page that has the Website Form, or the TikTok Instant Page that redirects to the website with the Website Form, to collect more leads), `UNSET` (unset).
			 */
			promotion_target_type?: string;
			/**
			 * The type of instant messaging app or customized URL to use in the Instant Messaging Ad Group. Enum values: `MESSENGER` (Messenger), `WHATSAPP` (WhatsApp), `ZALO` (Zalo), `LINE` (Line), `IM_URL` (Instant Messaging URL).
			 */
			messaging_app_type?: string;
			/**
			 * The ID of the instant messaging app account. When `messaging_app_type` is `MESSENGER`, this field represents the Facebook Page ID. When `messaging_app_type` is `LINE`, this field represents the LINE Business ID. When `messaging_app_type` is `WHATSAPP`, this field represents the WhatsApp phone number automatically populated based on the specified `phone_region_code`, `phone_region_calling_code`, and `phone_number`.
			 */
			messaging_app_account_id?: string;
			/**
			 * The region code for the WhatsApp or Zalo phone number. Example: `US`.
			 */
			phone_region_code?: string;
			/**
			 * The region calling code for the WhatsApp or Zalo phone number. Example: `+1`.
			 */
			phone_region_calling_code?: string;
			/**
			 * The WhatsApp or Zalo phone number.
			 */
			phone_number?: string;
			/**
			 * TikTok Instant Page type in the ad group. Enum values: `UNSET` (TikTok Instant Page is not used), `TIKTOK_NATIVE_PAGE` (TikTok Instant Page is used).
			 */
			promotion_website_type?: string;
			/**
			 * The App ID of the app to promote.You can get `app_id` by using the [/app/list/](https://business-api.tiktok.com/portal/docs?id=1740859313270786) endpoint.
			 */
			app_id?: string;
			/**
			 * The type of the promoted app. Enum values: `APP_ANDROID` (Android), `APP_IOS` (iOS).
			 */
			app_type?: string;
			/**
			 * App download link.
			 */
			app_download_url?: string;
			/**
			 * Pixel ID. Only applicable for landing pages.
			 */
			pixel_id?: string;
			/**
			 * Conversion event for the ad group. See [Conversion events](https://business-api.tiktok.com/portal/docs?id=1739361474981889) for more.
			 */
			optimization_event?: string;
			/**
			 * The ID of the Custom Conversion used in the ad group.
			 */
			custom_conversion_id?: string;
			/**
			 * Returned when `sales_destination` is `WEB_AND_APP` at the campaign level. Details of the app or apps to promote.
			 *
			 * Items: An item of app config.
			 */
			app_config?: {
				/**
				 * The App ID of the app to promote.
				 */
				app_id?: string;
			}[];
			/**
			 * The status of deep funnel optimization. With deep funnel optimization, you can select a secondary event alongside the primary optimization event, which can help improve campaign effectiveness. Enum values: `ON` (enabled), `OFF` (disabled).
			 */
			deep_funnel_optimization_status?: string;
			/**
			 * Returned when `deep_funnel_optimization_status` is `ON`. The event source type. Enum values: `PIXEL` (Pixel), `OFFLINE` (Offline Event Set), `CRM` (CRM Event Set).
			 */
			deep_funnel_event_source?: string;
			/**
			 * Returned when `deep_funnel_optimization_status` is `ON`. Event Source ID. When `deep_funnel_event_source` is `PIXEL`, this field represents a Pixel ID. When `deep_funnel_event_source` is `OFFLINE`, this field represents an Offline Event Set ID. When `deep_funnel_event_source` is `CRM`, this field represents a CRM Event Set ID.
			 */
			deep_funnel_event_source_id?: string;
			/**
			 * Returned when `deep_funnel_optimization_status` is `ON`. Deep funnel optimization event. Example: `SHOPPING`.
			 */
			deep_funnel_optimization_event?: string;
			/**
			 * The placement strategy that decides where your ads will be shown. Enum values: `PLACEMENT_TYPE_AUTOMATIC` (Automatic placement), `PLACEMENT_TYPE_NORMAL` (Select placement).
			 */
			placement_type?: string;
			/**
			 * The apps where you want to deliver your ads. For enum values, see [Enumeration - Placement](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: If `placement_type` of the ad group is `PLACEMENT_TYPE_AUTOMATIC` (Automatic placement), the placements supported for your advertising objective will be returned for this field. For instance, if the actual supported placement is TikTok only, the returned value for this field will be `PLACEMENT_TIKTOK`.
			 *
			 * Items: An item of placements.
			 */
			placements?: string[];
			/**
			 * The subplacements within TikTok for your ads, allowing you to choose where your ads will appear. Enum values: `IN_FEED` (In-feed: ads will be placed in the For You feed and might also be placed in Profile Page and Following feeds), `SEARCH_FEED` (Search feed), `TIKTOK_LITE` (TikTok Lite, a streamlined version of TikTok that features a smaller app size and faster video loading speed; currently available for Japan or South Korea as targeting locations), `LEMON8` (Lemon8, a community app for lifestyle content, focusing on real-life experiences, tips, guides, and product reviews).
			 *
			 * Items: An item of tikTok subplacements.
			 */
			tiktok_subplacements?: string[];
			/**
			 * Whether to include your ads in Search Ads, namely to show your ads to users when they search for your business on TikTok.
			 */
			search_result_enabled?: boolean;
			/**
			 * Whether to enable automated keywords and let the system automatically generate keywords after you add ads. This expands high-quality traffic to improve performance. View high-performing automated keywords in reporting. Supported values: `true`, `false`.
			 */
			automated_keywords_enabled?: boolean;
			/**
			 * Returned only for Search Ads Campaigns. A list of search keywords, that is, words or phrases that are used to match your ads with the terms people are searching for.
			 *
			 * Items: An item of search keywords.
			 */
			search_keywords?: {
				/**
				 * The search keyword.
				 */
				keyword?: string;
				/**
				 * The match type for the search keyword. Enum values: `PRECISE_WORD` (exact match: your ads will only show for user search queries that exactly match these keywords), `PHRASE_WORD` (phrase match: your ads will only show for these specific keywords if users search these keywords in the same order), `BROAD_WORD` (broad match: your ads will show for user search queries for any of the words you have included, even if the words are in a different order).
				 */
				match_type?: string;
				/**
				 * The bid type for the keyword and match type combination. Enum values: `FOLLOW_ADGROUP` (the ad group level bid, `bid_price`, is used as the `keyword_bid`), `CUSTOM` (the bid is customized via `keyword_bid`).
				 */
				keyword_bid_type?: string;
				/**
				 * The bid price for the keyword and match type combination.
				 */
				keyword_bid?: number;
				/**
				 * The review status of the search keyword. Enum values: `AUDITING` (the keyword is under review), `PASS` (the keyword has passed review and can be delivered), `REJECTED` (the keyword failed to pass the review and cannot be delivered).
				 */
				audit_status?: string;
				/**
				 * Returned only when `audit_status` is `REJECTED`. Details about the rejection.
				 *
				 * Items: An item of reject info.
				 */
				reject_info?: {
					/**
					 * The targeted region that failed the review. For enum values, see [Appendix - Location codes](https://business-api.tiktok.com/portal/docs?id=1737585867307010).
					 */
					forbidden_location?: string;
					/**
					 * List of rejection reasons.
					 *
					 * Items: An item of reject reasons.
					 */
					reject_reasons?: {
						/**
						 * The rejection reason.
						 */
						reason?: string;
					}[];
				}[];
			}[];
			/**
			 * Whether to disable comments on ads in the ad group. Supported values: `true`, `false`.
			 */
			comment_disabled?: boolean;
			/**
			 * Whether to disable downloading videos from ads in the ad group. Supported values: `true`, `false`.
			 */
			video_download_disabled?: boolean;
			/**
			 * Whether to disable sharing of ads in the ad group to third-party platforms. Supported values: `true`, `false`.
			 */
			share_disabled?: boolean;
			/**
			 * Pangle app block list ID.
			 *
			 * Items: An item of blocked Pangle app IDs.
			 */
			blocked_pangle_app_ids?: string[];
			/**
			 * App retargeting audience type. For enum values, see [Enumeration - App Retargeting Audience Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			audience_type?: string;
			/**
			 * Rules that specify your audience.
			 */
			audience_rule?: Record<string, JSONValue>;
			/**
			 * To be deprecated. Whether to enable automated targeting. **Note**: Starting June, 2024, you can no longer enable Automatic targeting or Targeting expansion for your ad groups. To ensure a smooth API integration, we recommend you migrate to [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).
			 */
			auto_targeting_enabled?: boolean;
			/**
			 * Returned when `shopping_ads_type` is `VIDEO` and `product_source` is `CATALOG`. The retargeting type of shopping ads. Enum values: `LAB1` (retargeting audiences who viewed products or added products to cart but didn't purchase products), `LAB2` (retargeting audiences who added products to cart but didn't purchase products), `LAB3` (retargeting audiences using custom combination), `OFF` (no retargeting), `RTA_RETARGETING` (retargeting for Realtime API, RTA).
			 */
			shopping_ads_retargeting_type?: string;
			/**
			 * The valid time range for the specified audience action. Audiences who have completed the specified action within the time range will be retargeted by the shopping ads. Value range: 1, 2, 3, 7, 14, 30, 60, 90, 180.
			 */
			shopping_ads_retargeting_actions_days?: number;
			/**
			 * The custom action that you want to use as "Include" conditions for filtering the shopping ads audiences to be retargeted.
			 *
			 * Items: An item of included custom actions.
			 */
			included_custom_actions?: {
				/**
				 * The custom action used to filter the audiences to be retargeted. Enum values: `VIEW_PRODUCT` (the audience viewed the product), `ADD_TO_CART` (the audience added the product to the cart), `PURCHASE` (the audience purchased the product).
				 */
				code?: string;
				/**
				 * The time range used to filter the audiences that completed the specified action. Value range: [1,180].
				 */
				days?: number;
			}[];
			/**
			 * The custom action that you want to use as "Exclude" conditions for filtering the shopping ads audiences to be retargeted.
			 *
			 * Items: An item of excluded custom actions.
			 */
			excluded_custom_actions?: {
				/**
				 * The custom action used to filter the audiences to be retargeted. Enum values: `VIEW_PRODUCT` (the audience viewed the product), `ADD_TO_CART` (the audience added the product to the cart), `PURCHASE` (the audience purchased the product).
				 */
				code?: string;
				/**
				 * The time range used to filter the audiences that didn't complete the specified action. Value range: [1,180].
				 */
				days?: number;
			}[];
			/**
			 * The logical relation between the Video Shopping Ads (VSA) retargeting audience specified by `shopping_ads_retargeting_type` and the custom audience specified by `audience_ids`. Enum values: `OR` (the VSA retargeting audience and the custom audience are combined: the targeted audience consists of individuals who belong to either the VSA retargeting audience or the custom audience), `AND` (the VSA retargeting audience and the custom audience are intersected: the targeted audience consists of individuals who belong to both the VSA retargeting audience and the custom audience).
			 */
			shopping_ads_retargeting_custom_audience_relation?: string;
			/**
			 * IDs of the targeted locations.
			 *
			 * Items: An item of location IDs.
			 */
			location_ids?: string[];
			/**
			 * Zip code IDs or postal code IDs of the targeted locations. **Note**: Zip code targeting is currently only supported for the US and postal code targeting is currently only supported for Canada, Brazil, Indonesia, Thailand, and Vietnam. To get information about zip code IDs or postal code IDs, you can only use [/tool/targeting/info/](https://business-api.tiktok.com/portal/docs?id=1761237001980929).
			 *
			 * Items: An item of zipcode IDs.
			 */
			zipcode_ids?: string[];
			/**
			 * Codes of the languages that you want to target. For the list of languages codes supported, see [Enumeration - Language Code](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 *
			 * Items: An item of languages.
			 */
			languages?: string[];
			/**
			 * Gender that you want to target. Enum values: `GENDER_FEMALE`,`GENDER_MALE`,`GENDER_UNLIMITED`
			 */
			gender?: string;
			/**
			 * Age groups you want to target. For enum values, see [Enumeration - Age Group](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 *
			 * Items: An item of age groups.
			 */
			age_groups?: string[];
			/**
			 * Spending power that you want to target. Enum values: `ALL`, `HIGH`. If it is set to `HIGH`, you can target high spending users who typically spend more on purchases on TikTok ads than average users.
			 */
			spending_power?: string;
			/**
			 * Household income that you want to target. Enum values: `TOP5` (Top 5% of ZIP codes), `TOP10` (Top 10% of ZIP codes), `TOP10_25` (Top 10% -25% of ZIP codes), `TOP25_50` (Top 25% - 50% of ZIP codes).
			 *
			 * Items: An item of household income.
			 */
			household_income?: string[];
			/**
			 * A list of audience IDs.
			 *
			 * Items: An item of audience IDs.
			 */
			audience_ids?: string[];
			/**
			 * Whether Smart audience is turned on. Enum values: `true`, `false`. To learn more about Smart audience and how to turn on Smart audience, see [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).
			 */
			smart_audience_enabled?: boolean;
			/**
			 * A list of excluded audience ID.
			 *
			 * Items: An item of excluded audience IDs.
			 */
			excluded_audience_ids?: string[];
			/**
			 * IDs of general interest keywords that you want to use to target audiences.
			 *
			 * Items: An item of interest category IDs.
			 */
			interest_category_ids?: string[];
			/**
			 * IDs of additional interest keywords that you want to use to target audiences.
			 *
			 * Items: An item of interest keyword IDs.
			 */
			interest_keyword_ids?: string[];
			/**
			 * IDs of purchase intention categories that you want to use to target audiences with an interest in purchases related to a content category.
			 *
			 * Items: An item of purchase intention keyword IDs.
			 */
			purchase_intention_keyword_ids?: string[];
			/**
			 * A list of targeting behavioral category objects.
			 *
			 * Items: An item of actions.
			 */
			actions?: {
				/**
				 * The type of user behavior that you want to target. Enum values: `VIDEO_RELATED` (video interactions), `CREATOR_RELATED` (creator interactions), `HASHTAG_RELATED` (hashtag interactions).
				 */
				action_scene?: string;
				/**
				 * The time period to include behaviors from.
				 */
				action_period?: number;
				/**
				 * The specific user interactions that you want to target for the user behavior type. If `action_scene` is `VIDEO_RELATED`, the allowed values are `WATCHED_TO_END`, `LIKED`, `COMMENTED`, `SHARED`. If `action_scene` is `CREATOR_RELATED`, the allowed values are `FOLLOWING`, `VIEW_HOMEPAGE`. If `action_scene` is `HASHTAG_RELATED`, the allowed value is `VIEW_HASHTAG`.
				 *
				 * Items: An item of video user actions.
				 */
				video_user_actions?: string[];
				/**
				 * IDs of the video interactions categories, creator interactions categories, hashtags, or hashtag bundles that you want to use to target audiences.
				 *
				 * Items: An item of action category IDs.
				 */
				action_category_ids?: string[];
			}[];
			/**
			 * Whether Smart interests & behaviors is turned on. Enum values: `true`, `false`. To learn more about Smart interests & behaviors and how to turn on Smart interests & behaviors, see [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).
			 */
			smart_interest_behavior_enabled?: boolean;
			/**
			 * IDs of the Pangle audiences that you want to include. Valid only for Pangle placement. You can get audience IDs (`package_id`) by using the [/pangle_audience_package/get/](https://business-api.tiktok.com/portal/docs?id=1740040177229826) endpoint. You need to set `bind_type` to `INCLUDE`. Do not specify this field and `excluded_pangle_audience_package_ids` at the same time.
			 *
			 * Items: An item of included Pangle audience package IDs.
			 */
			included_pangle_audience_package_ids?: string[];
			/**
			 * IDs of the Pangle audiences that you want to exclude. Valid only for Pangle placement. You can get audience IDs (`package_id`) by using the [/pangle_audience_package/get/](https://business-api.tiktok.com/portal/docs?id=1740040177229826) endpoint. You need to set `bind_type` to `EXCLUDE`. Do not specify this field and `included_pangle_audience_package_ids` at the same time.
			 *
			 * Items: An item of excluded Pangle audience package IDs.
			 */
			excluded_pangle_audience_package_ids?: string[];
			/**
			 * Device operating systems that you want to target. Only one value is allowed. Enum: `ANDROID`, `IOS`
			 *
			 * Items: An item of operating systems.
			 */
			operating_systems?: string[];
			/**
			 * Minimum Android version. For enum values, see [Enumeration - Minimum Android Version](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			min_android_version?: string;
			/**
			 * The iOS devices that you want to target. Enum values: `UNSET` (devices with iOS 14.4 or earlier versions), `IOS14_MINUS` (devices with iOS 14.0 or earlier versions, which are not affected by the iOS 14 privacy update), `IOS14_PLUS` (devices with iOS 14.5 or later versions, where the iOS 14 privacy update has been enforced; only supported for Dedicated Campaigns), `ALL` (devices with iOS 14.5 or later versions, where the iOS 14 privacy update has been enforced; only supported for iOS App Retargeting ads and iOS retargeting Video Shopping Ads with product source as catalog and optimization location as App).
			 */
			ios14_targeting?: string;
			/**
			 * Audience minimum ios version. For enum values, see [Enumeration - Minimum iOS Version](https://business-api.tiktok.com/portal/docs?id=1738308662898689).
			 */
			min_ios_version?: string;
			/**
			 * Whether the campaign will be counted against the iOS 14 dedicated campaign quota. Enum: `OCCUPIED`, `UNOCCUPIED`. For non-R&F campaigns, when `ios14_targeting` is `IOS14_PLUS`, this field is automatically set to `OCCUPIED`.
			 */
			ios14_quota_type?: string;
			/**
			 * List of device model IDs. For more details about device models, see [Device Models](https://business-api.tiktok.com/portal/docs?id=1737172880570369).
			 *
			 * Items: An item of device model IDs.
			 */
			device_model_ids?: string[];
			/**
			 * Network types that you want to target. For enum values, see [Enumeration - Connection Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 *
			 * Items: An item of network types.
			 */
			network_types?: string[];
			/**
			 * Carriers that you want to target. A carrier is valid only when the `in_use` field for the carrier is `true`. For detailed information, see [get carriers](https://business-api.tiktok.com/portal/docs?id=1737168013095938).
			 *
			 * Items: An item of carrier IDs.
			 */
			carrier_ids?: string[];
			/**
			 * IDs of the targeted Internet service providers.
			 *
			 * Items: An item of ISP IDs.
			 */
			isp_ids?: string[];
			/**
			 * Targeting device price range. 10000 means 1000+. The numbers must be in multiples of 50. **Important**: The upper limit you set will be added by 50 and the resulting new number will be used as the actual upper limit for device targeting. The actual upper limit is shown in the ad group settings in TikTok Ads Manager. If you set and get the price range of [0, 250], it actually means [0, 300].
			 *
			 * Items: An item of device price ranges.
			 */
			device_price_ranges?: number[];
			/**
			 * To be deprecated. Settings about targeting expansion. **Note**: Starting June, 2024, you can no longer enable Automatic targeting or Targeting expansion for your ad groups. To ensure a smooth API integration, we recommend you migrate to [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).
			 */
			targeting_expansion?: {
				/**
				 * Whether to enable targeting expansion.
				 */
				expansion_enabled?: boolean;
				/**
				 * The target audience types that you want to expand.
				 *
				 * Items: An item of expansion types.
				 */
				expansion_types?: string[];
			};
			/**
			 * Returned when you have specified `saved_audience_id` when creating an ad group. Saved Audience ID.
			 */
			saved_audience_id?: string;
			/**
			 * Contextual tag IDs. See [Contextual targeting](https://business-api.tiktok.com/portal/docs?id=1745292519923713) to learn more about how to use contextual targeting.
			 *
			 * Items: An item of contextual tag IDs.
			 */
			contextual_tag_ids?: string[];
			/**
			 * Brand safety type. Enum values: `NO_BRAND_SAFETY` (no brand safety solution is used; full inventory, which means your ads may appear next to some content featuring mature themes), `EXPANDED_INVENTORY` (TikTok's brand safety solution with expanded inventory: your ads will appear next to content where most inappropriate content has been removed, and that does not contain mature themes; in the next API version, `EXPANDED_INVENTORY` will replace `NO_BRAND_SAFETY` and will be the default brand safety option), `STANDARD_INVENTORY` (TikTok's brand safety solution with standard inventory: ads will appear next to content that is appropriate for most brands).
			 */
			brand_safety_type?: string;
			/**
			 * Brand safety partner. Available only when `brand_safety_type` is `THIRD_PARTY`. Enum values: `IAS`, `OPEN_SLATE` (the partner is named DoubleVerify on TikTok Ads Manager because the partner has been acquired by DoubleVerify). To get the countries and regions that your ads can be deployed to based on your brand safety settings, use the [/tool/region/](https://business-api.tiktok.com/portal/docs?id=1737189539571713) endpoint. You need to pass in the brand safety type and brand safety partner. **Note**: Pre-bid third-party brand safety solutions are currently allowlist-only features. If you would like to access them, please contact your TikTok representative.
			 */
			brand_safety_partner?: string;
			/**
			 * Inventory filtering (filtering security videos, hides unsafe videos), valid only for the `PLACEMENT_TIKTOK` placement. Optional values are: true to filter, false not to filter.
			 */
			inventory_filter_enabled?: boolean;
			/**
			 * Content exclusion category IDs.
			 *
			 * Items: An item of category exclusion IDs.
			 */
			category_exclusion_ids?: string[];
			/**
			 * Vertical sensitivity category ID.
			 */
			vertical_sensitivity_id?: string;
			/**
			 * Budget mode. If Campaign Budget Optimization is enabled, `BUDGET_MODE_INFINITE` will be returned. For more information about budget modes, see [Budget](https://business-api.tiktok.com/portal/docs?id=1739381246298114).
			 */
			budget_mode?: string;
			/**
			 * Ad group budget. Returns 0.0 when Campaign Budget Optimization (`budget_optimize_on`) is on. For TopView ad groups, this field represents the estimated ad group budget after applying any discount.
			 */
			budget?: number;
			/**
			 * Scheduled ad budget for next day. A value not equal to 0 means the scheduled budget is set and the value represents the budget; a value equals to 0 means the scheduled budget is not set.
			 */
			scheduled_budget?: number;
			/**
			 * The schedule type can be either `SCHEDULE_START_END` or `SCHEDULE_FROM_NOW`. If you choose `SCHEDULE_START_END`, you need to specify a start time and an end time. If you choose `SCHEDULE_FROM_NOW`, you only need to specify a start time.
			 */
			schedule_type?: string;
			/**
			 * Ad delivery start time (UTC+0), in the format of `YYYY-MM-DD HH:MM:SS`.
			 */
			schedule_start_time?: string;
			/**
			 * Ad delivery end time (UTC+0), in the format of `YYYY-MM-DD HH:MM:SS`.
			 */
			schedule_end_time?: string;
			/**
			 * Returned only for TopView ads. The estimated number of impressions counted in thousands. For example, a value of `1291` represents an estimated 1,291,000 impressions.
			 */
			predict_impression?: number;
			/**
			 * Returned only for TopView ads. The estimated range of reach counted in thousands. For example, a value of `[342, 456]` represents an estimated reach of between 342,000 and 456,000 individuals. The estimated frequency range is impressions / reach. For example, if `predict_impression` is `1291` (representing 1,291,000) and `topview_reach_range` is `[342, 456]` (representing 342,000 to 456,000), the estimated frequency range will be 2.8 to 3.8.
			 *
			 * Items: An item of topView reach range.
			 */
			topview_reach_range?: number[];
			/**
			 * Returned only for TopView ads. The estimated cost per mille (CPM) before applying any budget discount. Example: 11.33.
			 */
			pre_discount_cpm?: number;
			/**
			 * Returned only for TopView ads. The estimated cost per mille (CPM) after applying any budget discount. Example: 0.
			 */
			cpm?: number;
			/**
			 * Returned only for TopView ads. The type of discount applied to the budget. Enum values: `NO_DISCOUNT` (no discount applied), `BY_PERCENTAGE` (discount applied as a percentage), `BY_AMOUNT` (discount applied as a fixed amount).
			 */
			discount_type?: string;
			/**
			 * Returned only for TopView ads when `discount_type` is `BY_AMOUNT`. The fixed amount by which the budget is discounted. Example: 14615.8.
			 */
			discount_amount?: number;
			/**
			 * Returned only for TopView ads when `discount_type` is `BY_PERCENTAGE`. The percentage by which the budget is discounted.
			 */
			discount_percentage?: number;
			/**
			 * Returned only for TopView ads. The budget amount before applying any discount. Example: 14616.
			 */
			pre_discount_budget?: number;
			/**
			 * Ad delivery information of R&F ad groups.
			 *
			 * Items: An item of schedule infos.
			 */
			schedule_infos?: {
				/**
				 * The details of the scheduled delivery for the ad.
				 *
				 * Items: An item of schedules.
				 */
				schedules?: {
					/**
					 * Ad delivery start time.
					 */
					start_time?: string;
					/**
					 * Ad delivery end time.
					 */
					end_time?: string;
				}[];
				/**
				 * The delivery order for an ad within the ad group. For example, a value of `[1]` indicates that the ad will be delivered first.
				 *
				 * Items: An item of expected orders.
				 */
				expected_orders?: number[];
				/**
				 * Whether the ad delivery information is in draft mode. If the value of this field is `true`, then the ad delivery information defined in `schedule_infos` has not been associated with any specific ads. To associate the ad delivery information with ads, pass the value of the returned `schedule_id` to the request parameter `schedule_id` in [/ad/create/](https://business-api.tiktok.com/portal/docs?id=1739953377508354). After you associate the ad delivery information with an ad, the value of this field will automatically be set to `false`, and the value of `schedule_id` will be the ID of the ad that you have associated the ad delivery information with.
				 */
				is_draft?: boolean;
				/**
				 * Schedule ID. You can associate a schedule ID with an ad through the `schedule_id` in the request of [/ad/create/](https://business-api.tiktok.com/portal/docs?id=1739953377508354). After you associate the `schedule_id` with an ad, the value of this field will set to the ID of the ad that you have associated the ad delivery information with, and `is_draft` will automatically be set to `false`.
				 */
				schedule_id?: string;
			}[];
			/**
			 * The strategy for sequencing and scheduling your ad delivery in a Reach & Frequency ad group. Enum values: `STANDARD` (standard delivery: your ads will be distributed evenly and are expected to achieve similar traffic size), `SCHEDULE` (scheduled delivery: specific time periods are set to deliver each ad in), `SEQUENCE` (sequenced delivery: a specific sequence is set to deliver your ads in), `VIEW_OPTIMIZE` (view optimized delivery: your ads are distributed to maximize the view-through rate, or VTR, with more impressions allocated to ads predicted to achieve higher VTR), `OPTIMIZE` (optimized delivery that delivers ads to achieve the best performance).
			 */
			delivery_mode?: string;
			/**
			 * "Ad delivery arrangement, in the format of a string that consists of 48 x 7 characters. Each character is mapped to a 30-minute timeframe from Monday to Sunday. Each character can be set to either 0 or 1. 1 represents delivery in the 30-minute timeframe, and 0 stands for non-delivery in the 30-minute timeframe. The first character is mapped to 0:01-0:30 of Monday; The second character is mapped to 0:31-1:00 of Monday, and the last character represents 23:31-0:00 Sunday. **Note** Not specified, all-0, or all-1 are considered as full-time delivery.
			 */
			dayparting?: string;
			/**
			 * The measurable results that you'd like to drive your ads with. For enum values, see [Enumeration - Optimization Goal](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			optimization_goal?: string;
			/**
			 * The secondary goal when `optimization_goal` is `INSTALL` or `VALUE`. For enum values, see [Conversion events - Secondary-goal events](https://business-api.tiktok.com/portal/docs?id=1739361474981889).
			 */
			secondary_optimization_event?: string;
			/**
			 * The ID of the message event set to use in the Instant Messaging Ad Group.
			 */
			message_event_set_id?: string;
			/**
			 * Frequency, together with `frequency_schedule`, controls how often people see your ad (only available for `REACH` ads). Both conditions must be met: 1 ≤ `frequency` ≤ 1000 and 1 ≤ `frequency_schedule` ≤ 30. For example, `frequency` = 2 & `frequency_schedule` = 3 means "show ads no more than twice every 3 day".
			 */
			frequency?: number;
			/**
			 * Frequency_schedule, together with `frequency`, controls how often people see your ad (only available for `REACH` ads). See `frequency` fields for more.
			 */
			frequency_schedule?: number;
			/**
			 * Bidding strategy that determines how the system manages your cost per result, spends your budget, and how it delivers ads. See [Enumeration - Bidding Strategy](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			bid_type?: string;
			/**
			 * Bid price. The average cost per result that you want to achieve (for Cost Cap bidding strategy).
			 */
			bid_price?: number;
			/**
			 * Where you can set a target cost per conversion for oCPM(Optimized Cost per Mille).
			 */
			conversion_bid_price?: number;
			/**
			 * Bidding strategy for in-app events. For enum values and their descriptions, see [Enumeration - Deep-level Bidding Strategy](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			deep_bid_type?: string;
			/**
			 * ROAS goal for Value Optimization.
			 */
			roas_bid?: number;
			/**
			 * The time window of the specified bidding strategy for [VBO IAA](https://business-api.tiktok.com/portal/docs?id=1739381743067137) (Value-Based Optimization for in-app advertising) or [VBO IAP](https://business-api.tiktok.com/portal/docs?id=1739381743067137) (Value-Based Optimization for in-app purchase). Enum values: `SEVEN_DAYS` (the first seven days, day 7), `ZERO_DAY` (the current day, day 0).
			 */
			vbo_window?: string;
			/**
			 * How you calculate and measure Cost per View.
			 */
			bid_display_mode?: string;
			/**
			 * Specify bid price in this field after you've chosen a bidding strategy for in-app events, for example VO_MIN.
			 */
			deep_cpa_bid?: number;
			/**
			 * Optimized video playback duration. Optional values include: `SIX_SECONDS` (video playback 6 seconds) and `TWO_SECONDS` (video playback 2 seconds).
			 */
			cpv_video_duration?: string;
			/**
			 * Day 2 retention ratio. Formula: `next_day_retention` = `conversion_bid_price`/`deep_cpa_bid`. Value range is (0,1]. Only valid when `placements` is `PLACEMENT_PANGLE` and `secondary_optimization_event` is `NEXT_DAY_OPEN`.
			 */
			next_day_retention?: number;
			/**
			 * Click-through window for the ad group. This attribution window is the time between when a person clicks your ad and then takes an action. Enum values: `OFF` (off), `ONE_DAY` (1-day click), `SEVEN_DAYS` (7-day click), `FOURTEEN_DAYS` (14-day click), `TWENTY_EIGHT_DAYS` (28-day click).
			 */
			click_attribution_window?: string;
			/**
			 * Engaged view-through window for the ad group. This attribution window is the time after someone watches at least 6 seconds of your video ad that a conversion is counted. Enum values: `ONE_DAY` (1-day engaged view), `SEVEN_DAYS` (7-day engaged view).
			 */
			engaged_view_attribution_window?: string;
			/**
			 * View-through window for the ad group. This attribution window is the time between when a person views your ad and then takes an action. Enum values: `OFF` (off), `ONE_DAY` (1-day view), `SEVEN_DAYS` (7-day view).
			 */
			view_attribution_window?: string;
			/**
			 * Event count (Statistic type) for the ad group. The way that people's actions are counted after only viewing or clicking an ad. Enum values: `UNSET` (unset), `EVERY` (multiple events from someone are counted as separate conversions), `ONCE` (multiple events from someone are counted as 1 conversion).
			 */
			attribution_event_count?: string;
			/**
			 * Billing event. To learn about the enum values, see [Enumerations - Billing Event](https://business-api.tiktok.com/portal/docs?id=1737174886619138#item-link-Billing%20Event).
			 */
			billing_event?: string;
			/**
			 * You can choose between `PACING_MODE_SMOOTH` and `PACING_MODE_FAST`. For `PACING_MODE_SMOOTH`, the budget is allocated evenly within the scheduled time. `PACING_MODE_FAST` would consume budget and produce results as soon as possible. When Campaign Budget Optimization (`budget_optimize_on`) is on, your setting will be ignored and it will be set as `PACING_MODE_SMOOTH`. Otherwise, this field is required.
			 */
			pacing?: string;
			/**
			 * Operation status. Enum values: `ENABLE` (the ad group is enabled, in 'ON' status), `DISABLE` (the ad group is disabled, in 'OFF' status), `FROZEN` (the ad group is terminated and cannot be enabled).
			 */
			operation_status?: string;
			/**
			 * Ad group status（secondary status). For enum values, see [Enumeration - Ad Group Status - Secondary Status](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: This field is not returned in the sandbox environment because the ad group is not actually delivered.
			 */
			secondary_status?: string;
			/**
			 * Conversion bid statistic type, bid for `EVERYTIME` (Each Purchase)/ `NONE` (Unique Purchase)
			 */
			statistic_type?: string;
			/**
			 * Whether the promoted content is HFSS (High Fat, Salt, Sugar) Product/Brand. Supported values: `true`,`false`.
			 */
			is_hfss?: boolean;
			/**
			 * Whether the promoted content complies with LHF (Less Healthy Foods) regulations. When `is_lhf_compliance` is `true`, you confirm that any food or drink products you advertise on TikTok in the UK comply with the [2024 Less Healthy Foods Regulations](https://www.legislation.gov.uk/uksi/2024/1266/made) and all other applicable laws. Supported values: `true`,`false`.
			 */
			is_lhf_compliance?: boolean;
			/**
			 * The strategy that your creatives will be delivered. Enum values: `CUSTOM` (custom), `DYNAMIC` (Automated Creative Optimization), and `SMART_CREATIVE` (Smart Creative). For Upgraded Smart+ Ad Groups, this field will be null.
			 */
			creative_material_mode?: string;
			/**
			 * Indicates whether the adgroup is using app profile page. Enum: `INVALID`, `UNSET`, `ON`, `OFF`.
			 */
			adgroup_app_profile_page_state?: string;
			/**
			 * Feed type option. Enum values: `STANDARD_FEED`, `TOP_FEED`.
			 */
			feed_type?: string;
			/**
			 * Billing method of Reach & Frequency ad groups. For more details, see [Enumeration - Reach & Frequency Buy Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: For non-Reach & Frequency ads, the value of this field will always be null.
			 */
			rf_purchased_type?: string;
			/**
			 * Impressions to be purchased. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.
			 */
			purchased_impression?: number;
			/**
			 * Purchased user reach. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.
			 */
			purchased_reach?: number;
			/**
			 * The estimated cost per mile reach. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.
			 */
			rf_estimated_cpr?: number;
			/**
			 * The estimated show frequency. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.
			 */
			rf_estimated_frequency?: number;
			/**
			 * Split test group ID. Returned if the ad group is part of a split test.
			 */
			split_test_group_id?: string;
			/**
			 * Split test status. Returned if the ad group is part of a split test.
			 */
			split_test_status?: string;
			/**
			 * Whether the campaign is a new structure.
			 */
			is_new_structure?: boolean;
			/**
			 * Whether to skip the learning stage.
			 */
			skip_learning_phase?: boolean;
			/**
			 * Deprecated. The time frame when you would like a conversion to happen after a user clicks on or views your ad. Your ad delivery will be optimized using the conversion data during the time frame you select. This setting will not impact your attribution data. For enum values, see [Enumeration - Conversion Window](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
			 */
			conversion_window?: string;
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
			 * Paging Size.
			 */
			page_size?: number;
			/**
			 * Total, the total number of eligible ad groups.
			 */
			total_number?: number;
			/**
			 * Total pages.
			 */
			total_page?: number;
		};
	};
};

/**
 * List ad groups
 * Returns the ad groups of a TikTok ad account, with optional filters and paging.
 */
export async function listAdGroups(
	this: EndpointFunctionThis,
	payload: {
		input: ListAdGroupsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAdGroupsOutput>> {
	const response = await this.endpointCaller<ListAdGroupsOutput>(
		{
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'listAdGroups',
		},
		payload,
	);
	return response;
}
