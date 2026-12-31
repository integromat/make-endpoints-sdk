// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListAdsInput = {
	/**
	 * Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.
	 */
	advertiser_id: string;
	/**
	 * Filters on the ads. When not set, all ads that are not deleted are returned.
	 */
	filtering?: {
		/**
		 * A list of Campaign IDs. Max size: 100.
		 *
		 * @maxItems 100
		 *
		 * Items: A campaign ID.
		 */
		campaign_ids?: string[];
		/**
		 * A list of ad group IDs. Max size: 100.
		 *
		 * @maxItems 100
		 *
		 * Items: An ad group ID.
		 */
		adgroup_ids?: string[];
		/**
		 * A list of Ad IDs. Max size: 100. Cannot be used together with `ad_ids_v2`.
		 *
		 * @maxItems 100
		 *
		 * Items: An ad ID.
		 */
		ad_ids?: string[];
		/**
		 * A list of v2 ad IDs. Cannot be used together with `ad_ids`. The types of ID you can filter include the ID of a Manual Ad and the ID of an Upgraded Smart+ Ad. To create Upgraded Smart+ Ads through API, use [Upgraded Smart+ Ads API](https://business-api.tiktok.com/portal/docs?id=1843301794874370). Max size: 100. **Note**: When you filter by the IDs of Upgraded Smart+ Ads, the response will only include the following parameters: `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `ad_id_v2`, `ad_name`, `campaign_automation_type`.
		 *
		 * @maxItems 100
		 *
		 * Items: A v2 ad ID.
		 */
		ad_ids_v2?: string[];
		/**
		 * Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).
		 */
		campaign_automation_type?: '' | 'MANUAL' | 'SMART_PLUS' | 'UPGRADED_SMART_PLUS';
		/**
		 * The origins (sources) of the campaigns that the ads belong to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App), `TT_ADS_PLATFORM` (a non-Promote campaign created through the API or in TikTok Ads Manager). Default value: `["TT_ADS_PLATFORM"]`. Only the following settings can be retrieved for a Promote ad: `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `ad_id`, `ad_name`, `create_time`, `operation_status`, `secondary_status`. To learn more about the availability of and the supported filters for Promote ads, see [Promote campaigns](https://business-api.tiktok.com/portal/docs?id=1785880454546433).
		 */
		campaign_system_origins?: '' | 'PROMOTE' | 'TT_ADS_PLATFORM';
		/**
		 * Filter by primary status. To include deleted ads, use `STATUS_DELETE` or `STATUS_ALL`. See [Enumeration - Primary status](https://business-api.tiktok.com/portal/docs?id=1737174886619138).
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
		 * Filter by ad secondary status. See [Supported secondary statuses for a primary status](https://business-api.tiktok.com/portal/docs?id=1757239620352002) for the values that are valid with the `primary_status` you set. `AD_STATUS_REVIEW_PARTIALLY_APPROVED`, `AD_STATUS_TRANSCODING_FAIL`, `AD_STATUS_ADGROUP_ASSET_AUTHORIZATION_LOST`, `AD_STATUS_ASSET_AUTHORIZATION_LOST`, `AD_STATUS_AD_QUOTA_LIMIT` and `AD_STATUS_AD_PRE_ONLINE` can appear in the response but are not supported as filters by TikTok, so they are not offered.
		 */
		secondary_status?:
			| ''
			| 'AD_STATUS_ALL'
			| 'AD_STATUS_NOT_DELETE'
			| 'AD_STATUS_CAMPAIGN_DELETE'
			| 'AD_STATUS_ADGROUP_DELETE'
			| 'AD_STATUS_DELETE'
			| 'AD_STATUS_ADVERTISER_AUDIT_DENY'
			| 'AD_STATUS_ADVERTISER_AUDIT'
			| 'ADVERTISER_CONTRACT_PENDING'
			| 'ADVERTISER_ACCOUNT_PUNISH'
			| 'AD_STATUS_BALANCE_EXCEED'
			| 'AD_STATUS_CAMPAIGN_EXCEED'
			| 'AD_STATUS_BUDGET_EXCEED'
			| 'AD_STATUS_AUDIT'
			| 'AD_STATUS_REAUDIT'
			| 'AD_STATUS_AUDIT_DENY'
			| 'AD_STATUS_ADGROUP_AUDIT_DENY'
			| 'AD_STATUS_ADGROUP_PARTIAL_AUDIT_NO_DELIVERY'
			| 'AD_STATUS_PARTIAL_AUDIT_DELIVERY_OK'
			| 'AD_STATUS_PARTIAL_AUDIT_NO_DELIVERY'
			| 'AD_STATUS_ADGROUP_INDUSTRY_QUALIFICATION_MISSING'
			| 'AD_STATUS_ADGROUP_INDUSTRY_QUALIFICATION_EXPIRED'
			| 'AD_STATUS_ADGROUP_INDUSTRY_QUALIFICATION_DENY'
			| 'AD_STATUS_MUSIC_AUTHORIZATION_MISSING'
			| 'AD_STAUS_PIXEL_UNBIND'
			| 'AD_STATUS_LIVE_OFFLINE'
			| 'AD_STATUS_NOT_START'
			| 'AD_STATUS_DONE'
			| 'AD_STATUS_CAMPAIGN_DISABLE'
			| 'AD_STATUS_ADGROUP_DISABLE'
			| 'ADGROUP_STATUS_FROZEN'
			| 'AD_STATUS_DISABLE'
			| 'AD_STATUS_DELIVERY_OK'
			| 'AD_STATUS_PROCESS_AUDIO'
			| 'AD_STATUS_PRODUCT_UNAVAILABLE'
			| 'AD_STATUS_ANCHOR_UNAVAILABLE'
			| 'AD_STATUS_NO_AUTHORIZATION_OF_SHOWCASE'
			| 'AD_STATUS_RF_ADGROUP_CLOSED'
			| 'AD_STATUS_PROMOTE_AD_OFFLINE_AUDIT'
			| 'AD_STATUS_PROMOTE_ADGROUP_CLOSED';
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
		 * Filter by the strategy used to deliver the creatives.
		 */
		creative_material_mode?: '' | 'CUSTOM' | 'DYNAMIC' | 'SMART_CREATIVE';
		/**
		 * The destination page type that you want to filter by. Enum values: `APP` (the download page for the promoted App in Google Play or Apple Store; the `promotion_type` for the corresponding ad group is set as `APP_ANDROID` or `APP_IOS`), `TIKTOK_INSTANT_PAGE` (TikTok Instant Pages, including Custom Page, Instant Form, App Profile Page, and Instant Product Page; the page ID, `page_id`, of a TikTok Instant Page is specified for the ad), `WEBSITE` (website page; a landing page URL, `landing_page_url`, is specified for the ad), `SOCIAL_MEDIA_APP` (social media URL; to learn about the ads where the destination can be set as social media URL, see [Create a Lead Generation ad with promotion type as instant messaging apps](https://business-api.tiktok.com/portal/docs?id=1774482999036930)), `PHONE_CALL` (phone number).
		 */
		destination?:
			| ''
			| 'APP'
			| 'TIKTOK_INSTANT_PAGE'
			| 'WEBSITE'
			| 'SOCIAL_MEDIA_APP'
			| 'PHONE_CALL';
		/**
		 * Returns ads created later than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.
		 */
		creation_filter_start_time?: string;
		/**
		 * Returns ads created earlier than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.
		 */
		creation_filter_end_time?: string;
		/**
		 * Returns ads modified after this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.
		 */
		modified_after?: string;
	};
	/**
	 * Fields of each ad to return. When not specified, all fields are returned.
	 */
	fields?:
		| ''
		| 'advertiser_id'
		| 'campaign_id'
		| 'campaign_name'
		| 'campaign_automation_type'
		| 'campaign_system_origin'
		| 'adgroup_id'
		| 'adgroup_name'
		| 'smart_plus_ad_id'
		| 'ad_id'
		| 'ad_id_v2'
		| 'ad_name'
		| 'create_time'
		| 'modify_time'
		| 'identity_id'
		| 'identity_type'
		| 'identity_authorized_bc_id'
		| 'catalog_id'
		| 'product_specific_type'
		| 'item_group_ids'
		| 'product_set_id'
		| 'sku_ids'
		| 'vehicle_ids'
		| 'showcase_products'
		| 'ad_format'
		| 'vertical_video_strategy'
		| 'dynamic_format'
		| 'video_id'
		| 'image_ids'
		| 'carousel_image_index'
		| 'end_card_cta'
		| 'auto_disclaimer_types'
		| 'product_display_field_list'
		| 'music_id'
		| 'tiktok_item_id'
		| 'promotional_music_disabled'
		| 'item_duet_status'
		| 'item_stitch_status'
		| 'dark_post_status'
		| 'branded_content_disabled'
		| 'shopping_ads_video_package_id'
		| 'ad_text'
		| 'ad_texts'
		| 'call_to_action'
		| 'call_to_action_id'
		| 'card_id'
		| 'landing_page_url'
		| 'utm_params'
		| 'page_id'
		| 'cpp_url'
		| 'tiktok_page_category'
		| 'phone_region_code'
		| 'phone_region_calling_code'
		| 'phone_number'
		| 'creative_auto_enhancement_strategy_list'
		| 'deeplink'
		| 'deeplink_type'
		| 'deeplink_format_type'
		| 'shopping_ads_deeplink_type'
		| 'deeplink_utm_params'
		| 'shopping_ads_fallback_type'
		| 'fallback_type'
		| 'dynamic_destination'
		| 'auto_message_id'
		| 'aigc_disclosure_type'
		| 'disclaimer_type'
		| 'disclaimer_text'
		| 'disclaimer_clickable_texts'
		| 'tracking_pixel_id'
		| 'tracking_app_id'
		| 'tracking_offline_event_set_ids'
		| 'tracking_message_event_set_id'
		| 'vast_moat_enabled'
		| 'viewability_postbid_partner'
		| 'viewability_vast_url'
		| 'brand_safety_postbid_partner'
		| 'brand_safety_vast_url'
		| 'impression_tracking_url'
		| 'click_tracking_url'
		| 'playable_url'
		| 'operation_status'
		| 'secondary_status'
		| 'creative_type'
		| 'app_name'
		| 'display_name'
		| 'avatar_icon_web_uri'
		| 'profile_image_url'
		| 'creative_authorized'
		| 'is_aco'
		| 'is_new_structure'
		| 'optimization_event'
		| 'share_disabled'
		| 'comment_disabled'
		| 'video_download_disabled';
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

