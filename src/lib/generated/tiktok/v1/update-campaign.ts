// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateCampaignInput = {
	/**
	 * Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.
	 */
	advertiser_id: string;
	/**
	 * ID of the campaign to update. Use the listCampaigns endpoint to find it.
	 */
	campaign_id: string;
	/**
	 * New campaign name. Maximum 512 characters (each Chinese or Japanese character counts as two). Emoji is not supported.
	 */
	campaign_name?: string;
	/**
	 * Special ad categories for housing, employment, or credit ads. Selecting a category limits the targeting options of the ad groups in the campaign. Special ad categories of an existing campaign can be removed, but not changed or newly enabled when they are currently disabled. To keep the current categories, send them again. An empty list removes all special ad categories, and omitting the field may also remove them. Generally available to advertisers registered in the US or Canada. See [Targeting requirements for ad groups in a campaign with special ad categories](https://business-api.tiktok.com/portal/docs?id=1739381236849665).
	 */
	special_industries?: '' | 'HOUSING' | 'EMPLOYMENT' | 'CREDIT';
	/**
	 * New campaign budget. It must be at least 105% of the current spend. See [Budget](https://business-api.tiktok.com/portal/docs?id=1739381246298114) for minimum budgets and budget modes.
	 */
	budget?: number;
	/**
	 * Purchase order (PO) number, used for invoice tracking and reconciliation.
	 */
	po_number?: string;
};

export type UpdateCampaignOutput = {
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
	 * Response data: the updated campaign.
	 */
	data?: {
		/**
		 * Advertiser ID.
		 */
		advertiser_id?: string;
		/**
		 * Campaign ID.
		 */
		campaign_id?: string;
		/**
		 * Time at which the campaign was created.
		 */
		create_time?: string;
		/**
		 * Time at which the campaign was Modified.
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
		 * Whether the campaign is an automated campaign type. Supported values: `true` (the campaign is either a Smart+ Campaign or a Smart Performance Web Campaign), `false` (the campaign is a standard campaign type). **Note**: If `is_smart_performance_campaign` is `true` and `objective_type` is `WEB_CONVERSIONS`, you can confirm whether the web campaign is a Smart+ Web Campaign or Smart Performance Web Campaign by checking the returned `spc_type` from [/campaign/spc/get/](https://business-api.tiktok.com/portal/docs?id=1767334299811842).
		 */
		is_smart_performance_campaign?: boolean;
		/**
		 * Campaign Type, which indicates the campaign is a regular campaign or iOS 14 campaign. Enum values: `REGULAR_CAMPAIGN`, `IOS14_CAMPAIGN`.
		 */
		campaign_type?: string;
		/**
		 * Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).
		 */
		campaign_automation_type?: string;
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
		 * When `objective_type` is specified as `RF_REACH`, this field shows whether the campaign has been set as a TikTok Pulse campaign. Enum values: `STANDARD` (Reach & Frequency campaign), `PULSE` (TikTok Pulse campaign).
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
		 * Special ad categories. Enum values: `HOUSING` (ads for real estate listings, homeowners insurance, mortgage loans or other related opportunities), `EMPLOYMENT` (ads for job offers, internship, professional certification programs or other related opportunities), `CREDIT` (ads for credit card offers, auto loans, long-term financing or other related opportunities).
		 *
		 * Items: An item of special industries.
		 */
		special_industries?: string[];
		/**
		 * Returned only for campaigns with Campaign Budget Optimization (CBO) enabled. Whether CBO is enabled. Enum values: `true` (enabled). For details about CBO, see [Campaign Budget Optimization](https://business-api.tiktok.com/portal/docs?id=1739381757818881).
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
		 * Campaign status (Secondary status).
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
	};
};

/**
 * Update a campaign
 * Updates the name, special ad categories, budget, or PO number of a TikTok campaign.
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
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'updateCampaign',
		},
		payload,
	);
	return response;
}
