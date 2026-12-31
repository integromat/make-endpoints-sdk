// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the TikTok API for Business (Marketing API), mirroring the "Make an API Call" module.\n\nThe base URL is `https://business-api.tiktok.com/open_api/`. Provide the remaining path, including the API version, in the URL parameter\n(e.g. `v1.3/user/info/`). Authentication is handled automatically via the app\'s connection (the `Access-Token` header).\n\n- GET requests take their parameters in the query string. Array and object values (`fields`, `filtering`) must be JSON-encoded strings, for example `filtering` = `{"campaign_ids":["1800000000000001"]}`.\n- On write requests (`POST`), send the header `Content-Type: application/json` and a JSON body.\n- TikTok reports errors as a non-zero `code` in the response body (often with HTTP 200). Such a response is returned as an error `[Code: {code}] {message}`; see [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n- Routes that return access tokens are blocked: when the URL contains `access_token` (case-insensitive), for example `v1.3/oauth2/access_token/` or `v1.3/oauth2/access_token/tip_sdk/create/`, `.../tip_sdk/renew/` and `.../tip_sdk/validate/`, no request is sent. The endpoint does not return an error; it returns only `body.message` ("Routes that return access tokens (oauth2/access_token) are not available in this endpoint.").\n\nRefer to the [TikTok API for Business reference](https://business-api.tiktok.com/portal/docs) for available\nendpoints, required parameters, and response schemas.\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: true,
		},
		inputSchema: {
			type: 'object',
			properties: {
				url: {
					type: 'string',
					description:
						'Enter the part of the URL that comes after `https://business-api.tiktok.com/open_api/`, including the API version. For example, `v1.3/user/info/`. Routes that return access tokens (a URL that contains `access_token`) are not available: no request is sent and only a message is returned.',
				},
				method: {
					type: 'string',
					description: 'The HTTP request method.',
					enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
				},
				headers: {
					type: 'array',
					description:
						"The HTTP request headers. You don't have to add authorization headers; we already did that for you.",
					items: {
						type: 'object',
						description: 'The HTTP request header.',
						properties: {
							key: { type: 'string', description: 'The HTTP request header key.' },
							value: {
								type: 'string',
								description: 'The HTTP request header value.',
							},
						},
						required: [],
					},
				},
				qs: {
					type: 'array',
					description: 'The HTTP request query parameters.',
					items: {
						type: 'object',
						description: 'The HTTP request query parameter.',
						properties: {
							key: {
								type: 'string',
								description: "The HTTP request query parameter's key.",
							},
							value: {
								type: 'string',
								description: "The HTTP request query parameter's value.",
							},
						},
						required: [],
					},
				},
				body: {
					description:
						'The HTTP request body. This input will be ignored if the HTTP request method is `GET`.',
				},
			},
			required: ['url', 'method'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				body: { description: 'The HTTP response body.' },
				headers: {
					type: 'object',
					description: 'The HTTP response headers.',
					properties: {},
					required: [],
					additionalProperties: true,
				},
				statusCode: { type: 'number', description: 'The HTTP response status code.' },
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'listAdGroups',
		label: 'List ad groups',
		description:
			'Returns the ad groups of a TikTok ad account, with optional filters and paging.',
		context:
			'---\nname: listAdGroups\ndescription: Returns the ad groups of a TikTok ad account, with optional filters and paging.\n---\n\nReturns ad groups of one TikTok ad account (`advertiser_id`). Get the advertiser ID with the listAdvertisers endpoint.\n\nWithout `filtering`, the API returns all ad groups that are not deleted. Use the `filtering` object to narrow the result, for example by IDs, name, status, objective, or creation time. To include deleted ad groups, filter `primary_status` by `STATUS_DELETE` or `STATUS_ALL`. Creation-time filters take `YYYY-MM-DD HH:MM:SS` in UTC.\n\nTo get one ad group, filter `adgroup_ids` by its ID. To get the ad groups of a campaign, filter `campaign_ids`.\n\n## Paging\n\nOne call returns one page. Use `page` (default `1`) and `page_size` (default `10`, maximum `1000`). The response contains `data.list` (the ad groups of this page) and `data.page_info` (`page`, `page_size`, `total_number`, `total_page`). Call again with the next `page` while `page` is lower than `total_page`.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\nTikTok expects `fields`, `exclude_field_types_in_response`, and `filtering` as JSON-encoded query-string values. The endpoint removes empty values from them (`stripEmpty`) and serializes the rest with `createJSON`. An empty value is not sent.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				filtering: {
					type: 'object',
					description:
						'Filters on the ad groups. When not set, all ad groups that are not deleted are returned.',
					properties: {
						campaign_ids: {
							type: 'array',
							description: 'List of campaign IDs. Max size: 100.',
							items: { type: 'string', description: 'A campaign ID.' },
							maxItems: 100,
						},
						adgroup_ids: {
							type: 'array',
							description: 'List of ad group IDs. Max size: 100.',
							items: { type: 'string', description: 'An ad group ID.' },
							maxItems: 100,
						},
						adgroup_name: { type: 'string', description: 'Ad group name.' },
						campaign_automation_type: {
							type: 'string',
							description:
								'Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).',
							default: '',
							enum: ['', 'MANUAL', 'SMART_PLUS', 'UPGRADED_SMART_PLUS'],
						},
						campaign_system_origins: {
							type: 'string',
							description:
								'The origins (sources) of the campaigns that the ad groups belong to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App), `TT_ADS_PLATFORM` (a non-Promote campaign created through the API or in TikTok Ads Manager). Default value: `["TT_ADS_PLATFORM"]`. Only the following settings can be retrieved for a Promote ad group: `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `create_time`, `budget`, `schedule_type`, `schedule_start_time`, `schedule_end_time`, `operation_status`, `secondary_status`. To learn more about the availability of and the supported filters for Promote ad groups, see [Promote campaigns](https://business-api.tiktok.com/portal/docs?id=1785880454546433).',
							default: '',
							enum: ['', 'PROMOTE', 'TT_ADS_PLATFORM'],
						},
						primary_status: {
							type: 'string',
							description:
								'Filter by primary status. Default: `STATUS_NOT_DELETE` (all statuses except deleted). Use `STATUS_ALL` to include deleted ad groups. See [Enumeration - Primary status](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
							default: '',
							enum: [
								'',
								'STATUS_DELETE',
								'STATUS_DELIVERY_OK',
								'STATUS_DISABLE',
								'STATUS_NOT_DELIVERY',
								'STATUS_TIME_DONE',
								'STATUS_RF_CLOSED',
								'STATUS_FROZEN',
								'STATUS_ALL',
								'STATUS_NOT_DELETE',
							],
						},
						secondary_status: {
							type: 'string',
							description:
								'Filter by ad group secondary status. See [Supported secondary statuses for a primary status](https://business-api.tiktok.com/portal/docs?id=1757239620352002) for the values that are valid with the `primary_status` you set. `ADGROUP_STATUS_REVIEW_PARTIALLY_APPROVED`, `ADGROUP_STATUS_TRANSCODING_FAIL`, `ADGROUP_STATUS_ASSET_AUTHORIZATION_LOST`, `ADGROUP_STATUS_ADGROUP_QUOTA_LIMIT` and `ADGROUP_STATUS_ADGROUP_PRE_ONLINE` can appear in the response but are not supported as filters by TikTok, so they are not offered.',
							default: '',
							enum: [
								'',
								'ADGROUP_STATUS_ALL',
								'ADGROUP_STATUS_NOT_DELETE',
								'ADGROUP_STATUS_DELETE',
								'ADGROUP_STATUS_CAMPAIGN_DELETE',
								'ADGROUP_STATUS_ADVERTISER_AUDIT_DENY',
								'ADGROUP_STATUS_ADVERTISER_AUDIT',
								'ADVERTISER_CONTRACT_PENDING',
								'ADVERTISER_ACCOUNT_PUNISH',
								'ADGROUP_STATUS_CAMPAIGN_EXCEED',
								'ADGROUP_STATUS_BUDGET_EXCEED',
								'ADGROUP_STATUS_BALANCE_EXCEED',
								'ADGROUP_STATUS_AUDIT_DENY',
								'ADGROUP_STATUS_REAUDIT',
								'ADGROUP_STATUS_AUDIT',
								'ADGROUP_STATUS_CREATE',
								'ADGROUP_STATUS_FROZEN',
								'ADGROUP_STATUS_NOT_START',
								'ADGROUP_STATUS_LIVE_NOT_START',
								'ADGROUP_STATUS_CAMPAIGN_DISABLE',
								'ADGROUP_STATUS_DISABLE',
								'ADGROUP_STATUS_SHADOW_ADGROUP_REAUDIT',
								'ADGROUP_STATUS_PIXEL_UNBIND',
								'ADGROUP_STATUS_PARTIAL_AUDIT_NO_DELIVERY',
								'ADGROUP_STATUS_PARTIAL_AUDIT_DELIVERY_OK',
								'ADGROUP_STATUS_INDUSTRY_QUALIFICATION_MISSING',
								'ADGROUP_STATUS_INDUSTRY_QUALIFICATION_EXPIRED',
								'ADGROUP_STATUS_INDUSTRY_QUALIFICATION_DENY',
								'ADGROUP_STATUS_IDENTITY_USED_BY_GMV_MAX_AD',
								'ADGROUP_STATUS_SEARCH_KEYWORDS_IN_REVIEW',
								'ADGROUP_STATUS_SEARCH_KEYWORDS_NOT_AVAILABLE',
								'ADGROUP_STATUS_SEARCH_KEYWORDS_PARTIAL_APPROVED',
								'ADGROUP_STATUS_DELIVERY_OK',
								'ADGROUP_STATUS_TIME_DONE',
								'ADGROUP_STATUS_RF_DEDUCTION_FAILED',
								'ADGROUP_STATUS_RF_NO_VALID_CREATIVE',
								'ADGROUP_STATUS_RF_CLOSED_OTHERS',
								'ADGROUP_STATUS_RF_SHORT_BALANCE',
								'ADGROUP_STATUS_RF_BOOKING',
								'ADGROUP_STATUS_RF_NO_DELIVERY_CREATIVE',
								'ADGROUP_STATUS_RF_SCHEDULE',
								'ADGROUP_STATUS_RF_TERMINATE',
								'ADGROUP_STATUS_RF_AD_AUDIT_DENY',
								'ADVERTISER_ACCOUNT_INVALID',
								'ADGROUP_STATUS_RF_ADGROUP_INVALID',
								'ADGROUP_STATUS_RF_WITHDRAW_ORDER',
								'ADGROUP_STATUS_RF_TIME_DONE',
								'ADGROUP_STATUS_PROMOTE_AD_NOT_APPROVED',
								'ADGROUP_STATUS_PROMOTE_WITHDRAW_ORDER',
							],
						},
						objective_type: {
							type: 'string',
							description:
								'Filter by advertising objective. See [Enumeration - Advertising objective](https://business-api.tiktok.com/portal/docs?id=1737174886619138). `RF_REACH` is an allowlisted objective (Reservation Reach & Frequency or TikTok Pulse); it is available only to allowlisted advertisers.',
							default: '',
							enum: [
								'',
								'APP_PROMOTION',
								'WEB_CONVERSIONS',
								'REACH',
								'BRAND_CONSIDERATION',
								'TRAFFIC',
								'VIDEO_VIEWS',
								'PRODUCT_SALES',
								'ENGAGEMENT',
								'LEAD_GENERATION',
								'RF_REACH',
								'TOPVIEW_REACH',
							],
						},
						buying_types: {
							type: 'string',
							description:
								'Filter by buying types. Enum values: `AUCTION` (Auction ads), `RESERVATION_RF` (Reservation Reach & Frequency ads and TikTok Pulse ads), `RESERVATION_TOP_VIEW` (Reservation TopView ads). Default value: `["AUCTION", "RESERVATION_RF"]`. To learn more about the availability of TopView ads in the API, see [TopView](https://business-api.tiktok.com/portal/docs?id=1804258360285186). **Note**: The enum value `RESERVATION_TOP_VIEW` cannot be combined with other values. To filter TopView ads, set this field to `["RESERVATION_TOP_VIEW"]`.',
							default: '',
							enum: ['', 'AUCTION', 'RESERVATION_RF', 'RESERVATION_TOP_VIEW'],
						},
						optimization_goal: {
							type: 'string',
							description:
								'Filter by optimization goal. See [Enumeration - Optimization goal](https://business-api.tiktok.com/portal/docs?id=1737174886619138#item-link-Optimization%20Goal).',
							default: '',
							enum: [
								'',
								'CLICK',
								'CONVERT',
								'INSTALL',
								'IN_APP_EVENT',
								'SHOW',
								'REACH',
								'LEAD_GENERATION',
								'LEADS',
								'WEBSITE_ENGAGEMENT',
								'CONVERSATION',
								'FOLLOWERS',
								'PAGE_VISIT',
								'VALUE',
								'AUTOMATIC_VALUE_OPTIMIZATION',
								'GMV',
								'PURCHASES',
								'INITIATE_CHECKOUTS',
								'MT_LIVE_ROOM',
								'PRODUCT_CLICK_IN_LIVE',
								'ENGAGED_VIEW',
								'ENGAGED_VIEW_FIFTEEN',
								'TRAFFIC_LANDING_PAGE_VIEW',
								'DESTINATION_VISIT',
								'PREFERRED_LEAD',
							],
						},
						promotion_type: {
							type: 'string',
							description:
								'The promotion type (optimization location) that you want to filter by. Enum values: `APP` (App), `WEBSITE` (Landing page), `INSTANT_FORM` (Instant Form), `LEAD_GEN_CLICK_TO_TT_DIRECT_MESSAGE` (TikTok direct message), `LEAD_GEN_CLICK_TO_SOCIAL_MEDIA_APP_MESSAGE` (Social media app), `LEAD_GEN_CLICK_TO_CALL` (Phone call). **Note**: This filter field is different from the `promotion_type` used for ad group creation, which is also returned in the response of this endpoint. `promotion_type` as filter is also supported in synchronous basic reports and synchronous DSA reports. See [Appendix-Mapping between different promotion types](https://business-api.tiktok.com/portal/docs?id=1758485431181314) to learn about how you can set this field to filter out certain promotion types that are used for ad group creation.',
							default: '',
							enum: [
								'',
								'APP',
								'WEBSITE',
								'INSTANT_FORM',
								'LEAD_GEN_CLICK_TO_TT_DIRECT_MESSAGE',
								'LEAD_GEN_CLICK_TO_SOCIAL_MEDIA_APP_MESSAGE',
								'LEAD_GEN_CLICK_TO_CALL',
							],
						},
						bid_strategy: {
							type: 'string',
							description: 'Filter by bidding strategy.',
							default: '',
							enum: [
								'',
								'BID_STRATEGY_COST_CAP',
								'BID_STRATEGY_BID_CAP',
								'BID_STRATEGY_MAX_CONVERSION',
								'BID_STRATEGY_LOWEST_COST',
							],
						},
						creative_material_mode: {
							type: 'string',
							description: 'Filter by the strategy used to deliver the creatives.',
							default: '',
							enum: ['', 'CUSTOM', 'SMART_CREATIVE'],
						},
						billing_events: {
							type: 'string',
							description:
								'Filter by billing events (the events you pay for). See [Enumeration - Billing event](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
							default: '',
							enum: ['', 'CPC', 'CPM', 'CPV', 'GD', 'OCPM'],
						},
						split_test_enabled: {
							type: 'boolean',
							description:
								'Filter by whether split test has been enabled for the ad group or not. `true`: Only get ad groups with enabled split test, `false`: Only get disabled ad groups. **Note**: If you do not specify this field, you will get all ad groups.',
						},
						creation_filter_start_time: {
							type: 'string',
							description:
								'Returns ad groups created later than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.',
						},
						creation_filter_end_time: {
							type: 'string',
							description:
								'Returns ad groups created earlier than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.',
						},
					},
					required: [],
				},
				fields: {
					type: 'string',
					description:
						'Fields of each ad group to return. When not specified, all fields are returned.',
					default: '',
					enum: [
						'',
						'advertiser_id',
						'campaign_id',
						'campaign_name',
						'campaign_system_origin',
						'campaign_automation_type',
						'is_smart_performance_campaign',
						'adgroup_id',
						'adgroup_name',
						'create_time',
						'modify_time',
						'shopping_ads_type',
						'identity_id',
						'identity_type',
						'identity_authorized_bc_id',
						'product_source',
						'catalog_id',
						'catalog_authorized_bc_id',
						'store_id',
						'store_authorized_bc_id',
						'promotion_type',
						'promotion_target_type',
						'messaging_app_type',
						'messaging_app_account_id',
						'phone_region_code',
						'phone_region_calling_code',
						'phone_number',
						'promotion_website_type',
						'app_id',
						'app_type',
						'app_download_url',
						'pixel_id',
						'optimization_event',
						'custom_conversion_id',
						'app_config',
						'deep_funnel_optimization_status',
						'deep_funnel_event_source',
						'deep_funnel_event_source_id',
						'deep_funnel_optimization_event',
						'placement_type',
						'placements',
						'tiktok_subplacements',
						'search_result_enabled',
						'automated_keywords_enabled',
						'search_keywords',
						'comment_disabled',
						'video_download_disabled',
						'share_disabled',
						'blocked_pangle_app_ids',
						'audience_type',
						'audience_rule',
						'auto_targeting_enabled',
						'shopping_ads_retargeting_type',
						'shopping_ads_retargeting_actions_days',
						'included_custom_actions',
						'excluded_custom_actions',
						'shopping_ads_retargeting_custom_audience_relation',
						'location_ids',
						'zipcode_ids',
						'languages',
						'gender',
						'age_groups',
						'spending_power',
						'household_income',
						'audience_ids',
						'smart_audience_enabled',
						'excluded_audience_ids',
						'interest_category_ids',
						'interest_keyword_ids',
						'purchase_intention_keyword_ids',
						'actions',
						'smart_interest_behavior_enabled',
						'included_pangle_audience_package_ids',
						'excluded_pangle_audience_package_ids',
						'operating_systems',
						'min_android_version',
						'ios14_targeting',
						'min_ios_version',
						'ios14_quota_type',
						'device_model_ids',
						'network_types',
						'carrier_ids',
						'isp_ids',
						'device_price_ranges',
						'targeting_expansion',
						'saved_audience_id',
						'contextual_tag_ids',
						'brand_safety_type',
						'brand_safety_partner',
						'inventory_filter_enabled',
						'category_exclusion_ids',
						'vertical_sensitivity_id',
						'budget_mode',
						'budget',
						'scheduled_budget',
						'schedule_type',
						'schedule_start_time',
						'schedule_end_time',
						'predict_impression',
						'topview_reach_range',
						'pre_discount_cpm',
						'cpm',
						'discount_type',
						'discount_amount',
						'discount_percentage',
						'pre_discount_budget',
						'schedule_infos',
						'delivery_mode',
						'dayparting',
						'optimization_goal',
						'secondary_optimization_event',
						'message_event_set_id',
						'frequency',
						'frequency_schedule',
						'bid_type',
						'bid_price',
						'conversion_bid_price',
						'deep_bid_type',
						'roas_bid',
						'vbo_window',
						'bid_display_mode',
						'deep_cpa_bid',
						'cpv_video_duration',
						'next_day_retention',
						'click_attribution_window',
						'engaged_view_attribution_window',
						'view_attribution_window',
						'attribution_event_count',
						'billing_event',
						'pacing',
						'operation_status',
						'secondary_status',
						'statistic_type',
						'is_hfss',
						'is_lhf_compliance',
						'creative_material_mode',
						'adgroup_app_profile_page_state',
						'feed_type',
						'rf_purchased_type',
						'purchased_impression',
						'purchased_reach',
						'rf_estimated_cpr',
						'rf_estimated_frequency',
						'split_test_group_id',
						'split_test_status',
						'is_new_structure',
						'skip_learning_phase',
						'conversion_window',
					],
				},
				exclude_field_types_in_response: {
					type: 'string',
					description:
						'Types of fields to remove from the response. `NULL_FIELD` removes fields with `null` values.',
					default: '',
					enum: ['', 'NULL_FIELD'],
				},
				page: {
					type: 'number',
					description:
						'Current page number. Default: `1`. Minimum: `1`. Use `data.page_info.total_page` from the response to know how many pages there are.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description:
						'Number of results per page. Default: `10`. Range: `1`-`1000`. When `filtering.buying_types` is `RESERVATION_TOP_VIEW`, the maximum is `100`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: ['advertiser_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description:
						'Response data: the ad groups of this page and the pagination information.',
					properties: {
						list: {
							type: 'array',
							description:
								'Data list. The returned fields are generated based on the `fields` field in the request parameters. If not specified in the request, all fields are returned by default.',
							items: {
								type: 'object',
								description: 'An ad group.',
								properties: {
									advertiser_id: {
										type: 'string',
										description: 'Advertiser ID.',
									},
									campaign_id: { type: 'string', description: 'Campaign ID.' },
									campaign_name: {
										type: 'string',
										description:
											'The name of the campaign that the ad group belongs to.',
									},
									campaign_system_origin: {
										type: 'string',
										description:
											'Returned for Promote ad groups only. Not returned for non-Promote ad groups. The origin (source) of the campaign that the ad group belongs to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App). Only the following settings can be retrieved for a Promote ad group (`campaign_system_origin` is `PROMOTE` at the campaign level): `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `create_time`, `budget`, `schedule_type`, `schedule_start_time`, `schedule_end_time`, `operation_status`, `secondary_status`.',
									},
									campaign_automation_type: {
										type: 'string',
										description:
											'Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).',
									},
									is_smart_performance_campaign: {
										type: 'boolean',
										description:
											'Whether the campaign is an automated campaign type. Supported values: `true` (the campaign is a legacy Smart+ Campaign), `false` (the campaign is a Manual Campaign or an Upgraded Smart+ Campaign). To determine whether a campaign is a Manual Campaign or an Upgraded Smart+ Campaign, check the returned `campaign_automation_type`: when it is `MANUAL`, the campaign is a Manual Campaign; when it is `UPGRADED_SMART_PLUS`, the campaign is an Upgraded Smart+ Campaign.',
									},
									adgroup_id: { type: 'string', description: 'Ad group ID.' },
									adgroup_name: { type: 'string', description: 'Ad group name.' },
									create_time: {
										type: 'string',
										description:
											'The time at which the ad group was created, in the format of `"YYYY-MM-DD HH:MM:SS"`. Example: `"2023-01-01 00:00:01"`.',
									},
									modify_time: {
										type: 'string',
										description:
											'The time at which the ad group was modified, in the format of `"YYYY-MM-DD HH:MM:SS"`. Example: `"2023-01-01 00:00:01"`.',
									},
									shopping_ads_type: {
										type: 'string',
										description:
											'Returned when `objective_type` at the campaign level is `PRODUCT_SALES`. Shopping ads type. Enum values: `VIDEO` (Video Shopping Ads), `LIVE` (Live Shopping Ads), `PRODUCT_SHOPPING_ADS` (Product Shopping Ads), `CATALOG_LISTING_ADS` (Catalog Listing Ads), `UNSET` (unset).',
									},
									identity_id: {
										type: 'string',
										description:
											'Returned when `shopping_ads_type` is `VIDEO` and `product_source` is `SHOWCASE` or `shopping_ads_type` is `LIVE`. Identity ID.',
									},
									identity_type: {
										type: 'string',
										description:
											'Returned when `shopping_ads_type` is `VIDEO` and `product_source` is `SHOWCASE` or `shopping_ads_type` is `LIVE`. Identity type. Enum values: `AUTH_CODE` (Authorized Post User), `TT_USER` (TikTok Business Account User), `BC_AUTH_TT` (the TikTok account that a Business Center is authorized to access). Returned when `objective_type` is `PRODUCT_SALES`. See [Identities](https://business-api.tiktok.com/portal/docs?id=1738958351620097) for details.',
									},
									identity_authorized_bc_id: {
										type: 'string',
										description:
											'Returned when `identity_type` is `BC_AUTH_TT`. ID of the Business Center that a TikTok Account User in Business Center identity is associated with.',
									},
									product_source: {
										type: 'string',
										description:
											'Returned for Video Shopping Ads and Product Shopping Ads. Product source where you want to get products for promotion. Enum values: `UNSET`, `CATALOG` (Catalog), `STORE` (TikTok Shop), `SHOWCASE` (TikTok Showcase).',
									},
									catalog_id: {
										type: 'string',
										description:
											'Returned in any of the following scenarios: `product_source` is `CATALOG` or `STORE`; `shopping_ads_type` is `LIVE` and this field is specified in the request. Catalog ID. **Note**: Starting June 30th, 2024, `catalog_id` will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` because the specified `catalog_id` will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them. If you update the existing ad groups, the existing `catalog_id`, if present for the ad groups, will no longer be returned.',
									},
									catalog_authorized_bc_id: {
										type: 'string',
										description:
											'Returned in any of the following scenarios: `shopping_ads_type` is `VIDEO` and `product_source` is `CATALOG` or `STORE`; `shopping_ads_type` is `LIVE` and this field is specified in the request. For catalogs in Business Center, this field returns the ID of the Business Center that a catalog belongs to. **Note**: Starting June 30th, 2024, `catalog_authorized_bc_id` will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` because the specified `catalog_authorized_bc_id` will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them.',
									},
									store_id: {
										type: 'string',
										description:
											'Returned in any of the following scenarios: `shopping_ads_type` is `VIDEO` and `product_source` is `STORE`; `shopping_ads_type` is `PRODUCT_SHOPPING_ADS` and `product_source` is `STORE`; `shopping_ads_type` is `LIVE` and this field is specified in the request. ID of the TikTok Shop.',
									},
									store_authorized_bc_id: {
										type: 'string',
										description:
											'Returned when `store_id` is passed. ID of the Business Center that is authorized to access the store (`store_id`).',
									},
									promotion_type: {
										type: 'string',
										description:
											"Promotion type (Optimization location). You can decide where you'd like to promote your products using this field. For value definitions, see [Enumeration - Promotion Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138).",
									},
									promotion_target_type: {
										type: 'string',
										description:
											'The promotion type for Lead Generation objective. Enum values: `INSTANT_PAGE` (Instant Form: a fast-loading in-app TikTok Instant Form to collect more leads), `EXTERNAL_WEBSITE` (Website Form: a landing page that has the Website Form, or the TikTok Instant Page that redirects to the website with the Website Form, to collect more leads), `UNSET` (unset).',
									},
									messaging_app_type: {
										type: 'string',
										description:
											'The type of instant messaging app or customized URL to use in the Instant Messaging Ad Group. Enum values: `MESSENGER` (Messenger), `WHATSAPP` (WhatsApp), `ZALO` (Zalo), `LINE` (Line), `IM_URL` (Instant Messaging URL).',
									},
									messaging_app_account_id: {
										type: 'string',
										description:
											'The ID of the instant messaging app account. When `messaging_app_type` is `MESSENGER`, this field represents the Facebook Page ID. When `messaging_app_type` is `LINE`, this field represents the LINE Business ID. When `messaging_app_type` is `WHATSAPP`, this field represents the WhatsApp phone number automatically populated based on the specified `phone_region_code`, `phone_region_calling_code`, and `phone_number`.',
									},
									phone_region_code: {
										type: 'string',
										description:
											'The region code for the WhatsApp or Zalo phone number. Example: `US`.',
									},
									phone_region_calling_code: {
										type: 'string',
										description:
											'The region calling code for the WhatsApp or Zalo phone number. Example: `+1`.',
									},
									phone_number: {
										type: 'string',
										description: 'The WhatsApp or Zalo phone number.',
									},
									promotion_website_type: {
										type: 'string',
										description:
											'TikTok Instant Page type in the ad group. Enum values: `UNSET` (TikTok Instant Page is not used), `TIKTOK_NATIVE_PAGE` (TikTok Instant Page is used).',
									},
									app_id: {
										type: 'string',
										description:
											'The App ID of the app to promote.You can get `app_id` by using the [/app/list/](https://business-api.tiktok.com/portal/docs?id=1740859313270786) endpoint.',
									},
									app_type: {
										type: 'string',
										description:
											'The type of the promoted app. Enum values: `APP_ANDROID` (Android), `APP_IOS` (iOS).',
									},
									app_download_url: {
										type: 'string',
										description: 'App download link.',
									},
									pixel_id: {
										type: 'string',
										description: 'Pixel ID. Only applicable for landing pages.',
									},
									optimization_event: {
										type: 'string',
										description:
											'Conversion event for the ad group. See [Conversion events](https://business-api.tiktok.com/portal/docs?id=1739361474981889) for more.',
									},
									custom_conversion_id: {
										type: 'string',
										description:
											'The ID of the Custom Conversion used in the ad group.',
									},
									app_config: {
										type: 'array',
										description:
											'Returned when `sales_destination` is `WEB_AND_APP` at the campaign level. Details of the app or apps to promote.',
										items: {
											type: 'object',
											description: 'An item of app config.',
											properties: {
												app_id: {
													type: 'string',
													description:
														'The App ID of the app to promote.',
												},
											},
											required: [],
										},
									},
									deep_funnel_optimization_status: {
										type: 'string',
										description:
											'The status of deep funnel optimization. With deep funnel optimization, you can select a secondary event alongside the primary optimization event, which can help improve campaign effectiveness. Enum values: `ON` (enabled), `OFF` (disabled).',
									},
									deep_funnel_event_source: {
										type: 'string',
										description:
											'Returned when `deep_funnel_optimization_status` is `ON`. The event source type. Enum values: `PIXEL` (Pixel), `OFFLINE` (Offline Event Set), `CRM` (CRM Event Set).',
									},
									deep_funnel_event_source_id: {
										type: 'string',
										description:
											'Returned when `deep_funnel_optimization_status` is `ON`. Event Source ID. When `deep_funnel_event_source` is `PIXEL`, this field represents a Pixel ID. When `deep_funnel_event_source` is `OFFLINE`, this field represents an Offline Event Set ID. When `deep_funnel_event_source` is `CRM`, this field represents a CRM Event Set ID.',
									},
									deep_funnel_optimization_event: {
										type: 'string',
										description:
											'Returned when `deep_funnel_optimization_status` is `ON`. Deep funnel optimization event. Example: `SHOPPING`.',
									},
									placement_type: {
										type: 'string',
										description:
											'The placement strategy that decides where your ads will be shown. Enum values: `PLACEMENT_TYPE_AUTOMATIC` (Automatic placement), `PLACEMENT_TYPE_NORMAL` (Select placement).',
									},
									placements: {
										type: 'array',
										description:
											'The apps where you want to deliver your ads. For enum values, see [Enumeration - Placement](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: If `placement_type` of the ad group is `PLACEMENT_TYPE_AUTOMATIC` (Automatic placement), the placements supported for your advertising objective will be returned for this field. For instance, if the actual supported placement is TikTok only, the returned value for this field will be `PLACEMENT_TIKTOK`.',
										items: {
											type: 'string',
											description: 'An item of placements.',
										},
									},
									tiktok_subplacements: {
										type: 'array',
										description:
											'The subplacements within TikTok for your ads, allowing you to choose where your ads will appear. Enum values: `IN_FEED` (In-feed: ads will be placed in the For You feed and might also be placed in Profile Page and Following feeds), `SEARCH_FEED` (Search feed), `TIKTOK_LITE` (TikTok Lite, a streamlined version of TikTok that features a smaller app size and faster video loading speed; currently available for Japan or South Korea as targeting locations), `LEMON8` (Lemon8, a community app for lifestyle content, focusing on real-life experiences, tips, guides, and product reviews).',
										items: {
											type: 'string',
											description: 'An item of tikTok subplacements.',
										},
									},
									search_result_enabled: {
										type: 'boolean',
										description:
											'Whether to include your ads in Search Ads, namely to show your ads to users when they search for your business on TikTok.',
									},
									automated_keywords_enabled: {
										type: 'boolean',
										description:
											'Whether to enable automated keywords and let the system automatically generate keywords after you add ads. This expands high-quality traffic to improve performance. View high-performing automated keywords in reporting. Supported values: `true`, `false`.',
									},
									search_keywords: {
										type: 'array',
										description:
											'Returned only for Search Ads Campaigns. A list of search keywords, that is, words or phrases that are used to match your ads with the terms people are searching for.',
										items: {
											type: 'object',
											description: 'An item of search keywords.',
											properties: {
												keyword: {
													type: 'string',
													description: 'The search keyword.',
												},
												match_type: {
													type: 'string',
													description:
														'The match type for the search keyword. Enum values: `PRECISE_WORD` (exact match: your ads will only show for user search queries that exactly match these keywords), `PHRASE_WORD` (phrase match: your ads will only show for these specific keywords if users search these keywords in the same order), `BROAD_WORD` (broad match: your ads will show for user search queries for any of the words you have included, even if the words are in a different order).',
												},
												keyword_bid_type: {
													type: 'string',
													description:
														'The bid type for the keyword and match type combination. Enum values: `FOLLOW_ADGROUP` (the ad group level bid, `bid_price`, is used as the `keyword_bid`), `CUSTOM` (the bid is customized via `keyword_bid`).',
												},
												keyword_bid: {
													type: 'number',
													description:
														'The bid price for the keyword and match type combination.',
												},
												audit_status: {
													type: 'string',
													description:
														'The review status of the search keyword. Enum values: `AUDITING` (the keyword is under review), `PASS` (the keyword has passed review and can be delivered), `REJECTED` (the keyword failed to pass the review and cannot be delivered).',
												},
												reject_info: {
													type: 'array',
													description:
														'Returned only when `audit_status` is `REJECTED`. Details about the rejection.',
													items: {
														type: 'object',
														description: 'An item of reject info.',
														properties: {
															forbidden_location: {
																type: 'string',
																description:
																	'The targeted region that failed the review. For enum values, see [Appendix - Location codes](https://business-api.tiktok.com/portal/docs?id=1737585867307010).',
															},
															reject_reasons: {
																type: 'array',
																description:
																	'List of rejection reasons.',
																items: {
																	type: 'object',
																	description:
																		'An item of reject reasons.',
																	properties: {
																		reason: {
																			type: 'string',
																			description:
																				'The rejection reason.',
																		},
																	},
																	required: [],
																},
															},
														},
														required: [],
													},
												},
											},
											required: [],
										},
									},
									comment_disabled: {
										type: 'boolean',
										description:
											'Whether to disable comments on ads in the ad group. Supported values: `true`, `false`.',
									},
									video_download_disabled: {
										type: 'boolean',
										description:
											'Whether to disable downloading videos from ads in the ad group. Supported values: `true`, `false`.',
									},
									share_disabled: {
										type: 'boolean',
										description:
											'Whether to disable sharing of ads in the ad group to third-party platforms. Supported values: `true`, `false`.',
									},
									blocked_pangle_app_ids: {
										type: 'array',
										description: 'Pangle app block list ID.',
										items: {
											type: 'string',
											description: 'An item of blocked Pangle app IDs.',
										},
									},
									audience_type: {
										type: 'string',
										description:
											'App retargeting audience type. For enum values, see [Enumeration - App Retargeting Audience Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
									},
									audience_rule: {
										description: 'Rules that specify your audience.',
									},
									auto_targeting_enabled: {
										type: 'boolean',
										description:
											'To be deprecated. Whether to enable automated targeting. **Note**: Starting June, 2024, you can no longer enable Automatic targeting or Targeting expansion for your ad groups. To ensure a smooth API integration, we recommend you migrate to [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).',
									},
									shopping_ads_retargeting_type: {
										type: 'string',
										description:
											"Returned when `shopping_ads_type` is `VIDEO` and `product_source` is `CATALOG`. The retargeting type of shopping ads. Enum values: `LAB1` (retargeting audiences who viewed products or added products to cart but didn't purchase products), `LAB2` (retargeting audiences who added products to cart but didn't purchase products), `LAB3` (retargeting audiences using custom combination), `OFF` (no retargeting), `RTA_RETARGETING` (retargeting for Realtime API, RTA).",
									},
									shopping_ads_retargeting_actions_days: {
										type: 'number',
										description:
											'The valid time range for the specified audience action. Audiences who have completed the specified action within the time range will be retargeted by the shopping ads. Value range: 1, 2, 3, 7, 14, 30, 60, 90, 180.',
									},
									included_custom_actions: {
										type: 'array',
										description:
											'The custom action that you want to use as "Include" conditions for filtering the shopping ads audiences to be retargeted.',
										items: {
											type: 'object',
											description: 'An item of included custom actions.',
											properties: {
												code: {
													type: 'string',
													description:
														'The custom action used to filter the audiences to be retargeted. Enum values: `VIEW_PRODUCT` (the audience viewed the product), `ADD_TO_CART` (the audience added the product to the cart), `PURCHASE` (the audience purchased the product).',
												},
												days: {
													type: 'number',
													description:
														'The time range used to filter the audiences that completed the specified action. Value range: [1,180].',
												},
											},
											required: [],
										},
									},
									excluded_custom_actions: {
										type: 'array',
										description:
											'The custom action that you want to use as "Exclude" conditions for filtering the shopping ads audiences to be retargeted.',
										items: {
											type: 'object',
											description: 'An item of excluded custom actions.',
											properties: {
												code: {
													type: 'string',
													description:
														'The custom action used to filter the audiences to be retargeted. Enum values: `VIEW_PRODUCT` (the audience viewed the product), `ADD_TO_CART` (the audience added the product to the cart), `PURCHASE` (the audience purchased the product).',
												},
												days: {
													type: 'number',
													description:
														"The time range used to filter the audiences that didn't complete the specified action. Value range: [1,180].",
												},
											},
											required: [],
										},
									},
									shopping_ads_retargeting_custom_audience_relation: {
										type: 'string',
										description:
											'The logical relation between the Video Shopping Ads (VSA) retargeting audience specified by `shopping_ads_retargeting_type` and the custom audience specified by `audience_ids`. Enum values: `OR` (the VSA retargeting audience and the custom audience are combined: the targeted audience consists of individuals who belong to either the VSA retargeting audience or the custom audience), `AND` (the VSA retargeting audience and the custom audience are intersected: the targeted audience consists of individuals who belong to both the VSA retargeting audience and the custom audience).',
									},
									location_ids: {
										type: 'array',
										description: 'IDs of the targeted locations.',
										items: {
											type: 'string',
											description: 'An item of location IDs.',
										},
									},
									zipcode_ids: {
										type: 'array',
										description:
											'Zip code IDs or postal code IDs of the targeted locations. **Note**: Zip code targeting is currently only supported for the US and postal code targeting is currently only supported for Canada, Brazil, Indonesia, Thailand, and Vietnam. To get information about zip code IDs or postal code IDs, you can only use [/tool/targeting/info/](https://business-api.tiktok.com/portal/docs?id=1761237001980929).',
										items: {
											type: 'string',
											description: 'An item of zipcode IDs.',
										},
									},
									languages: {
										type: 'array',
										description:
											'Codes of the languages that you want to target. For the list of languages codes supported, see [Enumeration - Language Code](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
										items: {
											type: 'string',
											description: 'An item of languages.',
										},
									},
									gender: {
										type: 'string',
										description:
											'Gender that you want to target. Enum values: `GENDER_FEMALE`,`GENDER_MALE`,`GENDER_UNLIMITED`',
									},
									age_groups: {
										type: 'array',
										description:
											'Age groups you want to target. For enum values, see [Enumeration - Age Group](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
										items: {
											type: 'string',
											description: 'An item of age groups.',
										},
									},
									spending_power: {
										type: 'string',
										description:
											'Spending power that you want to target. Enum values: `ALL`, `HIGH`. If it is set to `HIGH`, you can target high spending users who typically spend more on purchases on TikTok ads than average users.',
									},
									household_income: {
										type: 'array',
										description:
											'Household income that you want to target. Enum values: `TOP5` (Top 5% of ZIP codes), `TOP10` (Top 10% of ZIP codes), `TOP10_25` (Top 10% -25% of ZIP codes), `TOP25_50` (Top 25% - 50% of ZIP codes).',
										items: {
											type: 'string',
											description: 'An item of household income.',
										},
									},
									audience_ids: {
										type: 'array',
										description: 'A list of audience IDs.',
										items: {
											type: 'string',
											description: 'An item of audience IDs.',
										},
									},
									smart_audience_enabled: {
										type: 'boolean',
										description:
											'Whether Smart audience is turned on. Enum values: `true`, `false`. To learn more about Smart audience and how to turn on Smart audience, see [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).',
									},
									excluded_audience_ids: {
										type: 'array',
										description: 'A list of excluded audience ID.',
										items: {
											type: 'string',
											description: 'An item of excluded audience IDs.',
										},
									},
									interest_category_ids: {
										type: 'array',
										description:
											'IDs of general interest keywords that you want to use to target audiences.',
										items: {
											type: 'string',
											description: 'An item of interest category IDs.',
										},
									},
									interest_keyword_ids: {
										type: 'array',
										description:
											'IDs of additional interest keywords that you want to use to target audiences.',
										items: {
											type: 'string',
											description: 'An item of interest keyword IDs.',
										},
									},
									purchase_intention_keyword_ids: {
										type: 'array',
										description:
											'IDs of purchase intention categories that you want to use to target audiences with an interest in purchases related to a content category.',
										items: {
											type: 'string',
											description:
												'An item of purchase intention keyword IDs.',
										},
									},
									actions: {
										type: 'array',
										description:
											'A list of targeting behavioral category objects.',
										items: {
											type: 'object',
											description: 'An item of actions.',
											properties: {
												action_scene: {
													type: 'string',
													description:
														'The type of user behavior that you want to target. Enum values: `VIDEO_RELATED` (video interactions), `CREATOR_RELATED` (creator interactions), `HASHTAG_RELATED` (hashtag interactions).',
												},
												action_period: {
													type: 'number',
													description:
														'The time period to include behaviors from.',
												},
												video_user_actions: {
													type: 'array',
													description:
														'The specific user interactions that you want to target for the user behavior type. If `action_scene` is `VIDEO_RELATED`, the allowed values are `WATCHED_TO_END`, `LIKED`, `COMMENTED`, `SHARED`. If `action_scene` is `CREATOR_RELATED`, the allowed values are `FOLLOWING`, `VIEW_HOMEPAGE`. If `action_scene` is `HASHTAG_RELATED`, the allowed value is `VIEW_HASHTAG`.',
													items: {
														type: 'string',
														description:
															'An item of video user actions.',
													},
												},
												action_category_ids: {
													type: 'array',
													description:
														'IDs of the video interactions categories, creator interactions categories, hashtags, or hashtag bundles that you want to use to target audiences.',
													items: {
														type: 'string',
														description:
															'An item of action category IDs.',
													},
												},
											},
											required: [],
										},
									},
									smart_interest_behavior_enabled: {
										type: 'boolean',
										description:
											'Whether Smart interests & behaviors is turned on. Enum values: `true`, `false`. To learn more about Smart interests & behaviors and how to turn on Smart interests & behaviors, see [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).',
									},
									included_pangle_audience_package_ids: {
										type: 'array',
										description:
											'IDs of the Pangle audiences that you want to include. Valid only for Pangle placement. You can get audience IDs (`package_id`) by using the [/pangle_audience_package/get/](https://business-api.tiktok.com/portal/docs?id=1740040177229826) endpoint. You need to set `bind_type` to `INCLUDE`. Do not specify this field and `excluded_pangle_audience_package_ids` at the same time.',
										items: {
											type: 'string',
											description:
												'An item of included Pangle audience package IDs.',
										},
									},
									excluded_pangle_audience_package_ids: {
										type: 'array',
										description:
											'IDs of the Pangle audiences that you want to exclude. Valid only for Pangle placement. You can get audience IDs (`package_id`) by using the [/pangle_audience_package/get/](https://business-api.tiktok.com/portal/docs?id=1740040177229826) endpoint. You need to set `bind_type` to `EXCLUDE`. Do not specify this field and `included_pangle_audience_package_ids` at the same time.',
										items: {
											type: 'string',
											description:
												'An item of excluded Pangle audience package IDs.',
										},
									},
									operating_systems: {
										type: 'array',
										description:
											'Device operating systems that you want to target. Only one value is allowed. Enum: `ANDROID`, `IOS`',
										items: {
											type: 'string',
											description: 'An item of operating systems.',
										},
									},
									min_android_version: {
										type: 'string',
										description:
											'Minimum Android version. For enum values, see [Enumeration - Minimum Android Version](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
									},
									ios14_targeting: {
										type: 'string',
										description:
											'The iOS devices that you want to target. Enum values: `UNSET` (devices with iOS 14.4 or earlier versions), `IOS14_MINUS` (devices with iOS 14.0 or earlier versions, which are not affected by the iOS 14 privacy update), `IOS14_PLUS` (devices with iOS 14.5 or later versions, where the iOS 14 privacy update has been enforced; only supported for Dedicated Campaigns), `ALL` (devices with iOS 14.5 or later versions, where the iOS 14 privacy update has been enforced; only supported for iOS App Retargeting ads and iOS retargeting Video Shopping Ads with product source as catalog and optimization location as App).',
									},
									min_ios_version: {
										type: 'string',
										description:
											'Audience minimum ios version. For enum values, see [Enumeration - Minimum iOS Version](https://business-api.tiktok.com/portal/docs?id=1738308662898689).',
									},
									ios14_quota_type: {
										type: 'string',
										description:
											'Whether the campaign will be counted against the iOS 14 dedicated campaign quota. Enum: `OCCUPIED`, `UNOCCUPIED`. For non-R&F campaigns, when `ios14_targeting` is `IOS14_PLUS`, this field is automatically set to `OCCUPIED`.',
									},
									device_model_ids: {
										type: 'array',
										description:
											'List of device model IDs. For more details about device models, see [Device Models](https://business-api.tiktok.com/portal/docs?id=1737172880570369).',
										items: {
											type: 'string',
											description: 'An item of device model IDs.',
										},
									},
									network_types: {
										type: 'array',
										description:
											'Network types that you want to target. For enum values, see [Enumeration - Connection Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
										items: {
											type: 'string',
											description: 'An item of network types.',
										},
									},
									carrier_ids: {
										type: 'array',
										description:
											'Carriers that you want to target. A carrier is valid only when the `in_use` field for the carrier is `true`. For detailed information, see [get carriers](https://business-api.tiktok.com/portal/docs?id=1737168013095938).',
										items: {
											type: 'string',
											description: 'An item of carrier IDs.',
										},
									},
									isp_ids: {
										type: 'array',
										description:
											'IDs of the targeted Internet service providers.',
										items: {
											type: 'string',
											description: 'An item of ISP IDs.',
										},
									},
									device_price_ranges: {
										type: 'array',
										description:
											'Targeting device price range. 10000 means 1000+. The numbers must be in multiples of 50. **Important**: The upper limit you set will be added by 50 and the resulting new number will be used as the actual upper limit for device targeting. The actual upper limit is shown in the ad group settings in TikTok Ads Manager. If you set and get the price range of [0, 250], it actually means [0, 300].',
										items: {
											type: 'number',
											description: 'An item of device price ranges.',
										},
									},
									targeting_expansion: {
										type: 'object',
										description:
											'To be deprecated. Settings about targeting expansion. **Note**: Starting June, 2024, you can no longer enable Automatic targeting or Targeting expansion for your ad groups. To ensure a smooth API integration, we recommend you migrate to [Smart Targeting](https://business-api.tiktok.com/portal/docs?id=1783164662979586).',
										properties: {
											expansion_enabled: {
												type: 'boolean',
												description:
													'Whether to enable targeting expansion.',
											},
											expansion_types: {
												type: 'array',
												description:
													'The target audience types that you want to expand.',
												items: {
													type: 'string',
													description: 'An item of expansion types.',
												},
											},
										},
										required: [],
									},
									saved_audience_id: {
										type: 'string',
										description:
											'Returned when you have specified `saved_audience_id` when creating an ad group. Saved Audience ID.',
									},
									contextual_tag_ids: {
										type: 'array',
										description:
											'Contextual tag IDs. See [Contextual targeting](https://business-api.tiktok.com/portal/docs?id=1745292519923713) to learn more about how to use contextual targeting.',
										items: {
											type: 'string',
											description: 'An item of contextual tag IDs.',
										},
									},
									brand_safety_type: {
										type: 'string',
										description:
											"Brand safety type. Enum values: `NO_BRAND_SAFETY` (no brand safety solution is used; full inventory, which means your ads may appear next to some content featuring mature themes), `EXPANDED_INVENTORY` (TikTok's brand safety solution with expanded inventory: your ads will appear next to content where most inappropriate content has been removed, and that does not contain mature themes; in the next API version, `EXPANDED_INVENTORY` will replace `NO_BRAND_SAFETY` and will be the default brand safety option), `STANDARD_INVENTORY` (TikTok's brand safety solution with standard inventory: ads will appear next to content that is appropriate for most brands).",
									},
									brand_safety_partner: {
										type: 'string',
										description:
											'Brand safety partner. Available only when `brand_safety_type` is `THIRD_PARTY`. Enum values: `IAS`, `OPEN_SLATE` (the partner is named DoubleVerify on TikTok Ads Manager because the partner has been acquired by DoubleVerify). To get the countries and regions that your ads can be deployed to based on your brand safety settings, use the [/tool/region/](https://business-api.tiktok.com/portal/docs?id=1737189539571713) endpoint. You need to pass in the brand safety type and brand safety partner. **Note**: Pre-bid third-party brand safety solutions are currently allowlist-only features. If you would like to access them, please contact your TikTok representative.',
									},
									inventory_filter_enabled: {
										type: 'boolean',
										description:
											'Inventory filtering (filtering security videos, hides unsafe videos), valid only for the `PLACEMENT_TIKTOK` placement. Optional values are: true to filter, false not to filter.',
									},
									category_exclusion_ids: {
										type: 'array',
										description: 'Content exclusion category IDs.',
										items: {
											type: 'string',
											description: 'An item of category exclusion IDs.',
										},
									},
									vertical_sensitivity_id: {
										type: 'string',
										description: 'Vertical sensitivity category ID.',
									},
									budget_mode: {
										type: 'string',
										description:
											'Budget mode. If Campaign Budget Optimization is enabled, `BUDGET_MODE_INFINITE` will be returned. For more information about budget modes, see [Budget](https://business-api.tiktok.com/portal/docs?id=1739381246298114).',
									},
									budget: {
										type: 'number',
										description:
											'Ad group budget. Returns 0.0 when Campaign Budget Optimization (`budget_optimize_on`) is on. For TopView ad groups, this field represents the estimated ad group budget after applying any discount.',
									},
									scheduled_budget: {
										type: 'number',
										description:
											'Scheduled ad budget for next day. A value not equal to 0 means the scheduled budget is set and the value represents the budget; a value equals to 0 means the scheduled budget is not set.',
									},
									schedule_type: {
										type: 'string',
										description:
											'The schedule type can be either `SCHEDULE_START_END` or `SCHEDULE_FROM_NOW`. If you choose `SCHEDULE_START_END`, you need to specify a start time and an end time. If you choose `SCHEDULE_FROM_NOW`, you only need to specify a start time.',
									},
									schedule_start_time: {
										type: 'string',
										description:
											'Ad delivery start time (UTC+0), in the format of `YYYY-MM-DD HH:MM:SS`.',
									},
									schedule_end_time: {
										type: 'string',
										description:
											'Ad delivery end time (UTC+0), in the format of `YYYY-MM-DD HH:MM:SS`.',
									},
									predict_impression: {
										type: 'number',
										description:
											'Returned only for TopView ads. The estimated number of impressions counted in thousands. For example, a value of `1291` represents an estimated 1,291,000 impressions.',
									},
									topview_reach_range: {
										type: 'array',
										description:
											'Returned only for TopView ads. The estimated range of reach counted in thousands. For example, a value of `[342, 456]` represents an estimated reach of between 342,000 and 456,000 individuals. The estimated frequency range is impressions / reach. For example, if `predict_impression` is `1291` (representing 1,291,000) and `topview_reach_range` is `[342, 456]` (representing 342,000 to 456,000), the estimated frequency range will be 2.8 to 3.8.',
										items: {
											type: 'number',
											description: 'An item of topView reach range.',
										},
									},
									pre_discount_cpm: {
										type: 'number',
										description:
											'Returned only for TopView ads. The estimated cost per mille (CPM) before applying any budget discount. Example: 11.33.',
									},
									cpm: {
										type: 'number',
										description:
											'Returned only for TopView ads. The estimated cost per mille (CPM) after applying any budget discount. Example: 0.',
									},
									discount_type: {
										type: 'string',
										description:
											'Returned only for TopView ads. The type of discount applied to the budget. Enum values: `NO_DISCOUNT` (no discount applied), `BY_PERCENTAGE` (discount applied as a percentage), `BY_AMOUNT` (discount applied as a fixed amount).',
									},
									discount_amount: {
										type: 'number',
										description:
											'Returned only for TopView ads when `discount_type` is `BY_AMOUNT`. The fixed amount by which the budget is discounted. Example: 14615.8.',
									},
									discount_percentage: {
										type: 'number',
										description:
											'Returned only for TopView ads when `discount_type` is `BY_PERCENTAGE`. The percentage by which the budget is discounted.',
									},
									pre_discount_budget: {
										type: 'number',
										description:
											'Returned only for TopView ads. The budget amount before applying any discount. Example: 14616.',
									},
									schedule_infos: {
										type: 'array',
										description: 'Ad delivery information of R&F ad groups.',
										items: {
											type: 'object',
											description: 'An item of schedule infos.',
											properties: {
												schedules: {
													type: 'array',
													description:
														'The details of the scheduled delivery for the ad.',
													items: {
														type: 'object',
														description: 'An item of schedules.',
														properties: {
															start_time: {
																type: 'string',
																description:
																	'Ad delivery start time.',
															},
															end_time: {
																type: 'string',
																description:
																	'Ad delivery end time.',
															},
														},
														required: [],
													},
												},
												expected_orders: {
													type: 'array',
													description:
														'The delivery order for an ad within the ad group. For example, a value of `[1]` indicates that the ad will be delivered first.',
													items: {
														type: 'number',
														description: 'An item of expected orders.',
													},
												},
												is_draft: {
													type: 'boolean',
													description:
														'Whether the ad delivery information is in draft mode. If the value of this field is `true`, then the ad delivery information defined in `schedule_infos` has not been associated with any specific ads. To associate the ad delivery information with ads, pass the value of the returned `schedule_id` to the request parameter `schedule_id` in [/ad/create/](https://business-api.tiktok.com/portal/docs?id=1739953377508354). After you associate the ad delivery information with an ad, the value of this field will automatically be set to `false`, and the value of `schedule_id` will be the ID of the ad that you have associated the ad delivery information with.',
												},
												schedule_id: {
													type: 'string',
													description:
														'Schedule ID. You can associate a schedule ID with an ad through the `schedule_id` in the request of [/ad/create/](https://business-api.tiktok.com/portal/docs?id=1739953377508354). After you associate the `schedule_id` with an ad, the value of this field will set to the ID of the ad that you have associated the ad delivery information with, and `is_draft` will automatically be set to `false`.',
												},
											},
											required: [],
										},
									},
									delivery_mode: {
										type: 'string',
										description:
											'The strategy for sequencing and scheduling your ad delivery in a Reach & Frequency ad group. Enum values: `STANDARD` (standard delivery: your ads will be distributed evenly and are expected to achieve similar traffic size), `SCHEDULE` (scheduled delivery: specific time periods are set to deliver each ad in), `SEQUENCE` (sequenced delivery: a specific sequence is set to deliver your ads in), `VIEW_OPTIMIZE` (view optimized delivery: your ads are distributed to maximize the view-through rate, or VTR, with more impressions allocated to ads predicted to achieve higher VTR), `OPTIMIZE` (optimized delivery that delivers ads to achieve the best performance).',
									},
									dayparting: {
										type: 'string',
										description:
											'"Ad delivery arrangement, in the format of a string that consists of 48 x 7 characters. Each character is mapped to a 30-minute timeframe from Monday to Sunday. Each character can be set to either 0 or 1. 1 represents delivery in the 30-minute timeframe, and 0 stands for non-delivery in the 30-minute timeframe. The first character is mapped to 0:01-0:30 of Monday; The second character is mapped to 0:31-1:00 of Monday, and the last character represents 23:31-0:00 Sunday. **Note** Not specified, all-0, or all-1 are considered as full-time delivery.',
									},
									optimization_goal: {
										type: 'string',
										description:
											"The measurable results that you'd like to drive your ads with. For enum values, see [Enumeration - Optimization Goal](https://business-api.tiktok.com/portal/docs?id=1737174886619138).",
									},
									secondary_optimization_event: {
										type: 'string',
										description:
											'The secondary goal when `optimization_goal` is `INSTALL` or `VALUE`. For enum values, see [Conversion events - Secondary-goal events](https://business-api.tiktok.com/portal/docs?id=1739361474981889).',
									},
									message_event_set_id: {
										type: 'string',
										description:
											'The ID of the message event set to use in the Instant Messaging Ad Group.',
									},
									frequency: {
										type: 'number',
										description:
											'Frequency, together with `frequency_schedule`, controls how often people see your ad (only available for `REACH` ads). Both conditions must be met: 1 ≤ `frequency` ≤ 1000 and 1 ≤ `frequency_schedule` ≤ 30. For example, `frequency` = 2 & `frequency_schedule` = 3 means "show ads no more than twice every 3 day".',
									},
									frequency_schedule: {
										type: 'number',
										description:
											'Frequency_schedule, together with `frequency`, controls how often people see your ad (only available for `REACH` ads). See `frequency` fields for more.',
									},
									bid_type: {
										type: 'string',
										description:
											'Bidding strategy that determines how the system manages your cost per result, spends your budget, and how it delivers ads. See [Enumeration - Bidding Strategy](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
									},
									bid_price: {
										type: 'number',
										description:
											'Bid price. The average cost per result that you want to achieve (for Cost Cap bidding strategy).',
									},
									conversion_bid_price: {
										type: 'number',
										description:
											'Where you can set a target cost per conversion for oCPM(Optimized Cost per Mille).',
									},
									deep_bid_type: {
										type: 'string',
										description:
											'Bidding strategy for in-app events. For enum values and their descriptions, see [Enumeration - Deep-level Bidding Strategy](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
									},
									roas_bid: {
										type: 'number',
										description: 'ROAS goal for Value Optimization.',
									},
									vbo_window: {
										type: 'string',
										description:
											'The time window of the specified bidding strategy for [VBO IAA](https://business-api.tiktok.com/portal/docs?id=1739381743067137) (Value-Based Optimization for in-app advertising) or [VBO IAP](https://business-api.tiktok.com/portal/docs?id=1739381743067137) (Value-Based Optimization for in-app purchase). Enum values: `SEVEN_DAYS` (the first seven days, day 7), `ZERO_DAY` (the current day, day 0).',
									},
									bid_display_mode: {
										type: 'string',
										description: 'How you calculate and measure Cost per View.',
									},
									deep_cpa_bid: {
										type: 'number',
										description:
											"Specify bid price in this field after you've chosen a bidding strategy for in-app events, for example VO_MIN.",
									},
									cpv_video_duration: {
										type: 'string',
										description:
											'Optimized video playback duration. Optional values include: `SIX_SECONDS` (video playback 6 seconds) and `TWO_SECONDS` (video playback 2 seconds).',
									},
									next_day_retention: {
										type: 'number',
										description:
											'Day 2 retention ratio. Formula: `next_day_retention` = `conversion_bid_price`/`deep_cpa_bid`. Value range is (0,1]. Only valid when `placements` is `PLACEMENT_PANGLE` and `secondary_optimization_event` is `NEXT_DAY_OPEN`.',
									},
									click_attribution_window: {
										type: 'string',
										description:
											'Click-through window for the ad group. This attribution window is the time between when a person clicks your ad and then takes an action. Enum values: `OFF` (off), `ONE_DAY` (1-day click), `SEVEN_DAYS` (7-day click), `FOURTEEN_DAYS` (14-day click), `TWENTY_EIGHT_DAYS` (28-day click).',
									},
									engaged_view_attribution_window: {
										type: 'string',
										description:
											'Engaged view-through window for the ad group. This attribution window is the time after someone watches at least 6 seconds of your video ad that a conversion is counted. Enum values: `ONE_DAY` (1-day engaged view), `SEVEN_DAYS` (7-day engaged view).',
									},
									view_attribution_window: {
										type: 'string',
										description:
											'View-through window for the ad group. This attribution window is the time between when a person views your ad and then takes an action. Enum values: `OFF` (off), `ONE_DAY` (1-day view), `SEVEN_DAYS` (7-day view).',
									},
									attribution_event_count: {
										type: 'string',
										description:
											"Event count (Statistic type) for the ad group. The way that people's actions are counted after only viewing or clicking an ad. Enum values: `UNSET` (unset), `EVERY` (multiple events from someone are counted as separate conversions), `ONCE` (multiple events from someone are counted as 1 conversion).",
									},
									billing_event: {
										type: 'string',
										description:
											'Billing event. To learn about the enum values, see [Enumerations - Billing Event](https://business-api.tiktok.com/portal/docs?id=1737174886619138#item-link-Billing%20Event).',
									},
									pacing: {
										type: 'string',
										description:
											'You can choose between `PACING_MODE_SMOOTH` and `PACING_MODE_FAST`. For `PACING_MODE_SMOOTH`, the budget is allocated evenly within the scheduled time. `PACING_MODE_FAST` would consume budget and produce results as soon as possible. When Campaign Budget Optimization (`budget_optimize_on`) is on, your setting will be ignored and it will be set as `PACING_MODE_SMOOTH`. Otherwise, this field is required.',
									},
									operation_status: {
										type: 'string',
										description:
											"Operation status. Enum values: `ENABLE` (the ad group is enabled, in 'ON' status), `DISABLE` (the ad group is disabled, in 'OFF' status), `FROZEN` (the ad group is terminated and cannot be enabled).",
									},
									secondary_status: {
										type: 'string',
										description:
											'Ad group status（secondary status). For enum values, see [Enumeration - Ad Group Status - Secondary Status](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: This field is not returned in the sandbox environment because the ad group is not actually delivered.',
									},
									statistic_type: {
										type: 'string',
										description:
											'Conversion bid statistic type, bid for `EVERYTIME` (Each Purchase)/ `NONE` (Unique Purchase)',
									},
									is_hfss: {
										type: 'boolean',
										description:
											'Whether the promoted content is HFSS (High Fat, Salt, Sugar) Product/Brand. Supported values: `true`,`false`.',
									},
									is_lhf_compliance: {
										type: 'boolean',
										description:
											'Whether the promoted content complies with LHF (Less Healthy Foods) regulations. When `is_lhf_compliance` is `true`, you confirm that any food or drink products you advertise on TikTok in the UK comply with the [2024 Less Healthy Foods Regulations](https://www.legislation.gov.uk/uksi/2024/1266/made) and all other applicable laws. Supported values: `true`,`false`.',
									},
									creative_material_mode: {
										type: 'string',
										description:
											'The strategy that your creatives will be delivered. Enum values: `CUSTOM` (custom), `DYNAMIC` (Automated Creative Optimization), and `SMART_CREATIVE` (Smart Creative). For Upgraded Smart+ Ad Groups, this field will be null.',
									},
									adgroup_app_profile_page_state: {
										type: 'string',
										description:
											'Indicates whether the adgroup is using app profile page. Enum: `INVALID`, `UNSET`, `ON`, `OFF`.',
									},
									feed_type: {
										type: 'string',
										description:
											'Feed type option. Enum values: `STANDARD_FEED`, `TOP_FEED`.',
									},
									rf_purchased_type: {
										type: 'string',
										description:
											'Billing method of Reach & Frequency ad groups. For more details, see [Enumeration - Reach & Frequency Buy Type](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: For non-Reach & Frequency ads, the value of this field will always be null.',
									},
									purchased_impression: {
										type: 'number',
										description:
											'Impressions to be purchased. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.',
									},
									purchased_reach: {
										type: 'number',
										description:
											'Purchased user reach. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.',
									},
									rf_estimated_cpr: {
										type: 'number',
										description:
											'The estimated cost per mile reach. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.',
									},
									rf_estimated_frequency: {
										type: 'number',
										description:
											'The estimated show frequency. **Note**: For non-Reach & Frequency ads, the value of this field will always be null.',
									},
									split_test_group_id: {
										type: 'string',
										description:
											'Split test group ID. Returned if the ad group is part of a split test.',
									},
									split_test_status: {
										type: 'string',
										description:
											'Split test status. Returned if the ad group is part of a split test.',
									},
									is_new_structure: {
										type: 'boolean',
										description: 'Whether the campaign is a new structure.',
									},
									skip_learning_phase: {
										type: 'boolean',
										description: 'Whether to skip the learning stage.',
									},
									conversion_window: {
										type: 'string',
										description:
											'Deprecated. The time frame when you would like a conversion to happen after a user clicks on or views your ad. Your ad delivery will be optimized using the conversion data during the time frame you select. This setting will not impact your attribution data. For enum values, see [Enumeration - Conversion Window](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'Pagination information.',
							properties: {
								page: { type: 'number', description: 'Current page number.' },
								page_size: { type: 'number', description: 'Paging Size.' },
								total_number: {
									type: 'number',
									description: 'Total, the total number of eligible ad groups.',
								},
								total_page: { type: 'number', description: 'Total pages.' },
							},
							required: [],
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'listAds',
		label: 'List ads',
		description: 'Returns the ads of a TikTok ad account, with optional filters and paging.',
		context:
			'---\nname: listAds\ndescription: Returns the ads of a TikTok ad account, with optional filters and paging.\n---\n\nReturns ads of one TikTok ad account (`advertiser_id`). Get the advertiser ID with the listAdvertisers endpoint.\n\nWithout `filtering`, the API returns all ads that are not deleted. Use the `filtering` object to narrow the result, for example by IDs, name, status, objective, or creation time. To include deleted ads, filter `primary_status` by `STATUS_DELETE` or `STATUS_ALL`. Creation-time filters take `YYYY-MM-DD HH:MM:SS` in UTC.\n\nTo get one ad, filter `ad_ids` by its ID. To get the ads of an ad group, filter `adgroup_ids`. Use `modified_after` to get the ads changed since a point in time.\n\n## Paging\n\nOne call returns one page. Use `page` (default `1`) and `page_size` (default `10`, maximum `1000`). The response contains `data.list` (the ads of this page) and `data.page_info` (`page`, `page_size`, `total_number`, `total_page`). Call again with the next `page` while `page` is lower than `total_page`.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\nTikTok expects `fields`, `exclude_field_types_in_response`, and `filtering` as JSON-encoded query-string values. The endpoint removes empty values from them (`stripEmpty`) and serializes the rest with `createJSON`. An empty value is not sent.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				filtering: {
					type: 'object',
					description:
						'Filters on the ads. When not set, all ads that are not deleted are returned.',
					properties: {
						campaign_ids: {
							type: 'array',
							description: 'A list of Campaign IDs. Max size: 100.',
							items: { type: 'string', description: 'A campaign ID.' },
							maxItems: 100,
						},
						adgroup_ids: {
							type: 'array',
							description: 'A list of ad group IDs. Max size: 100.',
							items: { type: 'string', description: 'An ad group ID.' },
							maxItems: 100,
						},
						ad_ids: {
							type: 'array',
							description:
								'A list of Ad IDs. Max size: 100. Cannot be used together with `ad_ids_v2`.',
							items: { type: 'string', description: 'An ad ID.' },
							maxItems: 100,
						},
						ad_ids_v2: {
							type: 'array',
							description:
								'A list of v2 ad IDs. Cannot be used together with `ad_ids`. The types of ID you can filter include the ID of a Manual Ad and the ID of an Upgraded Smart+ Ad. To create Upgraded Smart+ Ads through API, use [Upgraded Smart+ Ads API](https://business-api.tiktok.com/portal/docs?id=1843301794874370). Max size: 100. **Note**: When you filter by the IDs of Upgraded Smart+ Ads, the response will only include the following parameters: `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `ad_id_v2`, `ad_name`, `campaign_automation_type`.',
							items: { type: 'string', description: 'A v2 ad ID.' },
							maxItems: 100,
						},
						campaign_automation_type: {
							type: 'string',
							description:
								'Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).',
							default: '',
							enum: ['', 'MANUAL', 'SMART_PLUS', 'UPGRADED_SMART_PLUS'],
						},
						campaign_system_origins: {
							type: 'string',
							description:
								'The origins (sources) of the campaigns that the ads belong to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App), `TT_ADS_PLATFORM` (a non-Promote campaign created through the API or in TikTok Ads Manager). Default value: `["TT_ADS_PLATFORM"]`. Only the following settings can be retrieved for a Promote ad: `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `ad_id`, `ad_name`, `create_time`, `operation_status`, `secondary_status`. To learn more about the availability of and the supported filters for Promote ads, see [Promote campaigns](https://business-api.tiktok.com/portal/docs?id=1785880454546433).',
							default: '',
							enum: ['', 'PROMOTE', 'TT_ADS_PLATFORM'],
						},
						primary_status: {
							type: 'string',
							description:
								'Filter by primary status. To include deleted ads, use `STATUS_DELETE` or `STATUS_ALL`. See [Enumeration - Primary status](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
							default: '',
							enum: [
								'',
								'STATUS_DELETE',
								'STATUS_DELIVERY_OK',
								'STATUS_DISABLE',
								'STATUS_NOT_DELIVERY',
								'STATUS_TIME_DONE',
								'STATUS_RF_CLOSED',
								'STATUS_FROZEN',
								'STATUS_ALL',
								'STATUS_NOT_DELETE',
							],
						},
						secondary_status: {
							type: 'string',
							description:
								'Filter by ad secondary status. See [Supported secondary statuses for a primary status](https://business-api.tiktok.com/portal/docs?id=1757239620352002) for the values that are valid with the `primary_status` you set. `AD_STATUS_REVIEW_PARTIALLY_APPROVED`, `AD_STATUS_TRANSCODING_FAIL`, `AD_STATUS_ADGROUP_ASSET_AUTHORIZATION_LOST`, `AD_STATUS_ASSET_AUTHORIZATION_LOST`, `AD_STATUS_AD_QUOTA_LIMIT` and `AD_STATUS_AD_PRE_ONLINE` can appear in the response but are not supported as filters by TikTok, so they are not offered.',
							default: '',
							enum: [
								'',
								'AD_STATUS_ALL',
								'AD_STATUS_NOT_DELETE',
								'AD_STATUS_CAMPAIGN_DELETE',
								'AD_STATUS_ADGROUP_DELETE',
								'AD_STATUS_DELETE',
								'AD_STATUS_ADVERTISER_AUDIT_DENY',
								'AD_STATUS_ADVERTISER_AUDIT',
								'ADVERTISER_CONTRACT_PENDING',
								'ADVERTISER_ACCOUNT_PUNISH',
								'AD_STATUS_BALANCE_EXCEED',
								'AD_STATUS_CAMPAIGN_EXCEED',
								'AD_STATUS_BUDGET_EXCEED',
								'AD_STATUS_AUDIT',
								'AD_STATUS_REAUDIT',
								'AD_STATUS_AUDIT_DENY',
								'AD_STATUS_ADGROUP_AUDIT_DENY',
								'AD_STATUS_ADGROUP_PARTIAL_AUDIT_NO_DELIVERY',
								'AD_STATUS_PARTIAL_AUDIT_DELIVERY_OK',
								'AD_STATUS_PARTIAL_AUDIT_NO_DELIVERY',
								'AD_STATUS_ADGROUP_INDUSTRY_QUALIFICATION_MISSING',
								'AD_STATUS_ADGROUP_INDUSTRY_QUALIFICATION_EXPIRED',
								'AD_STATUS_ADGROUP_INDUSTRY_QUALIFICATION_DENY',
								'AD_STATUS_MUSIC_AUTHORIZATION_MISSING',
								'AD_STAUS_PIXEL_UNBIND',
								'AD_STATUS_LIVE_OFFLINE',
								'AD_STATUS_NOT_START',
								'AD_STATUS_DONE',
								'AD_STATUS_CAMPAIGN_DISABLE',
								'AD_STATUS_ADGROUP_DISABLE',
								'ADGROUP_STATUS_FROZEN',
								'AD_STATUS_DISABLE',
								'AD_STATUS_DELIVERY_OK',
								'AD_STATUS_PROCESS_AUDIO',
								'AD_STATUS_PRODUCT_UNAVAILABLE',
								'AD_STATUS_ANCHOR_UNAVAILABLE',
								'AD_STATUS_NO_AUTHORIZATION_OF_SHOWCASE',
								'AD_STATUS_RF_ADGROUP_CLOSED',
								'AD_STATUS_PROMOTE_AD_OFFLINE_AUDIT',
								'AD_STATUS_PROMOTE_ADGROUP_CLOSED',
							],
						},
						objective_type: {
							type: 'string',
							description:
								'Filter by advertising objective. See [Enumeration - Advertising objective](https://business-api.tiktok.com/portal/docs?id=1737174886619138). `RF_REACH` is an allowlisted objective (Reservation Reach & Frequency or TikTok Pulse); it is available only to allowlisted advertisers.',
							default: '',
							enum: [
								'',
								'APP_PROMOTION',
								'WEB_CONVERSIONS',
								'REACH',
								'BRAND_CONSIDERATION',
								'TRAFFIC',
								'VIDEO_VIEWS',
								'PRODUCT_SALES',
								'ENGAGEMENT',
								'LEAD_GENERATION',
								'RF_REACH',
								'TOPVIEW_REACH',
							],
						},
						buying_types: {
							type: 'string',
							description:
								'Filter by buying types. Enum values: `AUCTION` (Auction ads), `RESERVATION_RF` (Reservation Reach & Frequency ads and TikTok Pulse ads), `RESERVATION_TOP_VIEW` (Reservation TopView ads). Default value: `["AUCTION", "RESERVATION_RF"]`. To learn more about the availability of TopView ads in the API, see [TopView](https://business-api.tiktok.com/portal/docs?id=1804258360285186). **Note**: The enum value `RESERVATION_TOP_VIEW` cannot be combined with other values. To filter TopView ads, set this field to `["RESERVATION_TOP_VIEW"]`.',
							default: '',
							enum: ['', 'AUCTION', 'RESERVATION_RF', 'RESERVATION_TOP_VIEW'],
						},
						optimization_goal: {
							type: 'string',
							description:
								'Filter by optimization goal. See [Enumeration - Optimization goal](https://business-api.tiktok.com/portal/docs?id=1737174886619138#item-link-Optimization%20Goal).',
							default: '',
							enum: [
								'',
								'CLICK',
								'CONVERT',
								'INSTALL',
								'IN_APP_EVENT',
								'SHOW',
								'REACH',
								'LEAD_GENERATION',
								'LEADS',
								'WEBSITE_ENGAGEMENT',
								'CONVERSATION',
								'FOLLOWERS',
								'PAGE_VISIT',
								'VALUE',
								'AUTOMATIC_VALUE_OPTIMIZATION',
								'GMV',
								'PURCHASES',
								'INITIATE_CHECKOUTS',
								'MT_LIVE_ROOM',
								'PRODUCT_CLICK_IN_LIVE',
								'ENGAGED_VIEW',
								'ENGAGED_VIEW_FIFTEEN',
								'TRAFFIC_LANDING_PAGE_VIEW',
								'DESTINATION_VISIT',
								'PREFERRED_LEAD',
							],
						},
						creative_material_mode: {
							type: 'string',
							description: 'Filter by the strategy used to deliver the creatives.',
							default: '',
							enum: ['', 'CUSTOM', 'DYNAMIC', 'SMART_CREATIVE'],
						},
						destination: {
							type: 'string',
							description:
								'The destination page type that you want to filter by. Enum values: `APP` (the download page for the promoted App in Google Play or Apple Store; the `promotion_type` for the corresponding ad group is set as `APP_ANDROID` or `APP_IOS`), `TIKTOK_INSTANT_PAGE` (TikTok Instant Pages, including Custom Page, Instant Form, App Profile Page, and Instant Product Page; the page ID, `page_id`, of a TikTok Instant Page is specified for the ad), `WEBSITE` (website page; a landing page URL, `landing_page_url`, is specified for the ad), `SOCIAL_MEDIA_APP` (social media URL; to learn about the ads where the destination can be set as social media URL, see [Create a Lead Generation ad with promotion type as instant messaging apps](https://business-api.tiktok.com/portal/docs?id=1774482999036930)), `PHONE_CALL` (phone number).',
							default: '',
							enum: [
								'',
								'APP',
								'TIKTOK_INSTANT_PAGE',
								'WEBSITE',
								'SOCIAL_MEDIA_APP',
								'PHONE_CALL',
							],
						},
						creation_filter_start_time: {
							type: 'string',
							description:
								'Returns ads created later than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.',
						},
						creation_filter_end_time: {
							type: 'string',
							description:
								'Returns ads created earlier than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.',
						},
						modified_after: {
							type: 'string',
							description:
								'Returns ads modified after this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.',
						},
					},
					required: [],
				},
				fields: {
					type: 'string',
					description:
						'Fields of each ad to return. When not specified, all fields are returned.',
					default: '',
					enum: [
						'',
						'advertiser_id',
						'campaign_id',
						'campaign_name',
						'campaign_automation_type',
						'campaign_system_origin',
						'adgroup_id',
						'adgroup_name',
						'smart_plus_ad_id',
						'ad_id',
						'ad_id_v2',
						'ad_name',
						'create_time',
						'modify_time',
						'identity_id',
						'identity_type',
						'identity_authorized_bc_id',
						'catalog_id',
						'product_specific_type',
						'item_group_ids',
						'product_set_id',
						'sku_ids',
						'vehicle_ids',
						'showcase_products',
						'ad_format',
						'vertical_video_strategy',
						'dynamic_format',
						'video_id',
						'image_ids',
						'carousel_image_index',
						'end_card_cta',
						'auto_disclaimer_types',
						'product_display_field_list',
						'music_id',
						'tiktok_item_id',
						'promotional_music_disabled',
						'item_duet_status',
						'item_stitch_status',
						'dark_post_status',
						'branded_content_disabled',
						'shopping_ads_video_package_id',
						'ad_text',
						'ad_texts',
						'call_to_action',
						'call_to_action_id',
						'card_id',
						'landing_page_url',
						'utm_params',
						'page_id',
						'cpp_url',
						'tiktok_page_category',
						'phone_region_code',
						'phone_region_calling_code',
						'phone_number',
						'creative_auto_enhancement_strategy_list',
						'deeplink',
						'deeplink_type',
						'deeplink_format_type',
						'shopping_ads_deeplink_type',
						'deeplink_utm_params',
						'shopping_ads_fallback_type',
						'fallback_type',
						'dynamic_destination',
						'auto_message_id',
						'aigc_disclosure_type',
						'disclaimer_type',
						'disclaimer_text',
						'disclaimer_clickable_texts',
						'tracking_pixel_id',
						'tracking_app_id',
						'tracking_offline_event_set_ids',
						'tracking_message_event_set_id',
						'vast_moat_enabled',
						'viewability_postbid_partner',
						'viewability_vast_url',
						'brand_safety_postbid_partner',
						'brand_safety_vast_url',
						'impression_tracking_url',
						'click_tracking_url',
						'playable_url',
						'operation_status',
						'secondary_status',
						'creative_type',
						'app_name',
						'display_name',
						'avatar_icon_web_uri',
						'profile_image_url',
						'creative_authorized',
						'is_aco',
						'is_new_structure',
						'optimization_event',
						'share_disabled',
						'comment_disabled',
						'video_download_disabled',
					],
				},
				exclude_field_types_in_response: {
					type: 'string',
					description:
						'Types of fields to remove from the response. `NULL_FIELD` removes fields with `null` values.',
					default: '',
					enum: ['', 'NULL_FIELD'],
				},
				page: {
					type: 'number',
					description:
						'Current page number. Default: `1`. Minimum: `1`. Use `data.page_info.total_page` from the response to know how many pages there are.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description: 'Number of results per page. Default: `10`. Range: `1`-`1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: ['advertiser_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description:
						'Response data: the ads of this page and the pagination information.',
					properties: {
						list: {
							type: 'array',
							description:
								'A List of ads. The returned fields are generated based on the `fields` specified in the request parameters. If not specified, all fields are returned by default.',
							items: {
								type: 'object',
								description: 'An ad.',
								properties: {
									advertiser_id: {
										type: 'string',
										description: 'Advertiser ID.',
									},
									campaign_id: { type: 'string', description: 'Campaign ID.' },
									campaign_name: {
										type: 'string',
										description: 'Campaign name.',
									},
									campaign_automation_type: {
										type: 'string',
										description:
											'Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type; the returned `ad_id_v2` is the ID of the Upgraded Smart+ Ad), `UPGRADED_SMART_PLUS_CREATIVE` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).',
									},
									campaign_system_origin: {
										type: 'string',
										description:
											'Returned for Promote ads only. Not returned for non-Promote ads. The origin (source) of the campaign that the ad belongs to. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App). Only the following settings can be retrieved for a Promote ad (`campaign_system_origin` is `PROMOTE` at the campaign level): `advertiser_id`, `campaign_id`, `campaign_name`, `adgroup_id`, `adgroup_name`, `ad_id`, `ad_name`, `create_time`, `operation_status`, `secondary_status`.',
									},
									adgroup_id: { type: 'string', description: 'Ad group ID.' },
									adgroup_name: { type: 'string', description: 'Ad group name.' },
									smart_plus_ad_id: {
										type: 'string',
										description:
											'Returned only when `campaign_automation_type` is `UPGRADED_SMART_PLUS_CREATIVE`. The ID of the Upgraded Smart+ Ad.',
									},
									ad_id: {
										type: 'string',
										description:
											'Ad ID. When `campaign_automation_type` is `MANUAL`, this field represents the ID of a Manual Ad. When `campaign_automation_type` is `SMART_PLUS`, this field represents the ID of an ad within a Smart+ Campaign. When `campaign_automation_type` is `UPGRADED_SMART_PLUS_CREATIVE`, this field represents the ID of a creative in the Upgraded Smart+ Ad.',
									},
									ad_id_v2: {
										type: 'string',
										description:
											'A v2 ad ID. When `campaign_automation_type` is `MANUAL`, this field represents the ID of a Manual Ad. When `campaign_automation_type` is `SMART_PLUS`, this field represents the ID of an ad within a Smart+ Campaign. When `campaign_automation_type` is `UPGRADED_SMART_PLUS`, this field represents the ID of an Upgraded Smart+ Ad.',
									},
									ad_name: { type: 'string', description: 'Ad name.' },
									create_time: {
										type: 'string',
										description:
											'Time at which the ad was created, in the format of `YYYY-MM-DD HH:MM:SS` (UTC time zone).',
									},
									modify_time: {
										type: 'string',
										description:
											'Time at which the ad was last modified, in the format of `YYYY-MM-DD HH:MM:SS` (UTC time zone).',
									},
									identity_id: {
										type: 'string',
										description:
											'Identity ID. If you are not using Spark Ads, `identity_id` and `identity_type` (`CUSTOMIZED_USER`) can be used for better management of ads information.',
									},
									identity_type: {
										type: 'string',
										description:
											'Identity type. Enum values: `CUSTOMIZED_USER`, `AUTH_CODE`, `TT_USER`, `BC_AUTH_TT`.',
									},
									identity_authorized_bc_id: {
										type: 'string',
										description:
											'ID of the Business Center that a TikTok Account User in Business Center identity is associated with. Returned when `identity_type` is `BC_AUTH_TT`.',
									},
									catalog_id: {
										type: 'string',
										description:
											'The catalog you choose for your ads. **Note**: Starting June 30th, 2024, this field will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` at the ad group level because the specified `catalog_id` will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them. If you update the existing ads, the existing `catalog_id`, if present for the ad, will no longer be returned.',
									},
									product_specific_type: {
										type: 'string',
										description:
											'Different dimensions to choose products. Enum values: `ALL` (TikTok dynamically chooses from all products), `PRODUCT_SET` (a product set is specified; TikTok will dynamically choose products from this set), `CUSTOMIZED_PRODUCTS` (a customized number of products is specified).',
									},
									item_group_ids: {
										type: 'array',
										description: 'Product SPU IDs.',
										items: {
											type: 'string',
											description: 'An item of item group IDs.',
										},
									},
									product_set_id: {
										type: 'string',
										description: 'The ID of the product set.',
									},
									sku_ids: {
										type: 'array',
										description: 'IDs of the SKUs.',
										items: {
											type: 'string',
											description: 'An item of SKU IDs.',
										},
									},
									vehicle_ids: {
										type: 'array',
										description: 'IDs of vehicles.',
										items: {
											type: 'string',
											description: 'An item of vehicle IDs.',
										},
									},
									showcase_products: {
										type: 'array',
										description:
											'The list of Showcase products that you use in your ad. See [Create Video Shopping Ads with products from Showcase](https://business-api.tiktok.com/portal/docs?id=1759232259360770) to learn more.',
										items: {
											type: 'object',
											description: 'An item of showcase products.',
											properties: {
												item_group_id: {
													type: 'string',
													description: 'SPU ID of the product.',
												},
												store_id: {
													type: 'string',
													description:
														'The ID of the store that the product (`item_group_id`) belongs to. Note that the only supported store type is TikTok Shop.',
												},
												catalog_id: {
													type: 'string',
													description:
														'The ID of the catalog that the product (`item_group_id`) belongs to. **Note**: Starting June 30th, 2024, this field will no longer be returned for newly created Shopping Ads where `product_source` is `STORE` at the ad group level because the specified `catalog_id` within the `showcase_products` object array will be ignored. Existing Shopping Ads where `product_source` is `STORE` will not be affected unless you update them. If you update the existing ads, the existing `catalog_id` within the `showcase_products` object array, if present for the ad, will no longer be returned.',
												},
											},
											required: [],
										},
									},
									ad_format: {
										type: 'string',
										description:
											'The ad format. Enum values: `SINGLE_IMAGE`, `SINGLE_VIDEO`, `LIVE_CONTENT`, `CAROUSEL_ADS` (non-VSA Carousel Ads), `CATALOG_CAROUSEL` (VSA Carousel Ads).',
									},
									vertical_video_strategy: {
										type: 'string',
										description:
											'The video type that you use for Product Sales scenarios. Enum values: `UNSET` (unset), `SINGLE_VIDEO` (single video), `CATALOG_VIDEOS` (catalog video using video templates), `CATALOG_UPLOADED_VIDEOS` (catalog video using uploaded videos), `LIVE_STREAM` (livestream video).',
									},
									dynamic_format: {
										type: 'string',
										description:
											'Dynamic format. Enum values: `UNSET` (unset), `DYNAMIC_CREATIVE` (smart creative: different videos, product cards and destinations are displayed to each person based on purchase intent, maximizing conversions).',
									},
									video_id: {
										type: 'string',
										description:
											'The video ID. If the ad is a Spark Ad created by pulling organic videos from linked Business Account, authorized posts, or authorized TikTok accounts in the Business Center, the value of this field will be null. You can get the the ID of a TikTok post via the `tiktok_item_id` field. To learn more about Spark Ads, see [Create Spark Ads](https://business-api.tiktok.com/portal/docs?id=1739470744631298).',
									},
									image_ids: {
										type: 'array',
										description: 'A list of image IDs.',
										items: {
											type: 'string',
											description: 'An item of image IDs.',
										},
									},
									carousel_image_index: {
										type: 'number',
										description:
											'The index that specifies the additional images to be used in the VSA Carousel ad. The number you set via this field represents the position of the product image within the additional image list (`additional_image_urls`) for each catalog product.',
									},
									end_card_cta: {
										type: 'string',
										description:
											'Call-to-action for the end card (`image_ids`) of an [Automotive Carousel Ad for Inventory](https://business-api.tiktok.com/portal/docs?id=1827752507854850#item-link-Ad%20format%20as%20Catalog%20Carousel) or [Automotive Carousel Ad for Models](https://business-api.tiktok.com/portal/docs?id=1829635758164994#item-link-Ad%20format%20as%20Catalog%20Carousel). Enum values: `SEARCH_INVENTORY` (search inventory, recommended), `LEARN_MORE` (learn more), `SHOP_NOW` (shop now), `SIGN_UP` (sign up), `CONTACT_US` (contact us), `BOOK_NOW` (book now), `READ_MORE` (read more), `VIEW_MORE` (view now), `ORDER_NOW` (order now).',
									},
									auto_disclaimer_types: {
										type: 'array',
										description:
											'The type of disclaimer to show in the [Automotive Carousel Ads for Models](https://business-api.tiktok.com/portal/docs?id=1829635758164994#item-link-Ad%20format%20as%20Catalog%20Carousel). Enum values: `EMISSION` (emission disclaimer), `DISCOUNT` (discount or offer disclaimer).',
										items: {
											type: 'string',
											description: 'An item of auto disclaimer types.',
										},
									},
									product_display_field_list: {
										type: 'array',
										description:
											'A list of product details to display in your [Automotive Carousel Ad for Inventory](https://business-api.tiktok.com/portal/docs?id=1827752507854850#item-link-Ad%20format%20as%20Catalog%20Carousel). Max size: 2. Enum values, each naming a field of vehicles: `DEALER_NAME` (`dealer_name`), `MAKE` (`make`), `MODEL` (`model`), `YEAR` (`year`), `MILEAGE` (`mileage`), `PRICE` (`price`), `SALE_PRICE` (`sale_price`), `EXTERIOR_COLOR` (`exterior_color`), `TRIM` (`trim`), `ADDRESS_CITY` (`city`).',
										items: {
											type: 'string',
											description: 'An item of product display field list.',
										},
									},
									music_id: {
										type: 'string',
										description:
											'The ID of the piece of music that is used in the TikTok Carousel Ad.',
									},
									tiktok_item_id: {
										type: 'string',
										description:
											'The ID of the TikTok post that is used as Spark Ad. To learn more about Spark Ads, see [Create Spark Ads](https://business-api.tiktok.com/portal/docs?id=1739470744631298). **Note**: This field is returned for Spark Ads created through [Spark Ads Pull](https://business-api.tiktok.com/portal/docs?id=1739470744631298#item-link-Spark%20Ads%20Pull), and for Spark Ads created through [Spark Ads Push](https://business-api.tiktok.com/portal/docs?id=1739470744631298#item-link-Spark%20Ads%20Push) that have passed ad reviews.',
									},
									promotional_music_disabled: {
										type: 'boolean',
										description:
											'Whether to disable the promotional use of the music in the Spark Ad post. The default value is `true`. If you want to allow dueting and stitching for the Spark Ad post, you need to set this field to `false`. This field is only valid for Spark Ad posts.',
									},
									item_duet_status: {
										type: 'string',
										description:
											'Whether to enable dueting for the Spark Ad post. This field is valid only when `promotional_music_disabled` is set to `false`. Enum values: `ENABLE`, `DISABLE`. This field is only valid for Spark Ad posts.',
									},
									item_stitch_status: {
										type: 'string',
										description:
											'Whether to enable stitching for the Spark Ad post. This field is valid only when `promotional_music_disabled` is set to `false`. Enum values: `ENABLE`, `DISABLE`. This field is only valid for Spark Ad posts.',
									},
									dark_post_status: {
										type: 'string',
										description:
											'Indicates whether the ad is a Spark Ads dark post. Enum value: `ON`, `OFF`.',
									},
									branded_content_disabled: {
										type: 'boolean',
										description:
											'Default is `false`. If `branded_content_disabled` is `true`, you cannot modify `dark_post_status`.',
									},
									shopping_ads_video_package_id: {
										type: 'string',
										description:
											'Catalog video template ID. Returned when the corresponding campaign `objective_type` is `PRODUCT_SALES`.',
									},
									ad_text: {
										type: 'string',
										description:
											'The ad text. It is shown to your audience as part of your ad creative, to deliver the message you intend to communicate to them.',
									},
									ad_texts: {
										type: 'array',
										description: 'A list of ad texts.',
										items: {
											type: 'string',
											description: 'An item of ad texts.',
										},
									},
									call_to_action: {
										type: 'string',
										description:
											'For call-to-action text, see [Enumeration - Call-to-action](https://business-api.tiktok.com/portal/docs?id=1737174886619138)',
									},
									call_to_action_id: {
										type: 'string',
										description:
											'The ID of the CTA portfolio that you want to use in your ads. A CTA portfolio is a group of auto-optimized CTAs. If both this field and `call_to_action` are specified, `call_to_action` will be ignored. For details about dynamic CTAs, see [CTA Recommendations - Dynamic CTAs](https://business-api.tiktok.com/portal/docs?id=1740307296329730).',
									},
									card_id: {
										type: 'string',
										description: 'Creative portfolio ID.',
									},
									landing_page_url: {
										type: 'string',
										description: 'Landing page URL.',
									},
									utm_params: {
										type: 'array',
										description:
											'Returned only in the following scenarios. Video Shopping Ads (VSA) for Catalog: at the campaign level, `objective_type` is set to `PRODUCT_SALES`; at the ad group level, `shopping_ads_type` is set to `VIDEO` (Video Shopping Ads), `product_source` is set to `CATALOG`, and `promotion_type` is set to `WEBSITE`, `APP_ANDROID`, or `APP_IOS`. Automotive Ads for Inventory (AIA) or [Automotive Ads for Models](https://business-api.tiktok.com/portal/docs?id=1829635758164994): at the campaign level, `objective_type` is set to `LEAD_GENERATION` and `catalog_enabled` is set to `true`; at the ad group level, `promotion_target_type` is set to `EXTERNAL_WEBSITE`. Other scenarios: at the campaign level, `objective_type` is set to `REACH`, `TRAFFIC`, `VIDEO_VIEWS`, `LEAD_GENERATION` (with `catalog_enabled` as `false`), `ENGAGEMENT`, `APP_PROMOTION` (with `app_promotion_type` as `APP_PREREGISTRATION`), `WEB_CONVERSIONS`, or `RF_REACH`. A list of URL parameters.',
										items: {
											type: 'object',
											description: 'An item of UTM params.',
											properties: {
												key: {
													type: 'string',
													description: 'The URL parameter.',
												},
												value: {
													type: 'string',
													description: 'The value of the URL parameter.',
												},
											},
											required: [],
										},
									},
									page_id: { type: 'number', description: 'Page ID.' },
									cpp_url: {
										type: 'string',
										description:
											'The Custom Product Page (CPP) URL. CPPs are product pages with customized screenshots, promotional text, and app previews that can be used to highlight specific content or features of the promoted app, or reach specific audiences.',
									},
									tiktok_page_category: {
										type: 'string',
										description:
											'The category of the TikTok pages that you want to promote. Enum values: `PROFILE_PAGE` (TikTok account profile page), `OTHER_TIKTOK_PAGE` (other TikTok pages, including Playlist Page, Hashtag Page, Music Page and Branded Effect Page), `TIKTOK_INSTANT_PAGE` (custom TikTok Instant Page).',
									},
									phone_region_code: {
										type: 'string',
										description:
											'Returned only when `promotion_type` is set to `LEAD_GEN_CLICK_TO_CALL` at the ad group level. The region code for the phone number that the audience can click on the ad to call. To learn about how to create a Lead Generation ad with promotion type as phone call, refer to [here](https://business-api.tiktok.com/portal/docs?id=1774482936048641). **Note**: Creating a Lead Generation ad with promotion type as phone call is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
									},
									phone_region_calling_code: {
										type: 'string',
										description:
											'Returned only when `promotion_type` is set to `LEAD_GEN_CLICK_TO_CALL` at the ad group level. The phone number that the audience can click on the ad to call. **Note**: Creating a Lead Generation ad with promotion type as phone call is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
									},
									phone_number: {
										type: 'string',
										description:
											'Returned only when `promotion_type` is set to `LEAD_GEN_CLICK_TO_CALL` at the ad group level. The phone number that the audience can click on the ad to call. **Note**: Creating a Lead Generation ad with promotion type as phone call is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
									},
									creative_auto_enhancement_strategy_list: {
										type: 'array',
										description:
											'The list of automatic enhancement strategies to apply to your ads. The enhancements you specified will be automatically applied in real-time as your campaign is delivered. Enum values: `VIDEO_QUALITY` (video quality: improves overall visual quality with increased resolution and clarity), `MUSIC_REFRESH` (music refresh: stays on-trend by swapping in music currently popular on TikTok), `IMAGE_QUALITY` (image quality: improves overall visual quality with increased resolution and clarity), `IMAGE_RESIZE` (resize: resizes your image to take advantage of full-screen capabilities).',
										items: {
											type: 'string',
											description:
												'An item of creative auto enhancement strategy list.',
										},
									},
									deeplink: {
										type: 'string',
										description:
											'The specific location where you want your audience to go if they have your app installed.',
									},
									deeplink_type: {
										type: 'string',
										description:
											'The deeplink type. Allowed values differ based on campaign objectives. Enum values: `NORMAL` (non-deferred deeplink), `DEFERRED_DEEPLINK` (deferred deeplink).',
									},
									deeplink_format_type: {
										type: 'string',
										description:
											'The format type of the deeplink. Enum values: `UNIVERSAL_OR_APP_LINK` (Apple’s universal link or Android App Link starting with `http://` or `https://`), `SCHEME_LINK` (custom URL scheme, in the format of `scheme://resource`; for instance, a custom URL scheme of WhatsApp follows the format `whatsapp://resource`), `NONE` (not a deeplink).',
									},
									shopping_ads_deeplink_type: {
										type: 'string',
										description:
											"The source of the deeplink to be used in the Shopping Ads. Enum values: `NONE` (no deeplink), `CUSTOM` (custom deeplink: the deeplink you provided in the ad is used), `SHOPPING_ADS` (product deeplink: the deeplink you've provided for each product in the catalog is used).",
									},
									deeplink_utm_params: {
										type: 'array',
										description:
											'A list of deeplink URL parameters. **Note**: Deeplink URL parameters are currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
										items: {
											type: 'object',
											description: 'An item of deeplink UTM params.',
											properties: {
												key: {
													type: 'string',
													description: 'The deeplink URL parameter.',
												},
												value: {
													type: 'string',
													description:
														'The value of the deeplink URL parameter.',
												},
											},
											required: [],
										},
									},
									shopping_ads_fallback_type: {
										type: 'string',
										description:
											"In the Shopping Ads retargeting scenario, the fallback website type when the deeplink fails to be triggered. Enum values: `DEFAULT` (unset), `CUSTOM` (custom link: falls back to the web page link you provide), `SHOPPING_ADS` (product link: falls back to the web page link you've provided for each product in the catalog).",
									},
									fallback_type: {
										type: 'string',
										description:
											'Fallback Type. If the audience do not have the app installed, you can have them fall back to install the app, or to view a specific web page. Enum values: `APP_INSTALL` (the App Store or Google Play page for the promoted App that is specified through the `app_id` field at the ad group level), `WEBSITE` (the promoted web page that is specified through `landing_page_url`), `UNSET` (unset).',
									},
									dynamic_destination: {
										type: 'string',
										description:
											'Dynamic destination strategy. Enum values: `DLP` (Dynamic Landing Page: different destinations, including a custom website or Instant Product Page, are displayed to each person based on their profile, behavior, and intent to maximize ad conversion), `UNSET` (unset).',
									},
									auto_message_id: {
										type: 'string',
										description:
											'The ID of the automatic message to use in a TikTok Direct Messaging Ad. Currently, the only supported automatic message type is welcome message.',
									},
									aigc_disclosure_type: {
										type: 'string',
										description:
											'Whether to turn on the AIGC (Artificial Intelligence Generated Content) self-disclosure toggle to indicate the ad contains AI-generated content. After the toggle is turned on, your ad will carry an "Advertiser labeled as AI-generated" label when viewed in full. Enum values: `SELF_DISCLOSURE` (the toggle is turned on to declare that the ad contains AI-generated content), `NOT_DECLARED` (it is not declared that the ad contains AI-generated content).',
									},
									disclaimer_type: {
										type: 'string',
										description:
											'Type of disclaimer in the ad. Enum values: `TEXT_LINK` (clickable disclaimers), `TEXT_ONLY` (text-only disclaimers). **Note**: Disclaimers are currently an allowlist-only feature for advertisers not registered in Canada and America using auction ad objectives, and for all advertisers using Reach & Frequency ad objectives. If you would like to access it, please contact your TikTok representative.',
									},
									disclaimer_text: {
										type: 'object',
										description: 'The text-only disclaimer in the ad.',
										properties: {
											text: {
												type: 'string',
												description: 'The disclaimer text.',
											},
										},
										required: [],
									},
									disclaimer_clickable_texts: {
										type: 'array',
										description:
											'The clickable disclaimer or clickable disclaimers in the ad.',
										items: {
											type: 'object',
											description: 'An item of disclaimer clickable texts.',
											properties: {
												text: {
													type: 'string',
													description: 'The disclaimer text.',
												},
												url: {
													type: 'string',
													description:
														'The URL for the clickable disclaimer. When users tap each text, they will be redirected to the URL and see more disclaimer details.',
												},
											},
											required: [],
										},
									},
									tracking_pixel_id: {
										type: 'number',
										description:
											'The pixel ID that is tracked. You can use this field to track offsite events that do not happen on the TikTok instant page.',
									},
									tracking_app_id: {
										type: 'string',
										description: 'The ID of the application that is tracked.',
									},
									tracking_offline_event_set_ids: {
										type: 'array',
										description:
											'A list of Offline Event set IDs that are tracked. See [here](https://business-api.tiktok.com/portal/docs?id=1758051319816193) to learn more about how to create and manage Offline Event sets.',
										items: {
											type: 'string',
											description:
												'An item of tracking offline event set IDs.',
										},
									},
									tracking_message_event_set_id: {
										type: 'string',
										description:
											'The ID of the message event set that is measured in the Instant Messaging Ad.',
									},
									vast_moat_enabled: {
										type: 'boolean',
										description:
											'Whether Moat Viewability Verification is enabled for the ad. TikTok has partnered with Moat to launch viewability measurement for Brand Auction and Reach & Frequency In-feed ads purchased on TikTok for Business. **Note**: If you want to enable Moat Viewability Measurement for the ad, we recommend setting `viewability_postbid_partner` to `MOAT` instead of using `vast_moat_enabled`.',
									},
									viewability_postbid_partner: {
										type: 'string',
										description:
											'Post-bid third-party viewability measurement partner. Enum values: `UNSET`, `MOAT`, `DOUBLE_VERIFY`, `IAS`, `ZEFR`. **Note**: Post-bid third-party viewability measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
									},
									viewability_vast_url: {
										type: 'string',
										description:
											'The wrapped VAST URL used by the post-bid third-party partner to measure viewability. The value is null when `viewability_postbid_partner` is not `IAS`. **Note**: Post-bid third-party viewability measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
									},
									brand_safety_postbid_partner: {
										type: 'string',
										description:
											'Post-bid third-party brand safety measurement partner. Enum values: `UNSET`，`DOUBLE_VERIFY`, `IAS`, `ZEFR`. **Note**: Post-bid third-party brand safety measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
									},
									brand_safety_vast_url: {
										type: 'string',
										description:
											'The wrapped VAST URL used by the post-bid third-party partner to measure brand safety. The value is null when `brand_safety_postbid_partner` is not `IAS`. **Note**: Post-bid third-party brand safety measurement is currently an allowlist-only feature. If you would like to access it, please contact your TikTok representative.',
									},
									impression_tracking_url: {
										type: 'string',
										description: 'Default Impression Tracking URL.',
									},
									click_tracking_url: {
										type: 'string',
										description: 'Click Tracking URL.',
									},
									playable_url: {
										type: 'string',
										description: 'Playable material URL.',
									},
									operation_status: {
										type: 'string',
										description:
											"Operation status. Enum values: `ENABLE` (the ad is enabled, in 'ON' status), `DISABLE` (the ad is disabled, in 'OFF' status), `FROZEN` (the ad is terminated and cannot be enabled).",
									},
									secondary_status: {
										type: 'string',
										description:
											'Ad status (Secondary status). For enum values, see [Enumeration-Ad Status - Secondary Status](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: This field is not returned in the sandbox environment because the ad is not actually delivered.',
									},
									creative_type: {
										type: 'string',
										description:
											'Creative type for Live Shopping Ads, Product Shopping Ads, App Pre-Registration, Automotive Ads for Inventory, or Automotive Ads for Models scenarios. Enum values: `SHOP_PDP` (Shop ads with a single product link), `SHOP_PLP` (Shop ads with 6-50 product links), `SHORT_VIDEO_LIVE` (short videos that direct traffic to live shopping room), `DIRECT_LIVE` (live shopping room; each campaign can have only one live shopping room), `PSA` (the product visuals will be used as ad creative), `CUSTOM_INSTANT_PAGE` (customized TikTok Instant Page).',
									},
									app_name: {
										type: 'string',
										description: 'App name that is displayed in the ad.',
									},
									display_name: {
										type: 'string',
										description:
											'The display name of landing page or pure exposure ad.',
									},
									avatar_icon_web_uri: {
										type: 'string',
										description: 'ID of the avatar image.',
									},
									profile_image_url: {
										type: 'string',
										description: 'Avatar URL.',
									},
									creative_authorized: {
										type: 'boolean',
										description:
											'Whether you grant displaying some of your ads in our TikTok For Business Creative Center. Only valid for non-US advertisers, the default value is `false`. **Note**: `creative_authorized` can only be used for video ads.',
									},
									is_aco: {
										type: 'boolean',
										description:
											'Whether the ad is an automated ad or Smart Creative ad. Set to `True` for an automated ad or Smart Creative ad.',
									},
									is_new_structure: {
										type: 'boolean',
										description:
											'Whether the campaign is a new structure (for the same campaign, the structure of campaign, adgroups and ads are the same)',
									},
									optimization_event: {
										type: 'string',
										description:
											'Conversion event for the ad group. See [Conversion events](https://business-api.tiktok.com/portal/docs?id=1739361474981889) for more.',
									},
									share_disabled: {
										type: 'boolean',
										description:
											'Returned only for [TopView ads](https://business-api.tiktok.com/portal/docs/topview/v1.3), where this setting is configured at the ad level rather than the ad group level. Whether to disable sharing of the ad to third-party platforms. Supported values: `true`, `false`.',
									},
									comment_disabled: {
										type: 'boolean',
										description:
											'Returned only for [TopView ads](https://business-api.tiktok.com/portal/docs/topview/v1.3), where this setting is configured at the ad level rather than the ad group level. Whether to disable comments on the ad. Supported values: `true`, `false`.',
									},
									video_download_disabled: {
										type: 'boolean',
										description:
											'Returned only for [TopView ads](https://business-api.tiktok.com/portal/docs/topview/v1.3), where this setting is configured at the ad level rather than the ad group level. Whether to disable downloading videos from the ad. Supported values: `true`, `false`.',
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'Pagination information.',
							properties: {
								page: { type: 'number', description: 'Current page number.' },
								page_size: { type: 'number', description: 'Paging size.' },
								total_number: {
									type: 'number',
									description: 'Total number of results.',
								},
								total_page: {
									type: 'number',
									description: 'Total pages of results.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'listAdvertisers',
		label: 'List advertisers',
		description:
			'Returns the TikTok ad accounts (advertisers) that the connection is authorized to access.',
		context:
			'---\nname: listAdvertisers\ndescription: Returns the TikTok ad accounts (advertisers) that the connection is authorized to access.\n---\n\nReturns the ad accounts (advertisers) that the user authorized for this connection. Use the returned `advertiser_id` as the `advertiser_id` input of the other endpoints of this app.\n\nThe endpoint takes no input. The TikTok API requires the developer app ID and secret for this call; the endpoint adds them from the connection, and they are not returned.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\n`app_id` and `secret` are taken from the connection and masked in the logs.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: { type: 'object', properties: {}, required: [] },
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description: 'Response data: the authorized ad accounts.',
					properties: {
						list: {
							type: 'array',
							description:
								'Ad accounts (advertisers) that the connection is authorized to access.',
							items: {
								type: 'object',
								description:
									'An ad account that the connection is authorized to access.',
								properties: {
									advertiser_id: {
										type: 'string',
										description: 'ID of the ad account (advertiser).',
									},
									advertiser_name: {
										type: 'string',
										description: 'Name of the ad account (advertiser).',
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'listCampaigns',
		label: 'List campaigns',
		description:
			'Returns the campaigns of a TikTok ad account, with optional filters and paging.',
		context:
			'---\nname: listCampaigns\ndescription: Returns the campaigns of a TikTok ad account, with optional filters and paging.\n---\n\nReturns campaigns of one TikTok ad account (`advertiser_id`). Get the advertiser ID with the listAdvertisers endpoint.\n\nWithout `filtering`, the API returns all campaigns that are not deleted. Use the `filtering` object to narrow the result, for example by IDs, name, status, objective, or creation time. To include deleted campaigns, filter `primary_status` by `STATUS_DELETE` or `STATUS_ALL`. Creation-time filters take `YYYY-MM-DD HH:MM:SS` in UTC.\n\nTo get one campaign, filter `campaign_ids` by its ID.\n\n## Paging\n\nOne call returns one page. Use `page` (default `1`) and `page_size` (default `10`, maximum `1000`). The response contains `data.list` (the campaigns of this page) and `data.page_info` (`page`, `page_size`, `total_number`, `total_page`). Call again with the next `page` while `page` is lower than `total_page`.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\nTikTok expects `fields`, `exclude_field_types_in_response`, and `filtering` as JSON-encoded query-string values. The endpoint removes empty values from them (`stripEmpty`) and serializes the rest with `createJSON`. An empty value is not sent.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				filtering: {
					type: 'object',
					description:
						'Filters on the campaigns. When not set, all campaigns that are not deleted are returned.',
					properties: {
						campaign_ids: {
							type: 'array',
							description: 'Filter by campaign IDs. Max size: 100.',
							items: { type: 'string', description: 'A campaign ID.' },
							maxItems: 100,
						},
						campaign_name: {
							type: 'string',
							description: 'Filter by campaign name. Fuzzy match is supported.',
						},
						campaign_automation_type: {
							type: 'string',
							description:
								'Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).',
							default: '',
							enum: ['', 'MANUAL', 'SMART_PLUS', 'UPGRADED_SMART_PLUS'],
						},
						campaign_system_origins: {
							type: 'string',
							description:
								'Filter by campaign origins (campaign sources). Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App), `TT_ADS_PLATFORM` (a non-Promote campaign created through the API or in TikTok Ads Manager). Default value: `["TT_ADS_PLATFORM"]`. Only the following settings can be retrieved for a Promote campaign: `advertiser_id`, `campaign_id`, `create_time`, `campaign_name`, `operation_status`, `secondary_status`. To learn more about the availability of and the supported filters for Promote campaigns, see [Promote campaigns](https://business-api.tiktok.com/portal/docs?id=1785880454546433).',
							default: '',
							enum: ['', 'PROMOTE', 'TT_ADS_PLATFORM'],
						},
						primary_status: {
							type: 'string',
							description:
								'Filter by primary status. To include deleted campaigns, use `STATUS_DELETE` or `STATUS_ALL`. Campaigns do not have the statuses `STATUS_TIME_DONE`, `STATUS_RF_CLOSED` and `STATUS_FROZEN` (they apply to R&F ad groups and ads), so they are not offered. See [Enumeration - Primary status](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
							default: '',
							enum: [
								'',
								'STATUS_DELETE',
								'STATUS_DELIVERY_OK',
								'STATUS_DISABLE',
								'STATUS_NOT_DELIVERY',
								'STATUS_ALL',
								'STATUS_NOT_DELETE',
							],
						},
						secondary_status: {
							type: 'string',
							description:
								'Filter by campaign secondary status. See [Supported secondary statuses for a primary status](https://business-api.tiktok.com/portal/docs?id=1757239620352002) for the values that are valid with the `primary_status` you set. `CAMPAIGN_STATUS_IDENTITY_USED_BY_GMV_MAX_AD` is not supported as a filter by this TikTok endpoint.',
							default: '',
							enum: [
								'',
								'CAMPAIGN_STATUS_DELETE',
								'CAMPAIGN_STATUS_ADVERTISER_AUDIT_DENY',
								'CAMPAIGN_STATUS_ADVERTISER_AUDIT',
								'ADVERTISER_CONTRACT_PENDING',
								'ADVERTISER_ACCOUNT_PUNISH',
								'CAMPAIGN_STATUS_BUDGET_EXCEED',
								'CAMPAIGN_STATUS_DISABLE',
								'CAMPAIGN_STATUS_AWAITING_RELEASE',
								'CAMPAIGN_STATUS_ENABLE',
								'CAMPAIGN_STATUS_ALL',
								'CAMPAIGN_STATUS_NOT_DELETE',
								'CAMPAIGN_STATUS_TTS_TT_ASSET_UNAVAILABLE',
								'CAMPAIGN_STATUS_TTS_TT_IDENTITY_UNAVAILABLE',
								'CAMPAIGN_STATUS_TIKTOK_SHOP_UNAVAILABLE',
								'CAMPAIGN_STATUS_REVIEW_DISAPPROVED',
								'CAMPAIGN_STATUS_AD_UNAVAILABLE',
								'CAMPAIGN_STATUS_PRODUCT_UNAVAILABLE',
								'CAMPAIGN_STATUS_LIVE_GMV_MAX_AUTHORIZATION_CANCEL',
								'CAMPAIGN_STATUS_PRODUCT_GMV_MAX_AUTHORIZATION_CANCEL',
								'CAMPAIGN_STATUS_IDENTITY_USED_BY_LIVE_GMV_MAX',
								'CAMPAIGN_STATUS_PRODUCT_USED_BY_PRODUCT_GMV_MAX',
							],
						},
						objective_type: {
							type: 'string',
							description:
								'Filter by advertising objective. See [Enumeration - Advertising objective](https://business-api.tiktok.com/portal/docs?id=1737174886619138). `RF_REACH` is an allowlisted objective (Reservation Reach & Frequency or TikTok Pulse); it is available only to allowlisted advertisers. `TOPVIEW_REACH` cannot be used as a filter on this endpoint; to filter TopView campaigns, use `buying_types` = `RESERVATION_TOP_VIEW` instead.',
							default: '',
							enum: [
								'',
								'APP_PROMOTION',
								'WEB_CONVERSIONS',
								'REACH',
								'BRAND_CONSIDERATION',
								'TRAFFIC',
								'VIDEO_VIEWS',
								'PRODUCT_SALES',
								'ENGAGEMENT',
								'LEAD_GENERATION',
								'RF_REACH',
							],
						},
						sales_destination: {
							type: 'string',
							description:
								'Sales destination, the destination where you want to drive your sales. Enum values: `TIKTOK_SHOP` (TikTok Shop: drive sales on your TikTok Shop), `WEBSITE` (website: drive sales on your website), `APP` (app: drive sales on your app, product catalog required), `WEB_AND_APP` (website and app: drive sales on both your website and your app).',
							default: '',
							enum: ['', 'TIKTOK_SHOP', 'WEBSITE', 'APP', 'WEB_AND_APP'],
						},
						buying_types: {
							type: 'string',
							description:
								'Filter by buying types. Enum values: `AUCTION` (Auction ads), `RESERVATION_RF` (Reservation Reach & Frequency ads and TikTok Pulse ads), `RESERVATION_TOP_VIEW` (Reservation TopView ads). Default value: `["AUCTION", "RESERVATION_RF"]`. To learn more about the availability of TopView ads in the API, see [TopView](https://business-api.tiktok.com/portal/docs?id=1804258360285186). **Note**: The enum value `RESERVATION_TOP_VIEW` cannot be combined with other values. To filter TopView ads, set this field to `["RESERVATION_TOP_VIEW"]`.',
							default: '',
							enum: ['', 'AUCTION', 'RESERVATION_RF', 'RESERVATION_TOP_VIEW'],
						},
						is_smart_performance_campaign: {
							type: 'boolean',
							description:
								'Filter by whether the campaign is an automated campaign type. Supported values: `true` (the campaign is either a Smart+ Campaign or a Smart Performance Web Campaign), `false` (the campaign is a standard campaign type). **Note**: If you do not specify this field, you will get all campaigns.',
						},
						creative_campaign_type: {
							type: 'string',
							description:
								'Filter by whether the campaign is a Smart+, Search Ads Campaign, or neither. Enum values: `SPC` (Smart+ Campaigns), `SEARCH_CAMPAIGN` (Search Ads Campaigns), `OTHER` (non-Smart+ non-Search Ads Campaigns). If you do not specify this field, you will get all campaigns.',
							default: '',
							enum: ['', 'SPC', 'SEARCH_CAMPAIGN', 'OTHER'],
						},
						split_test_enabled: {
							type: 'boolean',
							description:
								'Filter by whether split test has been enabled for the campaign or not. `true`: Only get campaigns with enabled split test, `false`: Only get disabled campaigns. **Note**: If you do not specify this field, you will get all campaigns.',
						},
						campaign_product_source: {
							type: 'string',
							description:
								'Filter by product source of the campaign. Enum values: `CATALOG` (Catalog), `STORE` (TikTok Shop, or TikTok Showcase). If you pass in this field, the results will only include campaigns with the Product Sales advertising objective (`objective_type` = `PRODUCT_SALES`). The `objective_type` filter, if specified at the same time, can only be set as `PRODUCT_SALES`.',
							default: '',
							enum: ['', 'CATALOG', 'STORE'],
						},
						optimization_goal: {
							type: 'string',
							description:
								'Filter by optimization goal. See [Enumeration - Optimization goal](https://business-api.tiktok.com/portal/docs?id=1737174886619138#item-link-Optimization%20Goal).',
							default: '',
							enum: [
								'',
								'CLICK',
								'CONVERT',
								'INSTALL',
								'IN_APP_EVENT',
								'SHOW',
								'REACH',
								'LEAD_GENERATION',
								'LEADS',
								'WEBSITE_ENGAGEMENT',
								'CONVERSATION',
								'FOLLOWERS',
								'PAGE_VISIT',
								'VALUE',
								'AUTOMATIC_VALUE_OPTIMIZATION',
								'GMV',
								'PURCHASES',
								'INITIATE_CHECKOUTS',
								'MT_LIVE_ROOM',
								'PRODUCT_CLICK_IN_LIVE',
								'ENGAGED_VIEW',
								'ENGAGED_VIEW_FIFTEEN',
								'TRAFFIC_LANDING_PAGE_VIEW',
								'DESTINATION_VISIT',
								'PREFERRED_LEAD',
							],
						},
						campaign_type: {
							type: 'string',
							description:
								'Filter regular campaigns or iOS 14 (Dedicated) campaigns.',
							default: '',
							enum: ['', 'REGULAR_CAMPAIGN', 'IOS14_CAMPAIGN'],
						},
						creation_filter_start_time: {
							type: 'string',
							description:
								'Returns campaigns created later than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.',
						},
						creation_filter_end_time: {
							type: 'string',
							description:
								'Returns campaigns created earlier than this time. Format: `YYYY-MM-DD HH:MM:SS` (UTC), for example `2026-01-31 08:00:00`. A time range within 6 months is recommended.',
						},
					},
					required: [],
				},
				fields: {
					type: 'string',
					description:
						'Fields of each campaign to return. When not specified, all fields are returned.',
					default: '',
					enum: [
						'',
						'advertiser_id',
						'campaign_id',
						'campaign_system_origin',
						'create_time',
						'modify_time',
						'objective_type',
						'app_promotion_type',
						'virtual_objective_type',
						'sales_destination',
						'is_search_campaign',
						'campaign_automation_type',
						'is_smart_performance_campaign',
						'campaign_type',
						'app_id',
						'is_advanced_dedicated_campaign',
						'disable_skan_campaign',
						'bid_align_type',
						'campaign_app_profile_page_state',
						'rf_campaign_type',
						'campaign_product_source',
						'catalog_enabled',
						'campaign_name',
						'special_industries',
						'budget_optimize_on',
						'bid_type',
						'deep_bid_type',
						'roas_bid',
						'optimization_goal',
						'budget_mode',
						'budget',
						'rta_id',
						'rta_bid_enabled',
						'rta_product_selection_enabled',
						'operation_status',
						'secondary_status',
						'postback_window_mode',
						'is_new_structure',
						'objective',
						'po_number',
					],
				},
				exclude_field_types_in_response: {
					type: 'string',
					description:
						'Types of fields to remove from the response. `NULL_FIELD` removes fields with `null` values.',
					default: '',
					enum: ['', 'NULL_FIELD'],
				},
				page: {
					type: 'number',
					description:
						'Current page number. Default: `1`. Minimum: `1`. Use `data.page_info.total_page` from the response to know how many pages there are.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description: 'Number of results per page. Default: `10`. Range: `1`-`1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: ['advertiser_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description:
						'Response data: the campaigns of this page and the pagination information.',
					properties: {
						list: {
							type: 'array',
							description:
								'A list of campaigns. The returned fields are generated based on the `fields` specified in the request parameters. All fields are returned by default.',
							items: {
								type: 'object',
								description: 'A campaign.',
								properties: {
									advertiser_id: {
										type: 'string',
										description: 'Advertiser ID.',
									},
									campaign_id: { type: 'string', description: 'Campaign ID.' },
									campaign_system_origin: {
										type: 'string',
										description:
											'Returned for Promote campaigns only. Not returned for non-Promote campaigns. The origin (source) of the campaign. Enum values: `PROMOTE` (a Promote campaign created through the TikTok mobile App). Only the following settings can be retrieved for a Promote campaign (`campaign_system_origin` is `PROMOTE`): `advertiser_id`, `campaign_id`, `create_time`, `campaign_name`, `operation_status`, `secondary_status`.',
									},
									create_time: {
										type: 'string',
										description: 'Time at which the campaign was created.',
									},
									modify_time: {
										type: 'string',
										description: 'Time at which the campaign was modified.',
									},
									objective_type: {
										type: 'string',
										description:
											'Advertising objective. For enum values, see [Enumeration-Advertising Objectives](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
									},
									app_promotion_type: {
										type: 'string',
										description:
											'App promotion type. Enum values: `APP_INSTALL` (app install: get new users to install your app), `APP_RETARGETING` (app retargeting: re-engage existing users to take action in your app), `APP_PREREGISTRATION` (app pre-registration: get new users to pre-register before your app launches), `APP_POSTS_PROMOTION` (app posts promotion: promote TikTok posts to increase app awareness and measure conversions). **Note**: Currently, creating App posts promotion campaigns via API is not supported. You can only update or retrieve such campaigns via API.',
									},
									virtual_objective_type: {
										type: 'string',
										description:
											'The new objective type. Enum value: `SALES`. Use this field to create a campaign with the Sales objective, the combined objective for Website Conversions and Product Sales objectives. Learn more about the Sales objective.',
									},
									sales_destination: {
										type: 'string',
										description:
											'Sales destination, the destination where you want to drive your sales. Enum values: `TIKTOK_SHOP` (TikTok Shop: drive sales on your TikTok Shop), `WEBSITE` (website: drive sales on your website), `APP` (app: drive sales on your app, product catalog required), `WEB_AND_APP` (website and app: drive sales on both your website and your app).',
									},
									is_search_campaign: {
										type: 'boolean',
										description:
											"Whether the campaign is a Search Ads Campaign. With Search Ads Campaigns, you can select keywords and serve ads within TikTok's search result page. Supported values: `true`, `false`.",
									},
									campaign_automation_type: {
										type: 'string',
										description:
											'Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).',
									},
									is_smart_performance_campaign: {
										type: 'boolean',
										description:
											'Whether the campaign is an automated campaign type. Supported values: `true` (the campaign is a legacy Smart+ Campaign), `false` (the campaign is a Manual Campaign or an Upgraded Smart+ Campaign). To determine whether a campaign is a Manual Campaign or an Upgraded Smart+ Campaign, check the returned `campaign_automation_type`: when it is `MANUAL`, the campaign is a Manual Campaign; when it is `UPGRADED_SMART_PLUS`, the campaign is an Upgraded Smart+ Campaign.',
									},
									campaign_type: {
										type: 'string',
										description:
											'Campaign Type, indicates the campaign is a regular campaign or iOS 14 campaign. Enum values: `REGULAR_CAMPAIGN`, `IOS14_CAMPAIGN`.',
									},
									app_id: {
										type: 'string',
										description:
											'The Application ID of the promoted app. You can get `app_id` by using the [/app/list/](https://business-api.tiktok.com/portal/docs?id=1740859313270786) endpoint.',
									},
									is_advanced_dedicated_campaign: {
										type: 'boolean',
										description:
											'Whether the campaign is an Advanced Dedicated Campaign. Advanced Dedicated Campaigns leverage advanced delivery models that benefit from real-time signals. Enum values: `true`, `false`.',
									},
									disable_skan_campaign: {
										type: 'boolean',
										description:
											"Whether to disable SKAN (SKAdNetwork) attribution, Apple's conversion attribution solution for iOS campaigns. When `true`, SKAN attribution is disabled: the campaign will not be bound by [Dedicated Campaign quota limits](https://business-api.tiktok.com/portal/docs?id=1752256248260610) and you will be able to retrieve [Self Attribution Network (SAN) metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553#item-link-SAN%20metrics) for the campaign. However, you cannot retrieve [SKAN reporting metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553#item-link-SKAN%20metrics) for the campaign.",
									},
									bid_align_type: {
										type: 'string',
										description:
											'The attribution type for the Dedicated Campaign. The type determines which attribution network the target CPA (`conversion_bid_price`) or ROAS (`roas_bid`) at the ad group level is based on. Enum values: `SAN`, `SKAN`.',
									},
									campaign_app_profile_page_state: {
										type: 'string',
										description:
											'Indicates the status of App Profile Page. Enum values: `INVALID`, `UNSET`, `ON`, `OFF`.',
									},
									rf_campaign_type: {
										type: 'string',
										description:
											'When `objective_type` is specified as `RF_REACH`, this field specifies the specific Reservation campaign type. Enum values: `STANDARD` (Reach & Frequency campaign), `PULSE` (TikTok Pulse campaign), `TOPVIEW` (TopView campaign).',
									},
									campaign_product_source: {
										type: 'string',
										description:
											'Returned only when `objective_type` for the campaign is `PRODUCT_SALES` and the product source is configured for the campaign. Product source of the campaign. Enum values: `CATALOG` (Catalog), `STORE` (TikTok Shop, or TikTok Showcase).',
									},
									catalog_enabled: {
										type: 'boolean',
										description:
											'Whether to use your catalog to automatically advertise relevant products or services to people based on their unique interests, intent and actions.',
									},
									campaign_name: {
										type: 'string',
										description: 'Campaign name.',
									},
									special_industries: {
										type: 'array',
										description:
											'Special ad categories. Enum values: `HOUSING` (ads for real estate listings, homeowners insurance, mortgage loans or other related opportunities), `EMPLOYMENT` (ads for job offers, internship, professional certification programs or other related opportunities), `CREDIT` (ads for credit card offers, auto loans, long-term financing or other related opportunities). **Note**: Using special ad categories in Shopping Ads with campaign product source as Catalog and in Shopping Ads with campaign product source as non-Catalog are currently separate allowlist-only features. If you would like to access them, please contact your TikTok representative.',
										items: {
											type: 'string',
											description: 'An item of special industries.',
										},
									},
									budget_optimize_on: {
										type: 'boolean',
										description:
											'Returned only for campaigns with Campaign Budget Optimization (CBO) enabled. Whether CBO is enabled. Enum values: `true` (enabled). For details about CBO, see [Campaign Budget Optimization](https://business-api.tiktok.com/portal/docs?id=1739381757818881). **Note**: For Smart+ Campaigns or Smart Performance Web Campaigns, the value of this field will be `true` because CBO is enabled by default for these campaigns.',
									},
									bid_type: {
										type: 'string',
										description: 'Bidding strategy on the campaign level.',
									},
									deep_bid_type: {
										type: 'string',
										description:
											'Bidding strategy for in-app events. For enum values and their descriptions, see [Enumeration - Deep-level Bidding Strategy](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
									},
									roas_bid: {
										type: 'number',
										description: 'ROAS goal for Value Optimization.',
									},
									optimization_goal: {
										type: 'string',
										description: 'Optimization goal.',
									},
									budget_mode: {
										type: 'string',
										description:
											'Budget mode. Enum values: `BUDGET_MODE_INFINITE` (unlimited budget), `BUDGET_MODE_TOTAL` (lifetime budget), `BUDGET_MODE_DAY` (daily budget), `BUDGET_MODE_DYNAMIC_DAILY_BUDGET` (dynamic daily budget: the average daily budget over a week; daily costs will not exceed 125% of the average daily budget, and weekly costs will not exceed the average daily budget * 7).',
									},
									budget: { type: 'number', description: 'Campaign budget.' },
									rta_id: {
										type: 'string',
										description:
											'Realtime API (RTA) ID, the RTA strategy identifier.',
									},
									rta_bid_enabled: {
										type: 'boolean',
										description:
											'Whether to use RTA bid. Supported values: `true` (enabled), `false` (not enabled).',
									},
									rta_product_selection_enabled: {
										type: 'boolean',
										description:
											'Whether to use RTA to automatically select products. Enum values: `true` (enabled), `false` (not enabled).',
									},
									operation_status: {
										type: 'string',
										description:
											"Operation status. Enum values: `ENABLE` (the campaign is enabled, in 'ON' status), `DISABLE` (the campaign is disabled, in 'OFF' status).",
									},
									secondary_status: {
										type: 'string',
										description:
											'Campaign status (Secondary status). For enum values, see [Enumeration- Campaign Status - Secondary Status](https://business-api.tiktok.com/portal/docs?id=1737174886619138). **Note**: This field is not returned in the sandbox environment because the campaign is not actually delivered.',
									},
									postback_window_mode: {
										type: 'string',
										description:
											'The mode that determines which SKAN 4.0 postback you want to secure. Enum values: `POSTBACK_WINDOW_MODE1` (secures the first postback, which corresponds to the 0-2 day attribution window; the data can take up to 4 days to return, and the campaign will wait for 4 days to release the campaign quota), `POSTBACK_WINDOW_MODE2` (secures the first two postbacks, which correspond to the 3-7 day attribution window; the data can take up to 13 days to return, and the campaign will wait for 13 days to release the campaign quota), `POSTBACK_WINDOW_MODE3` (secures all three postbacks, which correspond to the 8-35 day attribution window).',
									},
									is_new_structure: {
										type: 'boolean',
										description:
											'Whether the campaign is a new structure (for the same campaign, the structure of campaign, ad groups and ads are the same).',
									},
									objective: {
										type: 'string',
										description:
											'Campaign type (application or landing page). Enum values: `APP` (application), `LANDING_PAGE` (Landing page).',
									},
									po_number: {
										type: 'string',
										description:
											'PO (purchase order) number. PO numbers are useful for invoice tracking and reconciliation. [Learn more about PO numbers on monthly invoices](https://ads.tiktok.com/help/article/update-po-number-on-monthly-invoices).',
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'Pagination information.',
							properties: {
								page: { type: 'number', description: 'Current page number.' },
								page_size: { type: 'number', description: 'Paging size.' },
								total_number: {
									type: 'number',
									description: 'Total number of results.',
								},
								total_page: {
									type: 'number',
									description: 'Total pages of results.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'runSyncReport',
		label: 'Run a synchronous report',
		description:
			'Runs a synchronous TikTok ads report (basic, audience, playable, DSA, or Business Center) and returns one page of rows.',
		context:
			'---\nname: runSyncReport\ndescription: Runs a synchronous TikTok ads report (basic, audience, playable, DSA, or Business Center) and returns one page of rows.\n---\n\nRuns a synchronous report and returns one page of report rows. Each row (`data.list[]`) has `dimensions` (the grouping values) and `metrics` (the requested metric values, as strings).\n\n## Required inputs by report type\n\n- `BASIC`, `AUDIENCE`: `advertiser_id` or `advertiser_ids`, `data_level`, `dimensions`, and a date range.\n- `PLAYABLE_MATERIAL`: `advertiser_id`, `dimensions`, and a date range.\n- `CATALOG` (DSA): `advertiser_id`, `data_level`, `dimensions`, and a date range.\n- `BC`: `bc_id` and `dimensions`; `service_type` and `data_level` are not supported.\n\nA date range is `start_date` and `end_date` (`YYYY-MM-DD`, ad account time zone), unless `query_lifetime` is `true`. With `stat_time_day` in `dimensions` the range is at most 30 days, with `stat_time_hour` at most 1 day, otherwise at most 365 days.\n\nExample for a daily campaign report: `report_type` `BASIC`, `data_level` `AUCTION_CAMPAIGN`, `dimensions` `["campaign_id", "stat_time_day"]`, `metrics` `["spend", "impressions", "clicks"]`.\n\nSupported dimensions, metrics, and filters per report type: [Report types](https://business-api.tiktok.com/portal/docs?id=1738864835805186).\n\n## Paging\n\nUse `page` (default `1`) and `page_size` (default `10`, maximum `1000`). `data.page_info.total_page` tells how many pages there are. Results are capped at 20,000 IDs.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n`data.list[].dimensions`, `data.list[].metrics`, and `data.total_metrics` are objects whose keys are the dimension and metric names you requested.\n\n## Transformations\n\nTikTok expects `advertiser_ids`, `dimensions`, `metrics`, and `filtering` as JSON-encoded query-string values. The endpoint removes empty values from them (`stripEmpty`) and serializes the rest with `createJSON`. An empty value is not sent.\n\nThe optional text and select inputs `advertiser_id`, `bc_id`, `service_type`, `data_level`, `start_date`, `end_date`, `order_field`, and `order_type` are not sent when empty (`ifempty`), because a form can send an empty string for a field the user left blank.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: true,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				report_type: {
					type: 'string',
					description:
						'Report type. For GMV Max campaign reports, use the GMV Max campaign report endpoint of the API (`/gmv_max/report/get/`), which this endpoint does not cover. See [Report types](https://business-api.tiktok.com/portal/docs?id=1738864835805186).',
					enum: ['BASIC', 'AUDIENCE', 'PLAYABLE_MATERIAL', 'CATALOG', 'BC'],
				},
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID. Required for `PLAYABLE_MATERIAL` and `CATALOG` reports. For `BASIC` and `AUDIENCE` reports, set `advertiser_id` or `advertiser_ids`. Not used for `BC` reports (set `bc_id`). Use the listAdvertisers endpoint to get the IDs.',
				},
				advertiser_ids: {
					type: 'array',
					description:
						'Up to 5 advertiser IDs, for `BASIC` and `AUDIENCE` reports. When set, `advertiser_id` is ignored and each metrics row includes `advertiser_id`, `currency`, and `timezone`. Up to 20,000 IDs are returned.',
					items: { type: 'string', description: 'An advertiser ID.' },
					maxItems: 5,
				},
				bc_id: {
					type: 'string',
					description: 'Business Center ID. Required when `report_type` is `BC`.',
				},
				service_type: {
					type: 'string',
					description:
						'Ad service type. Default: `AUCTION`. Not supported when `report_type` is `BC`.',
					default: '',
					enum: ['', 'AUCTION'],
				},
				data_level: {
					type: 'string',
					description:
						'Data level of the report. Required when `report_type` is `BASIC`, `AUDIENCE`, or `CATALOG`. Not supported when `report_type` is `BC`. `AUCTION_CAMPAIGN` and `AUCTION_ADGROUP` return data of ads under campaigns or ad groups that are not deleted.',
					default: '',
					enum: [
						'',
						'AUCTION_AD',
						'AUCTION_ADGROUP',
						'AUCTION_CAMPAIGN',
						'AUCTION_ADVERTISER',
					],
				},
				dimensions: {
					type: 'array',
					description:
						'Grouping dimensions, for example `campaign_id` and `stat_time_day`. Supported dimensions depend on the report type: [basic](https://business-api.tiktok.com/portal/docs?id=1751443956638721), [audience](https://business-api.tiktok.com/portal/docs?id=1751454103714818), [playable and DSA](https://business-api.tiktok.com/portal/docs?id=1751617879104514), [Business Center](https://business-api.tiktok.com/portal/docs?id=1775747465089026). With `stat_time_day` the date range is at most 30 days; with `stat_time_hour` at most 1 day.',
					items: {
						type: 'string',
						description: 'A dimension name, for example `campaign_id`.',
					},
				},
				metrics: {
					type: 'array',
					description:
						'Metrics to return, for example `spend`, `impressions`, `clicks`. Supported metrics depend on the report type; see [Supported metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553). Default for `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, and `CATALOG`: `spend` and `impressions`. Default for `BC`: all metrics of the dimensions.',
					items: { type: 'string', description: 'A metric name, for example `spend`.' },
				},
				start_date: {
					type: 'string',
					description:
						'Start date (inclusive), in the ad account time zone. Format: `YYYY-MM-DD`. Required unless `query_lifetime` is `true`. The range is at most 365 days, or 30 days when `dimensions` contains `stat_time_day`.',
				},
				end_date: {
					type: 'string',
					description:
						'End date (inclusive), in the ad account time zone. Format: `YYYY-MM-DD`. Required unless `query_lifetime` is `true`.',
				},
				query_lifetime: {
					type: 'boolean',
					description:
						'Whether to return lifetime metrics. Supported for `BASIC` and `PLAYABLE_MATERIAL` reports. Default: `false`. When `true`, `start_date` and `end_date` are ignored, and time, audience, and `country_code` breakdowns are not supported.',
				},
				enable_total_metrics: {
					type: 'boolean',
					description:
						'Whether to return `total_metrics`, the totals of the requested metrics across all pages (up to 20,000 IDs). Supported for auction basic reports, with one ID dimension and/or `stat_time_day`. Only needed on the first page. Not available in the sandbox.',
				},
				multi_adv_report_in_utc_time: {
					type: 'boolean',
					description:
						'With `advertiser_ids`: whether to return the metrics in UTC+0 for all advertisers instead of the local time zone of each advertiser. Default: `false`.',
				},
				filtering: {
					type: 'array',
					description:
						'Filter conditions. Supported for `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, `CATALOG`, and `BC` reports. The supported filter fields depend on the report type and data level; see [Supported filters](https://business-api.tiktok.com/portal/docs?id=1751443975608321). To filter by `country_code`, also add it to `dimensions`.',
					items: {
						type: 'object',
						description:
							'A filter condition. Set `field_name`, `filter_type`, and `filter_value`.',
						properties: {
							field_name: {
								type: 'string',
								description: 'Filter field name, for example `campaign_ids`.',
							},
							filter_type: {
								type: 'string',
								description:
									'Filter operator. `IN`, `CONTAIN_ANY_OF`, `NOT_IN`, and `BETWEEN` need a JSON array string as `filter_value` (`BETWEEN` exactly two values).',
								default: '',
								enum: [
									'',
									'IN',
									'CONTAIN_ANY_OF',
									'MATCH',
									'NOT_IN',
									'GREATER_EQUAL',
									'GREATER_THAN',
									'LOWER_EQUAL',
									'LOWER_THAN',
									'BETWEEN',
								],
							},
							filter_value: {
								type: 'string',
								description:
									'Value to filter by. A JSON array string for `IN`, `CONTAIN_ANY_OF`, `NOT_IN`, and `BETWEEN`, for example `["1800000000000001"]`.',
							},
						},
						required: [],
					},
				},
				order_field: {
					type: 'string',
					description:
						'Metric to sort by. All metrics except attribute metrics support sorting. Not sorted by default.',
				},
				order_type: {
					type: 'string',
					description: 'Sort order. Default: `DESC`.',
					default: '',
					enum: ['', 'ASC', 'DESC'],
				},
				page: {
					type: 'number',
					description:
						'Current page number. Default: `1`. Minimum: `1`. Use `data.page_info.total_page` from the response to know how many pages there are.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description: 'Number of results per page. Default: `10`. Range: `1`-`1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: ['report_type', 'dimensions'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description:
						'Response data: the report rows of this page, the totals, and the pagination information.',
					properties: {
						total_metrics: {
							type: 'object',
							description:
								'Total added-up values of the requested metrics, keyed by metric name (for example `spend`, `impressions`, `reach`). Returned only when `enable_total_metrics` is `true`. Metrics that cannot be added up, such as `campaign_name`, are returned as `-`.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
						list: {
							type: 'array',
							description: 'Report rows of this page.',
							items: {
								type: 'object',
								description: 'One report row.',
								properties: {
									dimensions: {
										type: 'object',
										description:
											'Values of the requested dimensions, keyed by dimension name (for example `campaign_id`, `stat_time_day`, `country_code`).',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									metrics: {
										type: 'object',
										description:
											'Values of the requested metrics, keyed by metric name (for example `spend`, `impressions`, `reach`). Metric values are returned as strings. With `advertiser_ids`, the row also has `advertiser_id`, `timezone`, and `currency`. Attribute metrics can include `advertiser_id`, `timezone`, `currency`, `campaign_automation_type`, `ad_id_v2`, `ad_text_list`, `call_to_action_list`, `ad_profile_image_list`, `ad_url_list`, `image_mode_list`, `image_info_list`, `ad_display_name_list`, `identity_type_list`, `profile_image_list`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'Pagination information.',
							properties: {
								page: { type: 'number', description: 'Current page number.' },
								page_size: { type: 'number', description: 'Page size.' },
								total_number: {
									type: 'number',
									description: 'Total number of results.',
								},
								total_page: {
									type: 'number',
									description: 'Total pages of results.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'updateAdGroupBudget',
		label: 'Update ad group budget',
		description:
			'Updates the lifetime, daily, or dynamic daily budgets of up to 20 TikTok ad groups.',
		context:
			'---\nname: updateAdGroupBudget\ndescription: Updates the lifetime, daily, or dynamic daily budgets of up to 20 TikTok ad groups.\n---\n\nUpdates ad group budgets in one ad account. At least one of the two arrays is required:\n\n- `budget`: new lifetime budgets, effective immediately.\n- `scheduled_budget`: new daily or dynamic daily budgets, effective from 00:00 the next day in the ad account time zone.\n\nEach array holds up to 20 items of `adgroup_id` and the new value. Use the listAdGroups endpoint to read the current `budget_mode` and `budget` of an ad group first. See [Budget](https://business-api.tiktok.com/portal/docs?id=1739381246298114) for minimum budgets per currency.\n\nOn success, `data` is an empty object.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\nAn empty `budget` or `scheduled_budget` array is not sent (`stripEmpty`).\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				budget: {
					type: 'array',
					description:
						'New lifetime budgets for up to 20 ad groups. The change takes effect immediately. Set `budget`, `scheduled_budget`, or both.',
					items: {
						type: 'object',
						description: 'An ad group and its new lifetime budget.',
						properties: {
							adgroup_id: { type: 'string', description: 'Ad group ID.' },
							budget: {
								type: 'number',
								description: 'The new lifetime budget of the ad group.',
							},
						},
						required: ['adgroup_id', 'budget'],
					},
					maxItems: 20,
				},
				scheduled_budget: {
					type: 'array',
					description:
						'New daily budgets or dynamic daily budgets for up to 20 ad groups. The change takes effect at 00:00 the next day in the ad account time zone. Set `budget`, `scheduled_budget`, or both.',
					items: {
						type: 'object',
						description: 'An ad group and its new daily budget.',
						properties: {
							adgroup_id: { type: 'string', description: 'Ad group ID.' },
							scheduled_budget: {
								type: 'number',
								description:
									'The new daily budget or dynamic daily budget of the ad group.',
							},
						},
						required: ['adgroup_id', 'scheduled_budget'],
					},
					maxItems: 20,
				},
			},
			required: ['advertiser_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description: 'Response data. TikTok returns an empty object on success.',
					properties: {},
					required: [],
					additionalProperties: true,
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'updateAdGroupStatus',
		label: 'Update ad group status',
		description: 'Enables, pauses, or deletes up to 20 TikTok ad groups.',
		context:
			"---\nname: updateAdGroupStatus\ndescription: Enables, pauses, or deletes up to 20 TikTok ad groups.\n---\n\nChanges the operation status of 1 to 20 ad groups of one ad account: `ENABLE`, `DISABLE` (pause), or `DELETE`. Deleting an ad group cannot be undone.\n\nWith `allow_partial_success` set to `true`, ineligible ad groups are skipped and returned in `error_list`; otherwise the whole request fails.\n\nAnnotations: destructive, because `DELETE` removes ad groups; idempotent, because repeating the same status change has no further effect.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\nAn empty `allow_partial_success` is not sent (`ifempty`), so an omitted value leaves TikTok's default, which fails the whole request when an ad group is ineligible. `false` is sent as it is.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n",
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				adgroup_ids: {
					type: 'array',
					description: 'IDs of the ad groups to update. 1 to 20 IDs.',
					items: { type: 'string', description: 'An ad group ID.' },
					minItems: 1,
					maxItems: 20,
				},
				operation_status: {
					type: 'string',
					description:
						'The operation to perform: `ENABLE`, `DISABLE` (pause), or `DELETE`. Deleted ad groups and ad groups in deleted campaigns cannot be changed. `ENABLE` and `DISABLE` are not supported for Reach & Frequency ad groups.',
					enum: ['ENABLE', 'DISABLE', 'DELETE'],
				},
				allow_partial_success: {
					type: 'boolean',
					description:
						'Whether the operation may succeed for only some of the ad groups. Default: `false`. When `true`, ineligible ad groups are skipped and listed in `error_list`.',
				},
			},
			required: ['advertiser_id', 'adgroup_ids', 'operation_status'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description:
						'Response data: the updated ad groups, their new status, and the ad groups that could not be updated.',
					properties: {
						adgroup_ids: {
							type: 'array',
							description:
								'The IDs of ad groups for which the operation was successful.',
							items: { type: 'string', description: 'An item of ad group IDs.' },
						},
						status: {
							type: 'string',
							description:
								'The current status of the ad groups for which the operation was successful. Enum values: `DISABLE` (paused), `ENABLE` (enabled), `DELETE` (deleted).',
						},
						error_list: {
							type: 'array',
							description:
								'Returned only when `allow_partial_success` is set to `true`. A list of errors and the corresponding failed ad groups.',
							items: {
								type: 'object',
								description: 'An ad group that could not be updated.',
								properties: {
									adgroup_id: {
										type: 'string',
										description:
											'The ID of the ad group for which the operation failed.',
									},
									error_message: {
										type: 'string',
										description:
											'The error message associated with the failed ad group.',
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'updateAdStatus',
		label: 'Update ad status',
		description: 'Enables, pauses, or deletes up to 20 TikTok ads.',
		context:
			'---\nname: updateAdStatus\ndescription: Enables, pauses, or deletes up to 20 TikTok ads.\n---\n\nChanges the operation status of 1 to 20 ads (`ad_ids`) and/or 1 to 20 ACO ads (`aco_ad_ids`) of one ad account: `ENABLE`, `DISABLE` (pause), or `DELETE`. At least one of `ad_ids` and `aco_ad_ids` is required. ACO ads support only `ENABLE` and `DISABLE`. Deleting an ad cannot be undone.\n\nAnnotations: destructive, because `DELETE` removes ads; idempotent, because repeating the same status change has no further effect.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\nEmpty `ad_ids` and `aco_ad_ids` are not sent (`stripEmpty`).\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				ad_ids: {
					type: 'array',
					description:
						'IDs of the ads to update. 1 to 20 IDs. Set `ad_ids`, `aco_ad_ids`, or both.',
					items: { type: 'string', description: 'An ad ID.' },
					maxItems: 20,
				},
				aco_ad_ids: {
					type: 'array',
					description:
						'IDs of the ACO (automated creative optimization) ads to update. 1 to 20 IDs. ACO ads support only `ENABLE` and `DISABLE`. Set `ad_ids`, `aco_ad_ids`, or both.',
					items: { type: 'string', description: 'An ACO ad ID.' },
					maxItems: 20,
				},
				operation_status: {
					type: 'string',
					description:
						'The operation to perform: `ENABLE`, `DISABLE` (pause), or `DELETE`. Deleted ads and ads in deleted campaigns or ad groups cannot be changed.',
					enum: ['ENABLE', 'DISABLE', 'DELETE'],
				},
			},
			required: ['advertiser_id', 'operation_status'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description: 'Response data: the updated ads and their new status.',
					properties: {
						ad_ids: {
							type: 'array',
							description: 'List of updated ad IDs.',
							items: { type: 'string', description: 'An item of ad IDs.' },
						},
						aco_ad_ids: {
							type: 'array',
							description: 'List of updated ACO ad IDs.',
							items: { type: 'string', description: 'An item of ACO ad IDs.' },
						},
						status: {
							type: 'string',
							description:
								'The operation that was executed. Enum values: `DELETE`,`DISABLE`, `ENABLE`',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'updateCampaign',
		label: 'Update a campaign',
		description:
			'Updates the name, special ad categories, budget, or PO number of a TikTok campaign.',
		context:
			'---\nname: updateCampaign\ndescription: Updates the name, special ad categories, budget, or PO number of a TikTok campaign.\n---\n\nUpdates one campaign of a TikTok ad account and returns the updated campaign in `data`. The fields you send are changed, except `special_industries`, which can also be removed when you omit it (see below). Get the campaign ID with the listCampaigns endpoint.\n\n- `budget` must be at least 105% of the current spend. Get the spend with the runSyncReport endpoint (metric `spend`).\n- `special_industries` can be removed from a campaign but cannot be changed or enabled on an existing campaign. An empty list removes all special ad categories.\n- Get the campaign with the listCampaigns endpoint first and send its current `special_industries` again to keep them. An empty list removes all special ad categories, and omitting the field may also remove them (see Transformations).\n- To change the operation status (enable, pause, delete), use the updateCampaignStatus endpoint.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\n`campaign_name`, `budget`, and `po_number` are not sent when empty (`ifempty`), so an omitted value keeps the current one. `special_industries` is also passed through `ifempty`, which drops `null` (TikTok rejects it) but keeps an empty list, because an empty list is how TikTok removes the special ad categories. A runtime that fills omitted multi-select inputs with an empty list therefore sends an empty list for an omitted `special_industries`, which removes the categories. Always send the current value.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				campaign_id: {
					type: 'string',
					description:
						'ID of the campaign to update. Use the listCampaigns endpoint to find it.',
				},
				campaign_name: {
					type: 'string',
					description:
						'New campaign name. Maximum 512 characters (each Chinese or Japanese character counts as two). Emoji is not supported.',
					maximum: 512,
				},
				special_industries: {
					type: 'string',
					description:
						'Special ad categories for housing, employment, or credit ads. Selecting a category limits the targeting options of the ad groups in the campaign. Special ad categories of an existing campaign can be removed, but not changed or newly enabled when they are currently disabled. To keep the current categories, send them again. An empty list removes all special ad categories, and omitting the field may also remove them. Generally available to advertisers registered in the US or Canada. See [Targeting requirements for ad groups in a campaign with special ad categories](https://business-api.tiktok.com/portal/docs?id=1739381236849665).',
					default: '',
					enum: ['', 'HOUSING', 'EMPLOYMENT', 'CREDIT'],
				},
				budget: {
					type: 'number',
					description:
						'New campaign budget. It must be at least 105% of the current spend. See [Budget](https://business-api.tiktok.com/portal/docs?id=1739381246298114) for minimum budgets and budget modes.',
				},
				po_number: {
					type: 'string',
					description:
						'Purchase order (PO) number, used for invoice tracking and reconciliation.',
				},
			},
			required: ['advertiser_id', 'campaign_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description: 'Response data: the updated campaign.',
					properties: {
						advertiser_id: { type: 'string', description: 'Advertiser ID.' },
						campaign_id: { type: 'string', description: 'Campaign ID.' },
						create_time: {
							type: 'string',
							description: 'Time at which the campaign was created.',
						},
						modify_time: {
							type: 'string',
							description: 'Time at which the campaign was Modified.',
						},
						objective_type: {
							type: 'string',
							description:
								'Advertising objective. For enum values, see [Enumeration-Advertising Objectives](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
						},
						app_promotion_type: {
							type: 'string',
							description:
								'App promotion type. Enum values: `APP_INSTALL` (app install: get new users to install your app), `APP_RETARGETING` (app retargeting: re-engage existing users to take action in your app), `APP_PREREGISTRATION` (app pre-registration: get new users to pre-register before your app launches), `APP_POSTS_PROMOTION` (app posts promotion: promote TikTok posts to increase app awareness and measure conversions). **Note**: Currently, creating App posts promotion campaigns via API is not supported. You can only update or retrieve such campaigns via API.',
						},
						virtual_objective_type: {
							type: 'string',
							description:
								'The new objective type. Enum value: `SALES`. Use this field to create a campaign with the Sales objective, the combined objective for Website Conversions and Product Sales objectives. Learn more about the Sales objective.',
						},
						sales_destination: {
							type: 'string',
							description:
								'Sales destination, the destination where you want to drive your sales. Enum values: `TIKTOK_SHOP` (TikTok Shop: drive sales on your TikTok Shop), `WEBSITE` (website: drive sales on your website), `APP` (app: drive sales on your app, product catalog required), `WEB_AND_APP` (website and app: drive sales on both your website and your app).',
						},
						is_search_campaign: {
							type: 'boolean',
							description:
								"Whether the campaign is a Search Ads Campaign. With Search Ads Campaigns, you can select keywords and serve ads within TikTok's search result page. Supported values: `true`, `false`.",
						},
						is_smart_performance_campaign: {
							type: 'boolean',
							description:
								'Whether the campaign is an automated campaign type. Supported values: `true` (the campaign is either a Smart+ Campaign or a Smart Performance Web Campaign), `false` (the campaign is a standard campaign type). **Note**: If `is_smart_performance_campaign` is `true` and `objective_type` is `WEB_CONVERSIONS`, you can confirm whether the web campaign is a Smart+ Web Campaign or Smart Performance Web Campaign by checking the returned `spc_type` from [/campaign/spc/get/](https://business-api.tiktok.com/portal/docs?id=1767334299811842).',
						},
						campaign_type: {
							type: 'string',
							description:
								'Campaign Type, which indicates the campaign is a regular campaign or iOS 14 campaign. Enum values: `REGULAR_CAMPAIGN`, `IOS14_CAMPAIGN`.',
						},
						campaign_automation_type: {
							type: 'string',
							description:
								'Campaign automation type. Enum values: `MANUAL` (Manual Campaigns), `SMART_PLUS` (Smart+ Campaigns), `UPGRADED_SMART_PLUS` (Upgraded Smart+ Campaigns, a new automated campaign type). To learn more about Upgraded Smart+ Campaigns, see [Upgraded Smart+ Campaign](https://business-api.tiktok.com/portal/docs?id=1853452461203458).',
						},
						app_id: {
							type: 'string',
							description:
								'The Application ID of the promoted app. You can get `app_id` by using the [/app/list/](https://business-api.tiktok.com/portal/docs?id=1740859313270786) endpoint.',
						},
						is_advanced_dedicated_campaign: {
							type: 'boolean',
							description:
								'Whether the campaign is an Advanced Dedicated Campaign. Advanced Dedicated Campaigns leverage advanced delivery models that benefit from real-time signals. Enum values: `true`, `false`.',
						},
						disable_skan_campaign: {
							type: 'boolean',
							description:
								"Whether to disable SKAN (SKAdNetwork) attribution, Apple's conversion attribution solution for iOS campaigns. When `true`, SKAN attribution is disabled: the campaign will not be bound by [Dedicated Campaign quota limits](https://business-api.tiktok.com/portal/docs?id=1752256248260610) and you will be able to retrieve [Self Attribution Network (SAN) metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553#item-link-SAN%20metrics) for the campaign. However, you cannot retrieve [SKAN reporting metrics](https://business-api.tiktok.com/portal/docs?id=1751443967255553#item-link-SKAN%20metrics) for the campaign.",
						},
						bid_align_type: {
							type: 'string',
							description:
								'The attribution type for the Dedicated Campaign. The type determines which attribution network the target CPA (`conversion_bid_price`) or ROAS (`roas_bid`) at the ad group level is based on. Enum values: `SAN`, `SKAN`.',
						},
						campaign_app_profile_page_state: {
							type: 'string',
							description:
								'Indicates the status of App Profile Page. Enum values: `INVALID`, `UNSET`, `ON`, `OFF`.',
						},
						rf_campaign_type: {
							type: 'string',
							description:
								'When `objective_type` is specified as `RF_REACH`, this field shows whether the campaign has been set as a TikTok Pulse campaign. Enum values: `STANDARD` (Reach & Frequency campaign), `PULSE` (TikTok Pulse campaign).',
						},
						campaign_product_source: {
							type: 'string',
							description:
								'Returned only when `objective_type` for the campaign is `PRODUCT_SALES` and the product source is configured for the campaign. Product source of the campaign. Enum values: `CATALOG` (Catalog), `STORE` (TikTok Shop, or TikTok Showcase).',
						},
						catalog_enabled: {
							type: 'boolean',
							description:
								'Whether to use your catalog to automatically advertise relevant products or services to people based on their unique interests, intent and actions.',
						},
						campaign_name: { type: 'string', description: 'Campaign name.' },
						special_industries: {
							type: 'array',
							description:
								'Special ad categories. Enum values: `HOUSING` (ads for real estate listings, homeowners insurance, mortgage loans or other related opportunities), `EMPLOYMENT` (ads for job offers, internship, professional certification programs or other related opportunities), `CREDIT` (ads for credit card offers, auto loans, long-term financing or other related opportunities).',
							items: {
								type: 'string',
								description: 'An item of special industries.',
							},
						},
						budget_optimize_on: {
							type: 'boolean',
							description:
								'Returned only for campaigns with Campaign Budget Optimization (CBO) enabled. Whether CBO is enabled. Enum values: `true` (enabled). For details about CBO, see [Campaign Budget Optimization](https://business-api.tiktok.com/portal/docs?id=1739381757818881).',
						},
						bid_type: {
							type: 'string',
							description: 'Bidding strategy on the campaign level.',
						},
						deep_bid_type: {
							type: 'string',
							description:
								'Bidding strategy for in-app events. For enum values and their descriptions, see [Enumeration - Deep-level Bidding Strategy](https://business-api.tiktok.com/portal/docs?id=1737174886619138).',
						},
						roas_bid: {
							type: 'number',
							description: 'ROAS goal for Value Optimization.',
						},
						optimization_goal: { type: 'string', description: 'Optimization goal.' },
						budget_mode: {
							type: 'string',
							description:
								'Budget mode. Enum values: `BUDGET_MODE_INFINITE` (unlimited budget), `BUDGET_MODE_TOTAL` (lifetime budget), `BUDGET_MODE_DAY` (daily budget), `BUDGET_MODE_DYNAMIC_DAILY_BUDGET` (dynamic daily budget: the average daily budget over a week; daily costs will not exceed 125% of the average daily budget, and weekly costs will not exceed the average daily budget * 7).',
						},
						budget: { type: 'number', description: 'Campaign budget.' },
						rta_id: {
							type: 'string',
							description: 'Realtime API (RTA) ID, the RTA strategy identifier.',
						},
						rta_bid_enabled: {
							type: 'boolean',
							description:
								'Whether to use RTA bid. Supported values: `true` (enabled), `false` (not enabled).',
						},
						rta_product_selection_enabled: {
							type: 'boolean',
							description:
								'Whether to use RTA to automatically select products. Enum values: `true` (enabled), `false` (not enabled).',
						},
						operation_status: {
							type: 'string',
							description:
								"Operation status. Enum values: `ENABLE` (the campaign is enabled, in 'ON' status), `DISABLE` (the campaign is disabled, in 'OFF' status).",
						},
						secondary_status: {
							type: 'string',
							description: 'Campaign status (Secondary status).',
						},
						postback_window_mode: {
							type: 'string',
							description:
								'The mode that determines which SKAN 4.0 postback you want to secure. Enum values: `POSTBACK_WINDOW_MODE1` (secures the first postback, which corresponds to the 0-2 day attribution window; the data can take up to 4 days to return, and the campaign will wait for 4 days to release the campaign quota), `POSTBACK_WINDOW_MODE2` (secures the first two postbacks, which correspond to the 3-7 day attribution window; the data can take up to 13 days to return, and the campaign will wait for 13 days to release the campaign quota), `POSTBACK_WINDOW_MODE3` (secures all three postbacks, which correspond to the 8-35 day attribution window).',
						},
						is_new_structure: {
							type: 'boolean',
							description:
								'Whether the campaign is a new structure (for the same campaign, the structure of campaign, ad groups and ads are the same).',
						},
						objective: {
							type: 'string',
							description:
								'Campaign type (application or landing page). Enum values: `APP` (application), `LANDING_PAGE` (Landing page).',
						},
						po_number: {
							type: 'string',
							description:
								'PO (purchase order) number. PO numbers are useful for invoice tracking and reconciliation. [Learn more about PO numbers on monthly invoices](https://ads.tiktok.com/help/article/update-po-number-on-monthly-invoices).',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'tiktok',
		appVersion: 1,
		endpointName: 'updateCampaignStatus',
		label: 'Update campaign status',
		description: 'Enables, pauses, or deletes up to 20 TikTok campaigns.',
		context:
			'---\nname: updateCampaignStatus\ndescription: Enables, pauses, or deletes up to 20 TikTok campaigns.\n---\n\nChanges the operation status of 1 to 20 campaigns of one ad account: `ENABLE`, `DISABLE` (pause), or `DELETE`. Deleting a campaign cannot be undone, and the status of a deleted campaign cannot be changed again.\n\n`postback_window_mode` applies only when pausing Dedicated Campaigns (iOS 14) with SKAN 4.0; see its help. Leaving it empty on such a campaign still sets `POSTBACK_WINDOW_MODE1` irreversibly (see Transformations).\n\nAnnotations: destructive, because `DELETE` removes campaigns; idempotent, because repeating the same status change has no further effect.\n\n## Output\n\nThe endpoint returns the whole TikTok response: `code` (`0` on success), `message`, `request_id`, and `data`.\n\n## Transformations\n\nAn empty `postback_window_mode` is not sent (`ifempty`), so the field is omitted from the request. Omitting it is not neutral: when a Dedicated Campaign (`IOS14_CAMPAIGN`) with SKAN 4.0 enabled for the app is paused (`DISABLE`) and its mode is not configured yet, TikTok applies `POSTBACK_WINDOW_MODE1` (first postback, 0-2 days) by default, and this cannot be changed afterwards. Campaigns that are not Dedicated Campaigns, and campaigns whose mode is already configured, are ignored for this field, so the change can succeed only partially. Pass a value explicitly to choose a different mode.\n\n## Errors\n\nA TikTok error (non-zero `code`) is returned as `[Code: {code}] {message}`. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).\n',
		accounts: { tiktok: { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				advertiser_id: {
					type: 'string',
					description:
						'Advertiser ID (ad account ID). Use the listAdvertisers endpoint to get the ad accounts that the connection is authorized to access.',
				},
				campaign_ids: {
					type: 'array',
					description: 'IDs of the campaigns to update. 1 to 20 IDs.',
					items: { type: 'string', description: 'A campaign ID.' },
					minItems: 1,
					maxItems: 20,
				},
				operation_status: {
					type: 'string',
					description:
						'The operation to perform: `ENABLE`, `DISABLE` (pause), or `DELETE`. The status of deleted campaigns cannot be changed.',
					enum: ['ENABLE', 'DISABLE', 'DELETE'],
				},
				postback_window_mode: {
					type: 'string',
					description:
						'The SKAN 4.0 postback to secure. Valid only for Dedicated Campaigns (`campaign_type` `IOS14_CAMPAIGN`) with SKAN 4.0 enabled for the app, when `operation_status` is `DISABLE` and the mode is not configured yet. Sending it with `ENABLE` returns an error. Once set, it cannot be changed. If left empty when pausing a qualifying Dedicated Campaign, TikTok sets `POSTBACK_WINDOW_MODE1` by default. Other campaigns, and campaigns with an already configured mode, are ignored for this field. See [Dedicated Campaigns](https://business-api.tiktok.com/portal/docs?id=1740029173531649).',
					default: '',
					enum: [
						'',
						'POSTBACK_WINDOW_MODE1',
						'POSTBACK_WINDOW_MODE2',
						'POSTBACK_WINDOW_MODE3',
					],
				},
			},
			required: ['advertiser_id', 'campaign_ids', 'operation_status'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'Return message, `OK` on success.' },
				request_id: {
					type: 'string',
					description:
						'Log ID of the request. Give it to TikTok support when troubleshooting.',
				},
				data: {
					type: 'object',
					description: 'Response data: the updated campaigns and their new status.',
					properties: {
						campaign_ids: {
							type: 'array',
							description: 'A list of modified campaign ids.',
							items: { type: 'string', description: 'An item of campaign IDs.' },
						},
						status: {
							type: 'string',
							description:
								'The operation that was executed, optional values include: `DELETE`,`DISABLE`,`ENABLE`',
						},
						campaign_list: {
							type: 'array',
							description: 'Information about the list of specified campaigns.',
							items: {
								type: 'object',
								description: 'A campaign and its new status.',
								properties: {
									campaign_id: { type: 'string', description: 'Campaign ID.' },
									status: {
										type: 'string',
										description:
											'The current status of the campaign (`campaign_id`). Enum values: `DELETE` (deleted), `DISABLE` (paused), `ENABLE` (enabled).',
									},
									postback_window_mode: {
										type: 'string',
										description:
											'The mode that determines which SKAN 4.0 postback you want to secure. Enum values: `POSTBACK_WINDOW_MODE1` (secures the first postback, which corresponds to the 0-2 day attribution window; the data can take up to 4 days to return, and the campaign will wait for 4 days to release the campaign quota), `POSTBACK_WINDOW_MODE2` (secures the first two postbacks, which correspond to the 3-7 day attribution window; the data can take up to 13 days to return, and the campaign will wait for 13 days to release the campaign quota), `POSTBACK_WINDOW_MODE3` (secures all three postbacks, which correspond to the 8-35 day attribution window).',
									},
								},
								required: [],
							},
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
];