export type ListAdsOutput = {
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
	 * Response data: the ads of this page and the pagination information.
	 */
	data?: {
		/**
		 * A List of ads. The returned fields are generated based on the `fields` specified in the request parameters. If not specified, all fields are returned by default.
		 *
		 * Items: An ad.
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
			 * Campaign name.
			 */
			campaign_name?: string;
			/**
			 * Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type; the returned `ad_id_v2` is the ID of the Upgraded Smart+ Ad), `UPGRADED_SMART_PLUS_CREATIVE` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).
			 */
			campaign_automation_type?: string;
			/**
			 * Returned for Promote ads only. Not returned for non-Promote ads. The origin (source) of the campaign that the ad belongs to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App). Only the following settings can be retrieved for a Promote ad (`campaign_system_origin` is `PROMOTE` at the campaign level): `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `ad_id`, `ad_name`, `create_time`, `operation_status`, `secondary_status`.
			 */
			campaign_system_origin?: string;
			/**
			 * Ad group ID.
			 */
			adgroup_id?: string;
			/**
			 * Ad group name.
			 */
			adgroup_name?: string;
			/**
			 * Returned only when `campaign_automation_type` is `UPGRADED_SMART_PLUS_CREATIVE`. The ID of the Upgraded Smart+ Ad.
			 */
			smart_plus_ad_id?: string;
			/**
			 * Ad ID. When `campaign_automation_type` is `MANUAL`, this field represents the ID of a Manual Ad. When `campaign_automation_type` is `SMART_PLUS`, this field represents the ID of an ad within a Smart+ Campaign. When `campaign_automation_type` is `UPGRADED_SMART_PLUS_CREATIVE`, this field represents the ID of a creative in the Upgraded Smart+ Ad.
			 */
			ad_id?: string;
			/**
			 * A v2 ad ID. When `campaign_automation_type` is `MANUAL`, this field represents the ID of a Manual Ad. When `campaign_automation_type` is `SMART_PLUS`, this field represents the ID of an ad within a Smart+ Campaign. When `campaign_automation_type` is `UPGRADED_SMART_PLUS`, this field represents the ID of an Upgraded Smart+ Ad.
			 */
			ad_id_v2?: string;
			/**
			 * Ad name.
			 */
			ad_name?: string;
			/**
			 * Time at which the ad was created, in the format of `YYYY-MM-DD HH:MM:SS` (UTC time zone).
			 */
			create_time?: string;
			/**
			 * Time at which the ad was last modified, in the format of `YYYY-MM-DD HH:MM:SS` (UTC time zone).
			 */
			modify_time?: string;
			/**
			 * Identity ID. If you are not using Spark Ads, `identity_id` and `identity_type` (`CUSTOMIZED_USER`) can be used for better management of ads information.
			 */
			identity_id?: string;
			/**
			 * Identity type. Enum values: `CUSTOMIZED_USER`, `AUTH_CODE`, `TT_USER`, `BC_AUTH_TT`.
			 */
			identity_type?: string;
			/**
			 * ID of the Business Center that a TikTok Account User in Business Center identity is associated with. Returned when `identity_type` is `BC_AUTH_TT`.
			 */
			identity_authorized_bc_id?: string;
			/**
			 * The catalog you choose for your ads. **Note**: Starting June 30th, 2024, this field will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` at the ad group level because the specified `catalog_id` will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them. If you update the existing ads, the existing `catalog_id`, if present for the ad, will no longer be returned.
			 */
			catalog_id?: string;
			/**
			 * Different dimensions to choose products. Enum values: `ALL` (TikTok dynamically chooses from all products), `PRODUCT_SET` (a product set is specified; TikTok will dynamically choose products from this set), `CUSTOMIZED_PRODUCTS` (a customized number of products is specified).
			 */
			product_specific_type?: string;
			/**
			 * Product SPU IDs.
			 *
			 * Items: An item of item group IDs.
			 */
			item_group_ids?: string[];
			/**
			 * The ID of the product set.
			 */
			product_set_id?: string;
			/**
			 * IDs of the SKUs.
			 *
			 * Items: An item of SKU IDs.
			 */
			sku_ids?: string[];
			/**
			 * IDs of vehicles.
			 *
			 * Items: An item of vehicle IDs.
			 */
			vehicle_ids?: string[];
			/**
			 * The list of Showcase products that you use in your ad. See [Create Video Shopping Ads with products from Showcase](https://business-api.tiktok.com/portal/docs?id=1759232259360770) to learn more.
			 *
			 * Items: An item of showcase products.
			 */
			showcase_products?: {
				/**
				 * SPU ID of the product.
				 */
				item_group_id?: string;
				/**
				 * The ID of the store that the product (`item_group_id`) belongs to. Note that the only supported store type is TikTok Shop.
				 */
				store_id?: string;
				/**
				 * The ID of the catalog that the product (`item_group_id`) belongs to. **Note**: Starting June 30th, 2024, this field will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` at the ad group level because the specified `catalog_id` within the `showcase_products` object array will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them. If you update the existing ads, the existing `catalog_id` within the `showcase_products` object array, if present for the ad, will no longer be returned.
				 */
				catalog_id?: string;
			}[];
			/**
			 * The ad format. Enum values: `SINGLE_IMAGE`, `SINGLE_VIDEO`, `LIVE_CONTENT`, `CAROUSEL_ADS` (non-VSA Carousel Ads), `CATALOG_CAROUSEL` (VSA Carousel Ads).
			 */
			ad_format?: string;
			/**
			 * The video type that you use for Product Sales scenarios. Enum values: `UNSET` (unset), `SINGLE_VIDEO` (single video), `CATALOG_VIDEOS` (catalog video using video templates), `CATALOG_UPLOADED_VIDEOS` (catalog video using uploaded videos), `LIVE_STREAM` (livestream video).
			 */
			vertical_video_strategy?: string;
			/**
			 * Dynamic format. Enum values: `UNSET` (unset), `DYNAMIC_CREATIVE` (smart creative: different videos, product cards and destinations are displayed to each person based on purchase intent, maximizing conversions).
			 */
			dynamic_format?: string;
			/**
			 * The video ID. If the ad is a Spark Ad created by pulling organic videos from linked Business Account, authorized posts, or authorized TikTok accounts in the Business Center, the value of this field will be null. You can get the the ID of a TikTok post via the `tiktok_item_id` field. To learn more about Spark Ads, see [Create Spark Ads](https://business-api.tiktok.com/portal/docs?id=1739470744631298).
			 */
			video_id?: string;
			/**
			 * A list of image IDs.
			 *
			 * Items: An item of image IDs.
			 */
			image_ids?: string[];
			/**
			 * The index that specifies the additional images to be used in the VSA Carousel ad. The number you set via this field represents the position of the product image within the additional image list (`additional_image_urls`) for each catalog product.
			 */
			carousel_image_index?: number;
			/**
			 * Call-to-action for the end card (`image_ids`) of an [Automotive Carousel Ad for Inventory](https://business-api.tiktok.com/portal/docs?id=1827752507854850#item-link-Ad%20format%20as%20Catalog%20Carousel) or [Automotive Carousel Ad for Models](https://business-api.tiktok.com/portal/docs?id=1829635758164994#item-link-Ad%20format%20as%20Catalog%20Carousel). Enum values: `SEARCH_INVENTORY` (search inventory, recommended), `LEARN_MORE` (learn more), `SHOP_NOW` (shop now), `SIGN_UP` (sign up), `CONTACT_US` (contact us), `BOOK_NOW` (book now), `READ_MORE` (read more), `VIEW_MORE` (view now), `ORDER_NOW` (order now).
			 */
			end_card_cta?: string;
			/**
			 * The type of disclaimer to show in the [Automotive Carousel Ads for Models](https://business-api.tiktok.com/portal/docs?id=1829635758164994#item-link-Ad%20format%20as%20Catalog%20Carousel). Enum values: `EMISSION` (emission disclaimer), `DISCOUNT` (discount or offer disclaimer).
			 *
			 * Items: An item of auto disclaimer types.
			 */
			auto_disclaimer_types?: string[];
			/**
			 * A list of product details to display in your [Automotive Carousel Ad for Inventory](https://business-api.tiktok.com/portal/docs?id=1827752507854850#item-link-Ad%20format%20as%20Catalog%20Carousel). Max size: 2. Enum values, each naming a field of vehicles: `DEALER_NAME` (`dealer_name`), `MAKE` (`make`), `MODEL` (`model`), `YEAR` (`year`), `MILEAGE` (`mileage`), `PRICE` (`price`), `SALE_PRICE` (`sale_price`), `EXTERIOR_COLOR` (`exterior_color`), `TRIM` (`trim`), `ADDRESS_CITY` (`city`).
			 *
			 * Items: An item of product display field list.
			 */
			product_display_field_list?: string[];
			/**
			 * The ID of the piece of music that is used in the TikTok Carousel Ad.
			 */
			music_id?: string;
			/**
			 * The ID of the TikTok post that is used as Spark Ad. To learn more about Spark Ads, see [Create Spark Ads](https://business-api.tiktok.com/portal/docs?id=1739470744631298). **Note**: This field is returned for Spark Ads created through [Spark Ads Pull](https://business-api.tiktok.com/portal/docs?id=1739470744631298#item-link-Spark%20Ads%20Pull), and for Spark Ads created through [Spark Ads Push](https://business-api.tiktok.com/portal/docs?id=1739470744631298#item-link-Spark%20Ads%20Push) that have passed ad reviews.
			 */
			tiktok_item_id?: string;
			/**
			 * Whether to disable the promotional use of the music in the Spark Ad post. The default value is `true`. If you want to allow dueting and stitching for the Spark Ad post, you need to set this field to `false`. This field is only valid for Spark Ad posts.
			 */
			promotional_music_disabled?: boolean;
			/**
			 * Whether to enable dueting for the Spark Ad post. This field is valid only when `promotional_music_disabled` is set to `false`. Enum values: `ENABLE`, `DISABLE`. This field is only valid for Spark Ad posts.
			 */
			item_duet_status?: string;
			/**
			 * Whether to enable stitching for the Spark Ad post. This field is valid only when `promotional_music_disabled` is set to `false`. Enum values: `ENABLE`, `DISABLE`. This field is only valid for Spark Ad posts.
			 */
			item_stitch_status?: string;
			/**
			 * Indicates whether the ad is a Spark Ads dark post. Enum value: `ON`, `OFF`.
			 */
			dark_post_status?: string;
			/**
			 * Default is `false`. If `branded_content_disabled` is `true`, you cannot modify `dark_post_status`.
			 */
			branded_content_disabled?: boolean;
			/**
			 * Catalog video template ID. Returned when the corresponding campaign `objective_type` is `PRODUCT_SALES`.
			 */
			shopping_ads_video_package_id?: string;
			/**
			 * The ad text. It is shown to your audience as part of your ad creative, to deliver the message you intend to communicate to them.
			 */
			ad_text?: string;
			/**
			 * A list of ad texts.
			 *
			 * Items: An item of ad texts.
			 */
			ad_texts?: string[];
			/**
			 * For call-to-action text, see [Enumeration - Call-to-action](https://business-api.tiktok.com/portal/docs?id=1737174886619138)
			 */
			call_to_action?: string;
			/**
			 * The ID of the CTA portfolio that you want to use in your ads. A CTA portfolio is a group of auto-optimized CTAs. If both this field and `call_to_action` are specified, `call_to_action` will be ignored. For details about dynamic CTAs, see [CTA Recommendations - Dynamic CTAs](https://business-api.tiktok.com/portal/docs?id=1740307296329730).
			 */
			call_to_action_id?: string;
			/**
			 * Creative portfolio ID.
			 */
			card_id?: string;
			/**
			 * Landing page URL.
			 */
			landing_page_url?: string;
			/**
			 * Returned only in the following scenarios. Video Shopping Ads (VSA) for Catalog: at the campaign level, `objective_type` is set to `PRODUCT_SALES`; at the ad group level, `shopping_ads_type` is set to `VIDEO` (Video Shopping Ads), `product_source` is set to `CATALOG`, and `promotion_type` is set to `WEBSITE`, `APP_ANDROID`, or `APP_IOS`. Automotive Ads for Inventory (AIA) or [Automotive Ads for Models](https://business-api.tiktok.com/portal/docs?id=1829635758164994): at the campaign level, `objective_type` is set to `LEAD_GENERATION` and `catalog_enabled` is set to `true`; at the ad group level, `promotion_target_type` is set to `EXTERNAL_WEBSITE`. Other scenarios: at the campaign level, `objective_type` is set to `REACH`, `TRAFFIC`, `VIDEO_VIEWS`, `LEAD_GENERATION` (with `catalog_enabled` as `false`), `ENGAGEMENT`, `APP_PROMOTION` (with `app_promotion_type` as `APP_PREREGISTRATION`), `WEB_CONVERSIONS`, or `RF_REACH`. A list of URL parameters.
			 *
			 * Items: An item of UTM params.
			 */
			utm_params?: {
				/**
				 * The URL parameter.
				 */
				key?: string;
				/**
				 * The value of the URL parameter.
				 */
				value?: string;
			}[];
			/**
			 * Page ID.
			 */
			page_id?: number;
			/**
			 * The Custom Product Page (CPP) URL. CPPs are product pages with customized screenshots, promotional text, and app previews that can be used to highlight specific content or features of the promoted app, or reach specific audiences.
			 */
			cpp_url?: string;
			/**
			 * The category of the TikTok pages that you want to promote. Enum values: `PROFILE_PAGE` (TikTok account profile page), `OTHER_TIKTOK_PAGE` (other TikTok pages, including Playlist Page, Hashtag Page, Music Page and Branded Effect Page), `TIKTOK_INSTANT_PAGE` (custom TikTok Instant Page).
			 */
			tiktok_page_category?: string;
			/**
			 * Returned only when `promotion_type` is set to `LEAD_GEN_CLICK_TO_CALL` at the ad group level. The region code for the phone number that the audience can click on the ad to call. To learn about how to create a Lead Generation ad with promotion type as phone call, refer to [here](https://business-api.tiktok.com/portal/docs?id=1774482936048641). **Note**: Creating a Lead Generation ad with promotion type as phone call is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 */
			phone_region_code?: string;
			/**
			 * Returned only when `promotion_type` is set to `LEAD_GEN_CLICK_TO_CALL` at the ad group level. The phone number that the audience can click on the ad to call. **Note**: Creating a Lead Generation ad with promotion type as phone call is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 */
			phone_region_calling_code?: string;
			/**
			 * Returned only when `promotion_type` is set to `LEAD_GEN_CLICK_TO_CALL` at the ad group level. The phone number that the audience can click on the ad to call. **Note**: Creating a Lead Generation ad with promotion type as phone call is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 */
			phone_number?: string;
			/**
			 * The list of automatic enhancement strategies to apply to your ads. The enhancements you specified will be automatically applied in real-time as your campaign is delivered. Enum values: `VIDEO_QUALITY` (video quality: improves overall visual quality with increased resolution and clarity), `MUSIC_REFRESH` (music refresh: stays on-trend by swapping in music currently popular on TikTok), `IMAGE_QUALITY` (image quality: improves overall visual quality with increased resolution and clarity), `IMAGE_RESIZE` (resize: resizes your image to take advantage of full-screen capabilities).
			 *
			 * Items: An item of creative auto enhancement strategy list.
			 */
			creative_auto_enhancement_strategy_list?: string[];
			/**
			 * The specific location where you want your audience to go if they have your app installed.
			 */
			deeplink?: string;
			/**
			 * The deeplink type. Allowed values differ based on campaign objectives. Enum values: `NORMAL` (non-deferred deeplink), `DEFERRED_DEEPLINK` (deferred deeplink).
			 */
			deeplink_type?: string;
			/**
			 * The format type of the deeplink. Enum values: `UNIVERSAL_OR_APP_LINK` (Apple’s universal link or Android App Link starting with `http://` or `https://`), `SCHEME_LINK` (custom URL scheme, in the format of `scheme://resource`; for instance, a custom URL scheme of WhatsApp follows the format `whatsapp://resource`), `NONE` (not a deeplink).
			 */
			deeplink_format_type?: string;
			/**
			 * The source of the deeplink to be used in the Shopping Ads. Enum values: `NONE` (no deeplink), `CUSTOM` (custom deeplink: the deeplink you provided in the ad is used), `SHOPPING_ADS` (product deeplink: the deeplink you've provided for each product in the catalog is used).
			 */
			shopping_ads_deeplink_type?: string;
			/**
			 * A list of deeplink URL parameters. **Note**: Deeplink URL parameters are currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 *
			 * Items: An item of deeplink UTM params.
			 */
			deeplink_utm_params?: {
				/**
				 * The deeplink URL parameter.
				 */
				key?: string;
				/**
				 * The value of the deeplink URL parameter.
				 */
				value?: string;
			}[];
			/**
			 * In the Shopping Ads retargeting scenario, the fallback website type when the deeplink fails to be triggered. Enum values: `DEFAULT` (unset), `CUSTOM` (custom link: falls back to the web page link you provide), `SHOPPING_ADS` (product link: falls back to the web page link you've provided for each product in the catalog).
			 */
			shopping_ads_fallback_type?: string;
			/**
			 * Fallback Type. If the audience do not have the app installed, you can have them fall back to install the app, or to view a specific web page. Enum values: `APP_INSTALL` (the App Store or Google Play page for the promoted App that is specified through the `app_id` field at the ad group level), `WEBSITE` (the promoted web page that is specified through `landing_page_url`), `UNSET` (unset).
			 */
			fallback_type?: string;
			/**
			 * Dynamic destination strategy. Enum values: `DLP` (Dynamic Landing Page: different destinations, including a custom website or Instant Product Page, are displayed to each person based on their profile, behavior, and intent to maximize ad conversion), `UNSET` (unset).
			 */
			dynamic_destination?: string;
			/**
			 * The ID of the automatic message to use in a TikTok Direct Messaging Ad. Currently, the only supported automatic message type is welcome message.
			 */
			auto_message_id?: string;
			/**
			 * Whether to turn on the AIGC (Artificial Intelligence Generated Content) self-disclosure toggle to indicate the ad contains AI-generated content. After the toggle is turned on, your ad will carry an "Advertiser labeled as AI-generated" label when viewed in full. Enum values: `SELF_DISCLOSURE` (the toggle is turned on to declare that the ad contains AI-generated content), `NOT_DECLARED` (it is not declared that the ad contains AI-generated content).
			 */
			aigc_disclosure_type?: string;
			/**
			 * Type of disclaimer in the ad. Enum values: `TEXT_LINK` (clickable disclaimers), `TEXT_ONLY` (text-only disclaimers). **Note**: Disclaimers are currently an allowlist-only feature for advertisers not registered in Canada and America using auction ad objectives, and for all advertisers using Reach & Frequency ad objectives. If you would like to access it, please contact your TikTok representative.
			 */
			disclaimer_type?: string;
			/**
			 * The text-only disclaimer in the ad.
			 */
			disclaimer_text?: {
				/**
				 * The disclaimer text.
				 */
				text?: string;
			};
			/**
			 * The clickable disclaimer or clickable disclaimers in the ad.
			 *
			 * Items: An item of disclaimer clickable texts.
			 */
			disclaimer_clickable_texts?: {
				/**
				 * The disclaimer text.
				 */
				text?: string;
				/**
				 * The URL for the clickable disclaimer. When users tap each text, they will be redirected to the URL and see more disclaimer details.
				 */
				url?: string;
			}[];
			/**
			 * The pixel ID that is tracked. You can use this field to track offsite events that do not happen on the TikTok instant page.
			 */
			tracking_pixel_id?: number;
			/**
			 * The ID of the application that is tracked.
			 */
			tracking_app_id?: string;
			/**
			 * A list of Offline Event set IDs that are tracked. See [here](https://business-api.tiktok.com/portal/docs?id=1758051319816193) to learn more about how to create and manage Offline Event sets.
			 *
			 * Items: An item of tracking offline event set IDs.
			 */
			tracking_offline_event_set_ids?: string[];
			/**
			 * The ID of the message event set that is measured in the Instant Messaging Ad.
			 */
			tracking_message_event_set_id?: string;
			/**
			 * Whether Moat Viewability Verification is enabled for the ad. TikTok has partnered with Moat to launch viewability measurement for Brand Auction and Reach & Frequency In-feed ads purchased on TikTok for Business. **Note**: If you want to enable Moat Viewability Measurement for the ad, we recommend setting `viewability_postbid_partner` to `MOAT` instead of using `vast_moat_enabled`.
			 */
			vast_moat_enabled?: boolean;
			/**
			 * Post-bid third-party viewability measurement partner. Enum values: `UNSET`, `MOAT`, `DOUBLE_VERIFY`, `IAS`, `ZEFR`. **Note**: Post-bid third-party viewability measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 */
			viewability_postbid_partner?: string;
			/**
			 * The wrapped VAST URL used by the post-bid third-party partner to measure viewability. The value is null when `viewability_postbid_partner` is not `IAS`. **Note**: Post-bid third-party viewability measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 */
			viewability_vast_url?: string;
			/**
			 * Post-bid third-party brand safety measurement partner. Enum values: `UNSET`，`DOUBLE_VERIFY`, `IAS`, `ZEFR`. **Note**: Post-bid third-party brand safety measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 */
			brand_safety_postbid_partner?: string;
			/**
			 * The wrapped VAST URL used by the post-bid third-party partner to measure brand safety. The value is null when `brand_safety_postbid_partner` is not `IAS`. **Note**: Post-bid third-party brand safety measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.
			 */
			brand_safety_vast_url?: string;
			/**
			 * Default Impression Tracking URL.
			 */
			impression_tracking_url?: string;
			/**
			 * Click Tracking URL.
			 */
			click_tracking_url?: string;
			/**
			 * Playable material URL.
			 */
			playable_url?: string;
			/**
			 * Operation status. Enum values: `ENABLE` (the ad is enabled, in 'ON' status), `DISABLE` (the ad is disabled, in 'OFF' status), `FROZEN` (the ad is terminated and cannot be enabled).
			 */
			operation_status?: string;
			/**
			 * Ad status (Secondary status). For enum values, see [Enumeration-Ad Status - Secondary Status](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: This field is not returned in the sandbox environment because the ad is not actually delivered.
			 */
			secondary_status?: string;
			/**
			 * Creative type for Live Shopping Ads, Product Shopping Ads, App Pre-Registration, Automotive Ads for Inventory, or Automotive Ads for Models scenarios. Enum values: `SHOP_PDP` (Shop ads with a single product link), `SHOP_PLP` (Shop ads with 6-50 product links), `SHORT_VIDEO_LIVE` (short videos that direct traffic to live shopping room), `DIRECT_LIVE` (live shopping room; each campaign can have only one live shopping room), `PSA` (the product visuals will be used as ad creative), `CUSTOM_INSTANT_PAGE` (customized TikTok Instant Page).
			 */
			creative_type?: string;
			/**
			 * App name that is displayed in the ad.
			 */
			app_name?: string;
			/**
			 * The display name of landing page or pure exposure ad.
			 */
			display_name?: string;
			/**
			 * ID of the avatar image.
			 */
			avatar_icon_web_uri?: string;
			/**
			 * Avatar URL.
			 */
			profile_image_url?: string;
			/**
			 * Whether you grant displaying some of your ads in our TikTok For Business Creative Center. Only valid for non-US advertisers, the default value is `false`. **Note**: `creative_authorized` can only be used for video ads.
			 */
			creative_authorized?: boolean;
			/**
			 * Whether the ad is an automated ad or Smart Creative ad. Set to `True` for an automated ad or Smart Creative ad.
			 */
			is_aco?: boolean;
			/**
			 * Whether the campaign is a new structure (for the same campaign, the structure of campaign, adgroups and ads are the same)
			 */
			is_new_structure?: boolean;
			/**
			 * Conversion event for the ad group. See [Conversion events](https://business-api.tiktok.com/portal/docs?id=1739361474981889) for more.
			 */
			optimization_event?: string;
			/**
			 * Returned only for [TopView ads](https://business-api.tiktok.com/portal/docs/topview/v1.3), where this setting is configured at the ad level rather than the ad group level. Whether to disable sharing of the ad to third-party platforms. Supported values: `true`, `false`.
			 */
			share_disabled?: boolean;
			/**
			 * Returned only for [TopView ads](https://business-api.tiktok.com/portal/docs/topview/v1.3), where this setting is configured at the ad level rather than the ad group level. Whether to disable comments on the ad. Supported values: `true`, `false`.
			 */
			comment_disabled?: boolean;
			/**
			 * Returned only for [TopView ads](https://business-api.tiktok.com/portal/docs/topview/v1.3), where this setting is configured at the ad level rather than the ad group level. Whether to disable downloading videos from the ad. Supported values: `true`, `false`.
			 */
			video_download_disabled?: boolean;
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
 * List ads
 * Returns the ads of a TikTok ad account, with optional filters and paging.
 */
export async function listAds(
	this: EndpointFunctionThis,
	payload: {
		input: ListAdsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAdsOutput>> {
	const response = await this.endpointCaller<ListAdsOutput>(
		{
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'listAds',
		},
		payload,
	);
	return response;
}
