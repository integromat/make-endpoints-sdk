// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the Snapchat Marketing API, mirroring the "Make an API Call" module.\n\nThe base URL is `https://adsapi.snapchat.com/`. Provide the remaining path in the URL parameter\n(e.g. `v1/me/organizations`). Authentication is handled automatically via the app\'s connection.\n\nThis base URL differs from the one the app\'s other endpoints use (`https://adsapi.snapchat.com/v1`): it has no API\nversion, so start the path with the version segment, for example `v1/organizations/{organization_id}/roles`.\n\nOn write requests (`POST`, `PUT`, `PATCH`), send the `Content-Type: application/json` header in `headers` explicitly.\nIt is not added for you when `headers` is omitted.\n\nRefer to the [Snapchat Marketing API reference](https://developers.snap.com/marketing-api/Ads-API/introduction) for available\nendpoints, required parameters, and response schemas.\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
						'Enter the part of the URL that comes after `https://adsapi.snapchat.com/`. For example, `v1/me/organizations`.',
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
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'createAdSquad',
		label: 'Create ad squads',
		description: 'Creates one or more ad squads in a Snapchat campaign.',
		context:
			'---\nname: createAdSquad\ndescription: Creates one or more ad squads in a Snapchat campaign.\n---\n\n# Create ad squads\n\nCalls `POST /campaigns/{campaign_id}/adsquads` with the body `{"adsquads": [...]}`. Each item is one new ad squad.\n\n## Required IDs\n\n- `campaign_id`: the campaign to create the ad squads in. Get it from the listCampaigns endpoint. Send the same value as `campaign_id` inside each item.\n- Optional IDs inside items: `pixel_id` (Snap Pixel), the Snap App ID in `event_sources.MOBILE_APP`, and targeting IDs (regions, metros, interests, segments, location categories) from Snapchat\'s targeting options calls, which the arbitraryCall endpoint can reach.\n\n## Batch\n\n- Up to 30 ad squads per request, all in the same campaign.\n- Snapchat returns one `adsquads` item per ad squad, with `sub_request_status`, the created `adsquad` and, when that item failed, `sub_request_error_reason`. Check every item: a request can create some ad squads and reject others.\n- A created item can carry `sub_request_warnings`: `CONVERSION_WINDOW_NULL_AUTO_SET` when `conversion_window` was left out (it is set to `SWIPE_28DAY_VIEW_1DAY`), and `ADSQUAD_DATES_OUTSIDE_CAMPAIGN_WINDOW` when the ad squad dates fall outside the campaign dates.\n\n## Field rules\n\n- Required in each item: `campaign_id`, `name`, `type`, `targeting` (with `geos`), `placement_v2` (with `config`), `billing_event` (`IMPRESSION`), `bid_strategy`, `delivery_constraint`, `optimization_goal`.\n- Budget: send exactly one of `daily_budget_micro` (minimum 5000000) and `lifetime_budget_micro`, and set `delivery_constraint` to `DAILY_BUDGET` or `LIFETIME_BUDGET` to match. `ad_scheduling_config` needs the lifetime budget. A lifetime budget needs both `start_time` and `end_time`; without `end_time` Snapchat returns error `E2761`.\n- `bid_micro` is required for `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST`, optional for `AUTO_BID`. Money values are micro-currency: 1.00 = 1000000.\n- `pacing_type` `ACCELERATED` needs `LOWEST_COST_WITH_MAX_BID`, a `bid_micro`, and one of the goals `IMPRESSIONS`, `USES`, `SWIPES`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `STORY_OPENS`.\n- `optimization_goal` cannot be changed later. Not every goal is available for every campaign objective, ad type, pixel or app.\n- `status` is optional; the docs example without it creates a `PAUSED` ad squad.\n- Placement: `AUTOMATIC` takes no other placement fields. `CUSTOM` needs `platforms` and at least one `snapchat_positions` value. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027.\n- Targeting: fields inside one object are combined with AND, objects in one list with OR, and `EXCLUDE` entries apply last. Both the expanded style (one ID per entry) and the compact style (many IDs in one list) are accepted. More than 500 criteria move the targeting into a separate targeting spec resource; the response then shows `separated_types`.\n- App install state targeting and the goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` need `event_sources` with the same Snap App ID.\n- SKAdNetwork: enroll only at creation with `skadnetwork_properties.enroll_action` `OPT_IN`. It needs a free Apple Campaign ID, `event_sources` set to the Snap App ID, and iOS-only targeting. When the campaign enforces SKAdNetwork through `mobile_app_properties`, the docs require `skadnetwork_properties` with `status` `ENROLLED` and `ecid_enrollment_status` `ATTACHED` (plus `enable_skoverlay`), or the item fails with `E2941`. The attribute table marks these two fields read-only, so send them only in that case.\n\n## Fields this endpoint cannot send\n\n- Deprecated: `auto_bid`, `target_bid` (use `bid_strategy`), the `MIN_ROAS` bid strategy and `roas_value_micro`, `placement` (use `placement_v2`), `included_content_types` / `excluded_content_types` (use `placement_v2.inclusion` / `exclusion`), `targeting.enable_targeting_expansion` (use `auto_expansion_options`).\n- Reach and Frequency fields (`reach_and_frequency_status`, `reach_goal`, `impression_goal`, `delivery_constraint` `REACH_AND_FREQUENCY`): beta and allowlisted only. Use the arbitraryCall endpoint for them.\n- `targeting.product_audiences` and `placement_v2.inclusion.premium_content_bundle_ids` appear only in docs examples, with no attribute table. Use the arbitraryCall endpoint if you need them.\n\n## Transformations\n\nThe `adsquads` list goes through the app\'s `stripEmpty` function. It removes empty values (`null`, empty text, empty lists and objects) inside the items and keeps `false`, `0` and every filled value. One runtime fills omitted inputs with empty values, which Snapchat would read as real values. So you cannot send an explicit empty value; leave the field out instead.\n\n## Annotations\n\nAll hints false: the call only adds new ad squads and changes nothing that exists. Repeating it creates duplicates.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ad-squads#create-an-ad-squad, https://developers.snap.com/marketing-api/Ads-API/ad-squads#attributes, https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec, https://developers.snap.com/marketing-api/Ads-API/api-patterns#entity-request-limits\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				campaign_id: {
					type: 'string',
					description:
						'The Snapchat ID of the campaign to create the ad squads in. Get it from the listCampaigns endpoint.',
				},
				adsquads: {
					type: 'array',
					description:
						'Ad squads to create. Up to 30 per request, all in the campaign `campaign_id`. Snapchat returns one result item per ad squad.',
					items: {
						type: 'object',
						description: 'One ad squad to create.',
						properties: {
							campaign_id: {
								type: 'string',
								description:
									'The Snapchat ID of the parent campaign. Must be the same as the `campaign_id` path input.',
							},
							name: {
								type: 'string',
								description: 'Ad squad name. Maximum 375 characters.',
								maximum: 375,
							},
							type: {
								type: 'string',
								description: 'Ad squad type.',
								enum: ['SNAP_ADS', 'LENS', 'FILTER'],
							},
							status: {
								type: 'string',
								description:
									'Ad squad status. The docs create example leaves it out and the ad squad is created as `PAUSED`.',
								default: '',
								enum: ['', 'ACTIVE', 'PAUSED'],
							},
							targeting: {
								type: 'object',
								description:
									'Targeting spec of the ad squad. `geos` is required. Fields inside one object are combined with AND, objects in the same list with OR; `EXCLUDE` entries always apply last. Snapchat accepts the expanded style (one criterion per entry), the compact style (several IDs in one list per operation) or a mix. An ad squad with more than 500 targeting criteria keeps them in a separate targeting spec resource; its targeting cannot be changed through the ad squad. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec) and [Example targeting specs](https://developers.snap.com/marketing-api/Ads-API/example-targeting-specs).',
								properties: {
									geos: {
										type: 'array',
										description:
											'Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.',
										items: {
											type: 'object',
											description:
												'One geo target. The fields inside one entry are combined with AND.',
											properties: {
												country_code: {
													type: 'string',
													description:
														'ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).',
												},
												region_id: {
													type: 'array',
													description:
														'Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.',
													items: {
														type: 'string',
														description:
															'A Snapchat region or state ID.',
													},
												},
												metro_id: {
													type: 'array',
													description:
														'Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.',
													items: {
														type: 'string',
														description: 'A Snapchat metro (DMA) ID.',
													},
												},
												postal_code: {
													type: 'array',
													description:
														'Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.',
													items: {
														type: 'string',
														description: 'A postal or zip code.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Whether to include or exclude this geo target.',
													default: '',
													enum: ['', 'INCLUDE', 'EXCLUDE'],
												},
											},
											required: [],
										},
									},
									demographics: {
										type: 'array',
										description:
											'Demographic targets (include only). Required when you target more than one country.',
										items: {
											type: 'object',
											description:
												'One demographic target. The fields inside one entry are combined with AND.',
											properties: {
												gender: {
													type: 'string',
													description:
														'Gender to target. Leave it out to target all genders.',
													default: '',
													enum: ['', 'MALE', 'FEMALE', 'OTHER'],
												},
												age_groups: {
													type: 'string',
													description:
														'Predefined age groups to target. Use either age groups or `min_age`/`max_age`.',
													default: '',
													enum: [
														'',
														'13-17',
														'18-20',
														'21-24',
														'25-34',
														'35+',
													],
												},
												min_age: {
													type: 'number',
													description:
														'Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads.',
													minimum: 13,
													maximum: 35,
												},
												max_age: {
													type: 'number',
													description:
														'Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string.',
													minimum: 13,
													maximum: 55,
												},
												languages: {
													type: 'array',
													description:
														'Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.',
													items: {
														type: 'string',
														description:
															'A language ID such as `en` or `es`.',
													},
												},
												advanced_demographics: {
													type: 'array',
													description:
														'Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.',
													items: {
														type: 'string',
														description: 'An advanced demographics ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Demographic targets support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE'],
												},
											},
											required: [],
										},
									},
									devices: {
										type: 'array',
										description:
											'Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.',
										items: {
											type: 'object',
											description:
												'One device target. The fields inside one entry are combined with AND.',
											properties: {
												os_type: {
													type: 'string',
													description:
														'Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`.',
													default: '',
													enum: ['', 'iOS', 'ANDROID', 'WEB'],
												},
												os_version_min: {
													type: 'string',
													description:
														'Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
												},
												os_version_max: {
													type: 'string',
													description:
														'Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
												},
												connection_type: {
													type: 'string',
													description:
														'Network connection type to target.',
													default: '',
													enum: ['', 'WIFI', 'CELL'],
												},
												carrier_id: {
													type: 'array',
													description:
														'Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.',
													items: {
														type: 'string',
														description: 'A mobile carrier ID.',
													},
												},
												marketing_name: {
													type: 'array',
													description:
														'Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.',
													items: {
														type: 'string',
														description: 'A device make ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Device targets support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE'],
												},
											},
											required: [],
										},
									},
									interests: {
										type: 'array',
										description:
											'Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.',
										items: {
											type: 'object',
											description: 'One interest target.',
											properties: {
												category_id: {
													type: 'array',
													description:
														'Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.',
													items: {
														type: 'string',
														description: 'An interest category ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE', 'EXCLUDE'],
												},
											},
											required: [],
										},
									},
									locations: {
										type: 'array',
										description:
											'Location targets (include only): location categories or point-radius circles.',
										items: {
											type: 'object',
											description: 'One location target.',
											properties: {
												circles: {
													type: 'array',
													description:
														'Point-radius circles to target. Up to 500 circles.',
													items: {
														type: 'object',
														description: 'One circle around a point.',
														properties: {
															latitude: {
																type: 'number',
																description:
																	'Latitude in decimal degrees. Required in each circle.',
															},
															longitude: {
																type: 'number',
																description:
																	'Longitude in decimal degrees. Required in each circle.',
															},
															radius: {
																type: 'number',
																description:
																	'Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.',
															},
															unit: {
																type: 'string',
																description:
																	'Unit of `radius`. Default: `METERS`.',
																default: '',
																enum: [
																	'',
																	'METERS',
																	'KILOMETERS',
																	'FEET',
																	'MILES',
																],
															},
														},
														required: [],
													},
												},
												location_type: {
													type: 'array',
													description:
														'Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.',
													items: {
														type: 'string',
														description: 'A location category ID.',
													},
												},
												proximity: {
													type: 'number',
													description:
														'Distance around the selected location categories. Required when you use `location_type`.',
												},
												proximity_unit: {
													type: 'string',
													description:
														'Unit of `proximity`. Required when you use `location_type`. Default: `METERS`.',
													default: '',
													enum: [
														'',
														'METERS',
														'KILOMETERS',
														'FEET',
														'MILES',
													],
												},
												operation: {
													type: 'string',
													description:
														'Location targets support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE'],
												},
											},
											required: [],
										},
									},
									segments: {
										type: 'array',
										description:
											'Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.',
										items: {
											type: 'object',
											description: 'One audience segment target.',
											properties: {
												segment_id: {
													type: 'array',
													description:
														'Audience segment IDs of the ad account.',
													items: {
														type: 'string',
														description: 'An audience segment ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Whether to include or exclude these segments.',
													default: '',
													enum: ['', 'INCLUDE', 'EXCLUDE'],
												},
											},
											required: [],
										},
									},
									app_install_states: {
										type: 'array',
										description:
											'Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.',
										items: {
											type: 'object',
											description: 'One app install state target.',
											properties: {
												state: {
													type: 'string',
													description: 'Install state to target.',
													default: '',
													enum: ['', 'INSTALLED', 'NOT_INSTALLED', 'ALL'],
												},
												snap_app_ids: {
													type: 'array',
													description:
														'Snap App IDs the install state applies to.',
													items: {
														type: 'string',
														description: 'A Snap App ID.',
													},
												},
											},
											required: [],
										},
									},
									regulated_content: {
										type: 'boolean',
										description:
											'Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.',
									},
									auto_expansion_options: {
										type: 'object',
										description:
											'Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.',
										properties: {
											interest_expansion_option: {
												type: 'object',
												description:
													'Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.',
												properties: {
													enabled: {
														type: 'boolean',
														description:
															'Whether interest expansion is on. Default: `true`.',
													},
												},
												required: [],
											},
											custom_audience_expansion_option: {
												type: 'object',
												description:
													'Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.',
												properties: {
													enabled: {
														type: 'boolean',
														description:
															'Whether custom audience expansion is on. Default: `true`.',
													},
												},
												required: [],
											},
											demographic_expansion_option: {
												type: 'object',
												description:
													'Demographic expansion settings for Smart targeting.',
												properties: {
													suggested_min_age: {
														type: 'number',
														description:
															'Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string.',
														minimum: 13,
														maximum: 55,
													},
												},
												required: [],
											},
											auto_expansion_type: {
												type: 'string',
												description:
													'`SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`.',
												default: '',
												enum: ['', 'SMART_TARGETING'],
											},
										},
										required: [],
									},
								},
								required: ['geos'],
							},
							placement_v2: {
								type: 'object',
								description:
									'Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2).',
								properties: {
									config: {
										type: 'string',
										description: 'Placement configuration.',
										enum: ['AUTOMATIC', 'CUSTOM'],
									},
									platforms: {
										type: 'string',
										description:
											'Platforms to place the ads on. Required with `CUSTOM`.',
										default: '',
										enum: ['', 'SNAPCHAT'],
									},
									snapchat_positions: {
										type: 'string',
										description:
											'Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads.',
										default: '',
										enum: [
											'',
											'INTERSTITIAL_USER',
											'INTERSTITIAL_CONTENT',
											'INTERSTITIAL_SPOTLIGHT',
											'INSTREAM',
											'PUBLIC_STORIES_INSTREAM',
											'CHAT_FEED',
											'FEED',
											'CAMERA',
											'POST_CAPTURE_CAROUSEL',
											'INSTREAM_SPOTLIGHT',
										],
									},
									inclusion: {
										type: 'object',
										description:
											'Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.',
										properties: {
											content_types: {
												type: 'string',
												description: 'Content types to include.',
												default: '',
												enum: [
													'',
													'NEWS',
													'ENTERTAINMENT',
													'SCIENCE_TECHNOLOGY',
													'BEAUTY_FASHION',
													'MENS_LIFESTYLE',
													'WOMENS_LIFESTYLE',
													'GAMING',
													'GENERAL_LIFESTYLE',
													'FOOD',
													'SPORTS',
													'YOUNG_BOLD',
												],
											},
										},
										required: [],
									},
									exclusion: {
										type: 'object',
										description:
											'Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.',
										properties: {
											content_types: {
												type: 'string',
												description: 'Content types to exclude.',
												default: '',
												enum: [
													'',
													'NEWS',
													'ENTERTAINMENT',
													'SCIENCE_TECHNOLOGY',
													'BEAUTY_FASHION',
													'MENS_LIFESTYLE',
													'WOMENS_LIFESTYLE',
													'GAMING',
													'GENERAL_LIFESTYLE',
													'FOOD',
													'SPORTS',
													'YOUNG_BOLD',
												],
											},
										},
										required: [],
									},
								},
								required: ['config'],
							},
							billing_event: {
								type: 'string',
								description:
									'Billing event. Always `IMPRESSION`, whatever the optimization goal.',
								enum: ['IMPRESSION'],
							},
							bid_strategy: {
								type: 'string',
								description:
									'Bidding strategy. `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST` need `bid_micro`. `TARGET_COST` is not available with SKAdNetwork. The deprecated `MIN_ROAS` strategy is not offered. See [Bid strategy](https://developers.snap.com/marketing-api/Ads-API/ad-squads#bid-strategy).',
								enum: ['AUTO_BID', 'LOWEST_COST_WITH_MAX_BID', 'TARGET_COST'],
							},
							bid_micro: {
								type: 'number',
								description:
									'Max bid or target cost in micro-currency (1.00 = 1000000). Required for `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST`, optional for `AUTO_BID`. Minimum 10000; the maximum depends on the ad account currency (for example 5000000000 for USD and EUR). For `IMPRESSIONS` it is a CPM cap; for other goals it is a target that can be exceeded.',
								minimum: 10_000,
							},
							daily_budget_micro: {
								type: 'number',
								description:
									'Daily budget in micro-currency (1.00 = 1000000). Minimum 5000000. Send exactly one of `daily_budget_micro` and `lifetime_budget_micro`.',
								minimum: 5_000_000,
							},
							lifetime_budget_micro: {
								type: 'number',
								description:
									'Lifetime budget in micro-currency (1.00 = 1000000). Send exactly one of `daily_budget_micro` and `lifetime_budget_micro`. Required instead of the daily budget when you use `ad_scheduling_config`. Needs both `start_time` and `end_time`.',
							},
							delivery_constraint: {
								type: 'string',
								description:
									'Type of delivery. Use `DAILY_BUDGET` with `daily_budget_micro` and `LIFETIME_BUDGET` with `lifetime_budget_micro`. The Reach and Frequency value (beta, allowlisted) is not offered.',
								enum: ['DAILY_BUDGET', 'LIFETIME_BUDGET'],
							},
							start_time: {
								type: 'string',
								description: 'When the ad squad starts delivering.',
							},
							end_time: {
								type: 'string',
								description:
									'When the ad squad stops delivering. Must be after `start_time`. Required when you use `lifetime_budget_micro`: without it Snapchat returns error `E2761`.',
							},
							optimization_goal: {
								type: 'string',
								description:
									'Goal the delivery optimizes for. It also changes how `bid_micro` is read. `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE` need `app_install_states` targeting. Not every goal is available for every campaign objective, ad type or pixel/app; check the eligibility endpoints. The attribute table lists 16 values; the other 8 come from the optimization goal, campaign objective and Smart Audience tables. See [Squad optimization goals](https://developers.snap.com/marketing-api/Ads-API/ad-squads#squad-optimization-goals).',
								enum: [
									'IMPRESSIONS',
									'SWIPES',
									'APP_INSTALLS',
									'VIDEO_VIEWS',
									'VIDEO_VIEWS_15_SEC',
									'USES',
									'STORY_OPENS',
									'PIXEL_PAGE_VIEW',
									'PIXEL_ADD_TO_CART',
									'LANDING_PAGE_VIEW',
									'LEAD_FORM_SUBMISSIONS',
									'PIXEL_PURCHASE',
									'PIXEL_SIGNUP',
									'APP_ADD_TO_CART',
									'APP_PURCHASE',
									'APP_SIGNUP',
									'APP_REENGAGE_OPEN',
									'APP_REENGAGE_PURCHASE',
									'PIXEL_PURCHASE_VO',
									'APP_PURCHASE_VO',
									'APP_REENGAGE_ADD_TO_CART',
									'APP_LEVEL_COMPLETE',
									'APP_ACHIEVEMENT_UNLOCKED',
									'APP_AD_VIEW',
								],
							},
							conversion_window: {
								type: 'string',
								description:
									'Delivery optimization window. If it is left out on creation, it is set to `SWIPE_28DAY_VIEW_1DAY` and the response has the warning `CONVERSION_WINDOW_NULL_AUTO_SET`.',
								default: '',
								enum: ['', 'SWIPE_28DAY_VIEW_1DAY', 'SWIPE_7DAY'],
							},
							pixel_id: {
								type: 'string',
								description:
									'The Snapchat ID of the Snap Pixel linked to the ad squad.',
							},
							child_ad_type: {
								type: 'string',
								description:
									'Ad type used in the ad squad. If not set, it is set when the first ad is added; after that it cannot be changed.',
								default: '',
								enum: [
									'',
									'SNAP_AD',
									'LONGFORM_VIDEO',
									'APP_INSTALL',
									'REMOTE_WEBPAGE',
									'DEEP_LINK',
									'STORY',
									'AD_TO_LENS',
									'AD_TO_CALL',
									'AD_TO_MESSAGE',
									'FILTER',
									'LENS',
									'LENS_WEB_VIEW',
									'LENS_APP_INSTALL',
									'LENS_DEEP_LINK',
									'LENS_LONGFORM_VIDEO',
									'COLLECTION',
								],
							},
							forced_view_setting: {
								type: 'string',
								description:
									'Whether the ad squad contains creatives that can serve as a Commercial.',
								default: '',
								enum: ['', 'FULL_DURATION', 'SIX_SECONDS', 'NONE'],
							},
							story_ad_creative_type: {
								type: 'string',
								description:
									'Creative type used in Dynamic Story Ads. Required when you use Dynamic Story Ads.',
								default: '',
								enum: ['', 'APP_INSTALL', 'WEB_VIEW', 'DEEP_LINK'],
							},
							brand_safety_config: {
								type: 'object',
								description:
									'Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.',
								properties: {
									inventory_option: {
										type: 'string',
										description:
											'`LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`.',
										default: '',
										enum: ['', 'FULL_INVENTORY', 'LIMITED_INVENTORY'],
									},
								},
								required: [],
							},
							cap_and_exclusion_config: {
								type: 'object',
								description:
									'Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).',
								properties: {
									frequency_cap_config: {
										type: 'array',
										description: 'Frequency cap rules.',
										items: {
											type: 'object',
											description: 'One frequency cap rule.',
											properties: {
												frequency_cap_count: {
													type: 'number',
													description:
														'Number of times an ad is shown to a user in the interval.',
												},
												frequency_cap_type: {
													type: 'string',
													description:
														'What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`.',
													default: '',
													enum: ['', 'IMPRESSIONS'],
												},
												time_interval: {
													type: 'number',
													description:
														'Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.',
												},
												frequency_cap_interval: {
													type: 'string',
													description: 'Unit of `time_interval`.',
													default: '',
													enum: ['', 'HOURS', 'DAYS'],
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
							ad_scheduling_config: {
								type: 'object',
								description:
									"Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.",
								properties: {
									monday: {
										type: 'object',
										description: 'Hours to run ads on Monday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									tuesday: {
										type: 'object',
										description: 'Hours to run ads on Tuesday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									wednesday: {
										type: 'object',
										description: 'Hours to run ads on Wednesday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									thursday: {
										type: 'object',
										description: 'Hours to run ads on Thursday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									friday: {
										type: 'object',
										description: 'Hours to run ads on Friday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									saturday: {
										type: 'object',
										description: 'Hours to run ads on Saturday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									sunday: {
										type: 'object',
										description: 'Hours to run ads on Sunday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
								},
								required: [],
							},
							pacing_type: {
								type: 'string',
								description:
									'Pacing. Default: `STANDARD`. `ACCELERATED` needs `bid_strategy` `LOWEST_COST_WITH_MAX_BID`, a `bid_micro`, and one of the goals `IMPRESSIONS`, `USES`, `SWIPES`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `STORY_OPENS`.',
								default: '',
								enum: ['', 'STANDARD', 'ACCELERATED'],
							},
							measurement_provider_names: {
								type: 'string',
								description:
									'Approved third-party measurement providers. Auto-tags all ads in the ad squad.',
								default: '',
								enum: ['', 'DOUBLEVERIFY'],
							},
							event_sources: {
								type: 'object',
								description:
									'Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).',
								properties: {
									MOBILE_APP: {
										type: 'array',
										description: 'A list with a single Snap App ID.',
										items: { type: 'string', description: 'A Snap App ID.' },
									},
								},
								required: [],
							},
							skadnetwork_properties: {
								type: 'object',
								description:
									'SKAdNetwork settings. See [SKAdNetwork tracking](https://developers.snap.com/marketing-api/Ads-API/ad-squads#skadnetwork-tracking).',
								properties: {
									enroll_action: {
										type: 'string',
										description:
											'`OPT_IN` enrolls the ad squad in SKAdNetwork tracking. Enrollment is possible only at creation. It needs a free Apple Campaign ID, `event_sources` set to the Snap App ID and iOS-only targeting.',
										default: '',
										enum: ['', 'OPT_IN'],
									},
									enable_skoverlay: {
										type: 'boolean',
										description:
											'Whether the Apple SKOverlay is enabled. Needed for App Install creatives in an ad squad enrolled in SKAdNetwork.',
									},
									status: {
										type: 'string',
										description:
											'SKAdNetwork enrollment status. The ad squad attribute table marks it read-only, but when the campaign enforces SKAdNetwork through `mobile_app_properties`, the docs require `ENROLLED` here (error `E2941` otherwise).',
										default: '',
										enum: ['', 'ENROLLED', 'NEVER_ENROLLED', 'WITHDRAWN'],
									},
									ecid_enrollment_status: {
										type: 'string',
										description:
											'Apple Campaign ID status. When the campaign enforces SKAdNetwork through `mobile_app_properties`, the docs require `ATTACHED` here.',
										default: '',
										enum: ['', 'ATTACHED', 'DETACHED'],
									},
								},
								required: [],
							},
							campaign_budget_optimization_properties: {
								type: 'object',
								description:
									'Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).',
								properties: {
									daily_min_spend_micro: {
										type: 'number',
										description:
											'Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).',
									},
									daily_max_spend_micro: {
										type: 'number',
										description:
											'Maximum daily spend. In micro-currency (1.00 = 1000000).',
									},
									lifetime_min_spend_micro: {
										type: 'number',
										description:
											'Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).',
									},
									lifetime_max_spend_micro: {
										type: 'number',
										description:
											'Maximum lifetime spend. In micro-currency (1.00 = 1000000).',
									},
								},
								required: [],
							},
						},
						required: [
							'campaign_id',
							'name',
							'type',
							'targeting',
							'placement_v2',
							'billing_event',
							'bid_strategy',
							'delivery_constraint',
							'optimization_goal',
						],
					},
				},
			},
			required: ['campaign_id', 'adsquads'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.',
				},
				request_id: { type: 'string', description: 'Snapchat ID of the request.' },
				adsquads: {
					type: 'array',
					description: 'Ad squad results, one item per ad squad.',
					items: {
						type: 'object',
						description: 'Result for one ad squad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'Status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'Why this item failed, as `Error code: <code>, message: <message>`. Present only when `sub_request_status` is `ERROR`.',
							},
							sub_request_warnings: {
								type: 'array',
								description: 'Warnings for an ad squad that was created anyway.',
								items: {
									type: 'object',
									description: 'One warning.',
									properties: {
										code: {
											type: 'string',
											description:
												'Warning code. Values: `CONVERSION_WINDOW_NULL_AUTO_SET`, `ADSQUAD_DATES_OUTSIDE_CAMPAIGN_WINDOW`.',
										},
										message: {
											type: 'string',
											description: 'Warning message.',
										},
									},
									required: [],
								},
							},
							adsquad: {
								type: 'object',
								description: 'The ad squad.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad squad.',
									},
									updated_at: {
										type: 'string',
										description: 'When the ad squad was last updated.',
									},
									created_at: {
										type: 'string',
										description: 'When the ad squad was created.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad squad. The docs show it only in a response example.',
									},
									created_by_user: {
										type: 'string',
										description:
											'ID of the user who created the ad squad. The docs show it only in a response example.',
									},
									name: { type: 'string', description: 'Ad squad name.' },
									status: {
										type: 'string',
										description:
											'Configured ad squad status. Values: `ACTIVE`, `PAUSED`.',
									},
									effective_status: {
										type: 'string',
										description:
											'Effective status, taking the parent entities into account. Values seen in the docs: `ACTIVE`, `PAUSED`.',
									},
									campaign_id: {
										type: 'string',
										description: 'The Snapchat ID of the parent campaign.',
									},
									type: {
										type: 'string',
										description:
											'Ad squad type. Values: `SNAP_ADS`, `LENS`, `FILTER`.',
									},
									targeting: {
										type: 'object',
										description:
											'Targeting spec of the ad squad. Requests with `targeting_v2=ENABLED` return it in the compact style. When the ad squad has more than 500 targeting criteria, the moved criteria are missing and `separated_types` lists their types. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec).',
										properties: {
											geos: {
												type: 'array',
												description:
													'Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.',
												items: {
													type: 'object',
													description:
														'One geo target. The fields inside one entry are combined with AND.',
													properties: {
														country_code: {
															type: 'string',
															description:
																'ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).',
														},
														region_id: {
															type: 'array',
															description:
																'Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat region or state ID.',
															},
														},
														metro_id: {
															type: 'array',
															description:
																'Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat metro (DMA) ID.',
															},
														},
														postal_code: {
															type: 'array',
															description:
																'Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.',
															items: {
																type: 'string',
																description:
																	'A postal or zip code.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude this geo target. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											demographics: {
												type: 'array',
												description:
													'Demographic targets (include only). Required when you target more than one country.',
												items: {
													type: 'object',
													description:
														'One demographic target. The fields inside one entry are combined with AND.',
													properties: {
														gender: {
															type: 'string',
															description:
																'Gender to target. Leave it out to target all genders. Values: `MALE`, `FEMALE`, `OTHER`.',
														},
														age_groups: {
															type: 'array',
															description:
																'Predefined age groups to target. Use either age groups or `min_age`/`max_age`. Values: `13-17`, `18-20`, `21-24`, `25-34`, `35+`.',
															items: {
																type: 'string',
																description:
																	'One value from the list above.',
															},
														},
														min_age: {
															type: 'string',
															description:
																'Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads. Returned as a string, for example "18".',
														},
														max_age: {
															type: 'string',
															description:
																'Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string. Returned as a string, for example "18".',
														},
														languages: {
															type: 'array',
															description:
																'Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.',
															items: {
																type: 'string',
																description:
																	'A language ID such as `en` or `es`.',
															},
														},
														advanced_demographics: {
															type: 'array',
															description:
																'Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An advanced demographics ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Demographic targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											devices: {
												type: 'array',
												description:
													'Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.',
												items: {
													type: 'object',
													description:
														'One device target. The fields inside one entry are combined with AND.',
													properties: {
														os_type: {
															type: 'string',
															description:
																'Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`. Values: `iOS`, `ANDROID`, `WEB`.',
														},
														os_version_min: {
															type: 'string',
															description:
																'Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														os_version_max: {
															type: 'string',
															description:
																'Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														connection_type: {
															type: 'string',
															description:
																'Network connection type to target. Values: `WIFI`, `CELL`.',
														},
														carrier_id: {
															type: 'array',
															description:
																'Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.',
															items: {
																type: 'string',
																description: 'A mobile carrier ID.',
															},
														},
														marketing_name: {
															type: 'array',
															description:
																'Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.',
															items: {
																type: 'string',
																description: 'A device make ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Device targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											interests: {
												type: 'array',
												description:
													'Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.',
												items: {
													type: 'object',
													description: 'One interest target.',
													properties: {
														category_id: {
															type: 'array',
															description:
																'Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An interest category ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											locations: {
												type: 'array',
												description:
													'Location targets (include only): location categories or point-radius circles.',
												items: {
													type: 'object',
													description: 'One location target.',
													properties: {
														circles: {
															type: 'array',
															description:
																'Point-radius circles to target. Up to 500 circles.',
															items: {
																type: 'object',
																description:
																	'One circle around a point.',
																properties: {
																	latitude: {
																		type: 'number',
																		description:
																			'Latitude in decimal degrees. Required in each circle.',
																	},
																	longitude: {
																		type: 'number',
																		description:
																			'Longitude in decimal degrees. Required in each circle.',
																	},
																	radius: {
																		type: 'number',
																		description:
																			'Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.',
																	},
																	unit: {
																		type: 'string',
																		description:
																			'Unit of `radius`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
																	},
																},
																required: [],
															},
														},
														location_type: {
															type: 'array',
															description:
																'Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.',
															items: {
																type: 'string',
																description:
																	'A location category ID.',
															},
														},
														proximity: {
															type: 'number',
															description:
																'Distance around the selected location categories. Required when you use `location_type`.',
														},
														proximity_unit: {
															type: 'string',
															description:
																'Unit of `proximity`. Required when you use `location_type`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
														},
														operation: {
															type: 'string',
															description:
																'Location targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											segments: {
												type: 'array',
												description:
													'Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.',
												items: {
													type: 'object',
													description: 'One audience segment target.',
													properties: {
														segment_id: {
															type: 'array',
															description:
																'Audience segment IDs of the ad account.',
															items: {
																type: 'string',
																description:
																	'An audience segment ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these segments. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											app_install_states: {
												type: 'array',
												description:
													'Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.',
												items: {
													type: 'object',
													description: 'One app install state target.',
													properties: {
														state: {
															type: 'string',
															description:
																'Install state to target. Values: `INSTALLED`, `NOT_INSTALLED`, `ALL`.',
														},
														snap_app_ids: {
															type: 'array',
															description:
																'Snap App IDs the install state applies to.',
															items: {
																type: 'string',
																description: 'A Snap App ID.',
															},
														},
													},
													required: [],
												},
											},
											regulated_content: {
												type: 'boolean',
												description:
													'Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.',
											},
											auto_expansion_options: {
												type: 'object',
												description:
													'Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.',
												properties: {
													interest_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether interest expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													custom_audience_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether custom audience expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													demographic_expansion_option: {
														type: 'object',
														description:
															'Demographic expansion settings for Smart targeting.',
														properties: {
															suggested_min_age: {
																type: 'string',
																description:
																	'Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string. Returned as a string, for example "18".',
															},
														},
														required: [],
													},
													auto_expansion_type: {
														type: 'string',
														description:
															'`SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`. Values: `SMART_TARGETING`.',
													},
												},
												required: [],
											},
											enable_targeting_expansion: {
												type: 'boolean',
												description:
													'Deprecated. Replaced by `auto_expansion_options`. Still returned by the API.',
											},
											product_audiences: {
												type: 'array',
												description:
													'Product audiences for Dynamic Product Ads. Responses usually return an empty list. The docs show this key only in examples, with no attribute table.',
												items: {
													type: 'object',
													description:
														'One product audience, as shown in the docs examples.',
													properties: {
														product_set: {
															type: 'string',
															description: 'ID of the product set.',
														},
														event_type: {
															type: 'string',
															description:
																'Event type. Values seen in the docs examples: `PAGE_VIEW`, `ADD_CART`, `PURCHASE`, `VIEW_CONTENT`.',
														},
														retention_seconds: {
															type: 'number',
															description:
																'Look-back window in seconds.',
														},
														operation: {
															type: 'string',
															description:
																'Whether the audience is included or excluded. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											separated_types: {
												type: 'array',
												description:
													'Targeting types moved to the separate targeting spec resource because the ad squad has more than 500 targeting criteria, for example `GEO`. When this is set, the moved criteria are not returned here.',
												items: {
													type: 'string',
													description:
														'A targeting type, for example `GEO`.',
												},
											},
										},
										required: [],
									},
									targeting_reach_status: {
										type: 'string',
										description:
											'Whether the targeting reaches enough users. Value seen in the docs: `VALID`.',
									},
									placement: {
										type: 'string',
										description:
											'Deprecated. Legacy placement, replaced by `placement_v2`. Values: `SNAP_ADS`, `USER_STORIES`, `CONTENT`, `DISCOVER_FEED`, `CAMERA`.',
									},
									placement_v2: {
										type: 'object',
										description:
											'Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2).',
										properties: {
											config: {
												type: 'string',
												description:
													'Placement configuration. Required when you send `placement_v2`. Values: `AUTOMATIC`, `CUSTOM`.',
											},
											platforms: {
												type: 'array',
												description:
													'Platforms to place the ads on. Required with `CUSTOM`. Values: `SNAPCHAT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											snapchat_positions: {
												type: 'array',
												description:
													'Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads. Values: `INTERSTITIAL_USER`, `INTERSTITIAL_CONTENT`, `INTERSTITIAL_SPOTLIGHT`, `INSTREAM`, `PUBLIC_STORIES_INSTREAM`, `CHAT_FEED`, `FEED`, `CAMERA`, `POST_CAPTURE_CAROUSEL`, `INSTREAM_SPOTLIGHT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											inclusion: {
												type: 'object',
												description:
													'Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to include. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
													premium_content_bundle_ids: {
														type: 'array',
														description:
															'Premium content bundle IDs for commercials. The docs show this key only in a placement example.',
														items: {
															type: 'string',
															description:
																'A premium content bundle ID.',
														},
													},
												},
												required: [],
											},
											exclusion: {
												type: 'object',
												description:
													'Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to exclude. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									billing_event: {
										type: 'string',
										description: 'Billing event. Values: `IMPRESSION`.',
									},
									bid_micro: {
										type: 'number',
										description:
											'Max bid or target cost in micro-currency (1.00 = 1000000).',
									},
									auto_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									target_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									bid_strategy: {
										type: 'string',
										description:
											'Bidding strategy. `MIN_ROAS` is deprecated (10 February 2025) and may appear on old ad squads. Values: `AUTO_BID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`, `MIN_ROAS`.',
									},
									roas_value_micro: {
										type: 'number',
										description:
											'Deprecated (10 February 2025, with `MIN_ROAS`). Minimum ROAS in micro-currency.',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'Daily budget in micro-currency (1.00 = 1000000).',
									},
									lifetime_budget_micro: {
										type: 'number',
										description:
											'Lifetime budget in micro-currency (1.00 = 1000000).',
									},
									start_time: {
										type: 'string',
										description: 'When the ad squad starts delivering.',
									},
									end_time: {
										type: 'string',
										description: 'When the ad squad stops delivering.',
									},
									optimization_goal: {
										type: 'string',
										description:
											'Optimization goal. Values: `IMPRESSIONS`, `SWIPES`, `APP_INSTALLS`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `USES`, `STORY_OPENS`, `PIXEL_PAGE_VIEW`, `PIXEL_ADD_TO_CART`, `LANDING_PAGE_VIEW`, `LEAD_FORM_SUBMISSIONS`, `PIXEL_PURCHASE`, `PIXEL_SIGNUP`, `APP_ADD_TO_CART`, `APP_PURCHASE`, `APP_SIGNUP`, `APP_REENGAGE_OPEN`, `APP_REENGAGE_PURCHASE`, `PIXEL_PURCHASE_VO`, `APP_PURCHASE_VO`, `APP_REENGAGE_ADD_TO_CART`, `APP_LEVEL_COMPLETE`, `APP_ACHIEVEMENT_UNLOCKED`, `APP_AD_VIEW`.',
									},
									conversion_window: {
										type: 'string',
										description:
											'Delivery optimization window. Values: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
									},
									pixel_id: {
										type: 'string',
										description: 'The Snapchat ID of the linked Snap Pixel.',
									},
									event_sources: {
										type: 'object',
										description:
											'Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).',
										properties: {
											MOBILE_APP: {
												type: 'array',
												description: 'A list with a single Snap App ID.',
												items: {
													type: 'string',
													description: 'A Snap App ID.',
												},
											},
										},
										required: [],
									},
									delivery_constraint: {
										type: 'string',
										description:
											'Type of delivery. Values: `DAILY_BUDGET`, `LIFETIME_BUDGET`, `REACH_AND_FREQUENCY`.',
									},
									pacing_type: {
										type: 'string',
										description: 'Pacing. Values: `STANDARD`, `ACCELERATED`.',
									},
									creation_state: {
										type: 'string',
										description:
											'Creation state. Value seen in the docs: `PUBLISHED`.',
									},
									delivery_status: {
										type: 'array',
										description:
											'Reasons that affect delivery. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `INVALID_TARGETING_REACH_STATUS`, `INVALID_PENDING_TARGETING_REACH_STATUS`, `INVALID_AD_SQUAD_HAS_NO_ACTIVE_ADS`, `INVALID_AD_SQUAD_WIREOBJECT`, `INVALID_INTERNAL_PLACEMENT`, `INVALID_AD_SQUAD_HAS_UNSUPPORTED_AD_TYPE`, `INVALID_UNSUPPORTED_AD_SQUAD_TYPE`, `INVALID_AD_SQUAD_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_SQUAD_REALTIME_LIFETIME_SPEND`, `INVALID_AD_SQUAD_DAILY_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_DAILY_SPEND`, `INVALID_AD_SQUAD_RESERVED_STATUS_NOT_ACTIVE`, `NOT_DELIVERING_AD_CONTAINS_INVALID_AUDIENCE`, `LEARNING PHASE`.',
										items: {
											type: 'string',
											description: 'One delivery status value.',
										},
									},
									skadnetwork_properties: {
										type: 'object',
										description: 'SKAdNetwork enrollment of the ad squad.',
										properties: {
											status: {
												type: 'string',
												description:
													'SKAdNetwork enrollment status. Values: `ENROLLED`, `NEVER_ENROLLED`, `WITHDRAWN`.',
											},
											enable_skoverlay: {
												type: 'boolean',
												description:
													'Whether the Apple SKOverlay is enabled.',
											},
											ecid_enrollment_status: {
												type: 'string',
												description:
													'Whether an Apple Campaign ID is attached. Values: `ATTACHED`, `DETACHED`.',
											},
										},
										required: [],
									},
									brand_safety_config: {
										type: 'object',
										description:
											'Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.',
										properties: {
											inventory_option: {
												type: 'string',
												description:
													'`LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`. Values: `FULL_INVENTORY`, `LIMITED_INVENTORY`.',
											},
										},
										required: [],
									},
									child_ad_type: {
										type: 'string',
										description:
											'Ad type used in the ad squad. Values: `SNAP_AD`, `LONGFORM_VIDEO`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `LENS_LONGFORM_VIDEO`, `COLLECTION`.',
									},
									forced_view_setting: {
										type: 'string',
										description:
											'Whether the ad squad contains creatives that can serve as a Commercial. Values: `FULL_DURATION`, `SIX_SECONDS`, `NONE`.',
									},
									story_ad_creative_type: {
										type: 'string',
										description:
											'Creative type used in Dynamic Story Ads. Values: `APP_INSTALL`, `WEB_VIEW`, `DEEP_LINK`.',
									},
									measurement_provider_names: {
										type: 'array',
										description:
											'Third-party measurement providers. Values: `DOUBLEVERIFY`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									cap_and_exclusion_config: {
										type: 'object',
										description:
											'Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).',
										properties: {
											frequency_cap_config: {
												type: 'array',
												description: 'Frequency cap rules.',
												items: {
													type: 'object',
													description: 'One frequency cap rule.',
													properties: {
														frequency_cap_count: {
															type: 'number',
															description:
																'Number of times an ad is shown to a user in the interval.',
														},
														frequency_cap_type: {
															type: 'string',
															description:
																'What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`. Values: `IMPRESSIONS`.',
														},
														time_interval: {
															type: 'number',
															description:
																'Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.',
														},
														frequency_cap_interval: {
															type: 'string',
															description:
																'Unit of `time_interval`. Values: `HOURS`, `DAYS`.',
														},
													},
													required: [],
												},
											},
											is_industry_exclusive: {
												type: 'boolean',
												description:
													'Industry exclusivity flag. The docs show it only in a Reach and Frequency response example.',
											},
											is_industry_competitively_separated: {
												type: 'boolean',
												description:
													'Competitive separation flag. The docs show it only in a Reach and Frequency response example.',
											},
										},
										required: [],
									},
									ad_scheduling_config: {
										type: 'object',
										description:
											"Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.",
										properties: {
											monday: {
												type: 'object',
												description: 'Hours to run ads on Monday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											tuesday: {
												type: 'object',
												description: 'Hours to run ads on Tuesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											wednesday: {
												type: 'object',
												description: 'Hours to run ads on Wednesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											thursday: {
												type: 'object',
												description: 'Hours to run ads on Thursday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											friday: {
												type: 'object',
												description: 'Hours to run ads on Friday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											saturday: {
												type: 'object',
												description: 'Hours to run ads on Saturday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											sunday: {
												type: 'object',
												description: 'Hours to run ads on Sunday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									campaign_budget_optimization_properties: {
										type: 'object',
										description:
											'Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).',
										properties: {
											daily_min_spend_micro: {
												type: 'number',
												description:
													'Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).',
											},
											daily_max_spend_micro: {
												type: 'number',
												description:
													'Maximum daily spend. In micro-currency (1.00 = 1000000).',
											},
											lifetime_min_spend_micro: {
												type: 'number',
												description:
													'Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).',
											},
											lifetime_max_spend_micro: {
												type: 'number',
												description:
													'Maximum lifetime spend. In micro-currency (1.00 = 1000000).',
											},
										},
										required: [],
									},
									included_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.inclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									excluded_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.exclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									reach_and_frequency_status: {
										type: 'string',
										description:
											'Reach and Frequency booking status (beta, allowlisted ad accounts only). Values: `PENDING`, `ACTIVE`, `FAILED`.',
									},
									reach_goal: {
										type: 'number',
										description:
											'Reach goal of a Reach and Frequency booking (beta).',
									},
									impression_goal: {
										type: 'number',
										description:
											'Impression goal of a Reach and Frequency booking (beta).',
									},
									reach_and_frequency_rate_micro: {
										type: 'number',
										description:
											'Reach and Frequency rate in micro-currency (beta). The docs show it only in a response example.',
									},
									delivery_properties_version: {
										type: 'number',
										description:
											'Version number of the delivery properties. The docs show it only in a response example, with no description.',
									},
									deleted: {
										type: 'boolean',
										description:
											'Whether the ad squad is deleted. Returned only when you request `read_deleted_entities`.',
									},
									separated_types: {
										type: 'array',
										description:
											'Targeting types moved to the separate targeting spec resource (more than 500 criteria). The attribute table lists it on the ad squad; the response examples show it inside `targeting`.',
										items: {
											type: 'string',
											description: 'A targeting type, for example `GEO`.',
										},
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'createCampaign',
		label: 'Create campaigns',
		description: 'Creates one or more campaigns in a Snapchat ad account.',
		context:
			'---\nname: createCampaign\ndescription: Creates one or more campaigns in a Snapchat ad account.\n---\n\n# Create campaigns\n\nCalls `POST /adaccounts/{ad_account_id}/campaigns` with the body `{"campaigns": [...]}`. Creates every campaign in the `campaigns` list in one request.\n\n## Required IDs\n\n- `ad_account_id`: get it from the listAdAccounts endpoint. That endpoint needs an organization ID from the listOrganizations endpoint.\n- Each campaign item also has its own `ad_account_id`. Send the same value as the path input.\n\n## Batch\n\n- Up to 30 campaigns per request, all in the same ad account.\n- Snapchat returns one `campaigns` item per campaign, with `sub_request_status`, the created `campaign` and, when that item failed, `sub_request_error_reason`.\n\n## Required and conditional fields per campaign\n\n- Always: `ad_account_id`, `name`, `status`, `start_time`.\n- Smart Budgets: `pacing_level` `CAMPAIGN` needs `shared_properties`, `buy_model` `AUCTION`, and at least one of `daily_budget_micro` and `lifetime_spend_cap_micro`. Inside `shared_properties`, `shared_optimization_goal` and `shared_ad_squad_bid_strategy` are required, and `shared_pixel_id` is required with `PIXEL_PURCHASE`. Smart Budgets cannot be used with Dynamic Ads.\n- App install tracking: `measurement_spec` is needed for campaigns with `APP_INSTALL`, `DEEP_LINK`, `LENS_APP_INSTALL` or `LENS_DEEP_LINK` ads, and for `STORY` ads that swipe up to an app install or deep link. Set it at creation.\n- Housing, credit or employment (HCE) ads: `regulations.restricted_delivery_signals` `true`. Political ads may need `regulations.candidate_ballot_information` in some states. Both must first be enabled at the ad account level.\n- Dynamic Product Ads: `product_properties.catalog_id`.\n- SKAdNetwork: with `mobile_app_properties.skad_network_status` `ENROLLED`, `app_optimization_type` and `mobile_app_id` are required.\n\n## Money\n\nBudgets are in micro-currency: 1.00 of the ad account currency is 1,000,000. The campaign daily budget must be at least 0.25 times the sum of its ad squad budgets.\n\n## Not sent by this endpoint\n\n- `objective` is deprecated and replaced by `objective_v2_properties`. Snapchat still fills `objective` in the response.\n- `promotion_type` `PROMOTE_PLACES` is generally not available to create through the API.\n- `reserved_type` (Reach & Frequency, a beta feature for whitelisted ad accounts) is not an input. `buy_model` `RESERVED` is offered because the docs list it, but a Reach & Frequency campaign also needs `reserved_type` and `objective`.\n- `creation_state` appears in the docs\' request example but has no description or value list, so it is not an input. Snapchat returns it.\n\n## Transformations\n\nThe `campaigns` list goes through the app\'s `stripEmpty` function. It removes empty values (`null`, empty text, empty lists and objects) inside the items and keeps `false`, `0` and every filled value. One runtime fills omitted inputs with empty values, and Snapchat would reject or store them.\n\n## Annotations\n\nAll hints are false: the call only adds new campaigns and changes no existing data.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/campaigns#create-a-campaign, https://developers.snap.com/marketing-api/Ads-API/campaigns#campaign-attributes, https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets, https://developers.snap.com/marketing-api/Ads-API/api-patterns#entity-request-limits\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				ad_account_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad account to create the campaigns in. Get it from the listAdAccounts endpoint.',
				},
				campaigns: {
					type: 'array',
					description:
						'The campaigns to create, all in the ad account `ad_account_id`. Up to 30 campaigns per request. Snapchat returns one result item per campaign, in the same order.',
					items: {
						type: 'object',
						description: 'A campaign to create.',
						properties: {
							ad_account_id: {
								type: 'string',
								description:
									'The Snapchat ID of the ad account. Use the same value as the `ad_account_id` path input.',
							},
							name: {
								type: 'string',
								description: 'The campaign name. Maximum 375 characters.',
								maximum: 375,
							},
							status: {
								type: 'string',
								description: 'The campaign status.',
								enum: ['ACTIVE', 'PAUSED'],
							},
							start_time: {
								type: 'string',
								description: 'When the campaign starts (ISO 8601 date and time).',
							},
							end_time: {
								type: 'string',
								description:
									'When the campaign ends (ISO 8601 date and time). Must be after `start_time`.',
							},
							daily_budget_micro: {
								type: 'number',
								description:
									'The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000 (see [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values)). The campaign daily budget must be at least 0.25 times the sum of its ad squad budgets. With `pacing_level` `CAMPAIGN`, at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required. The editable attributes table gives a minimum of 20,000,000 (20.00) for updates; the create docs state no minimum.',
							},
							lifetime_spend_cap_micro: {
								type: 'number',
								description:
									'The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000. It can be increased or removed; a lower cap must be at least 1.1 times the amount already spent. With `pacing_level` `CAMPAIGN`, at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required.',
							},
							measurement_spec: {
								type: 'object',
								description:
									'The apps to track for app install and post-install attribution. Needed for campaigns with `APP_INSTALL`, `DEEP_LINK`, `LENS_APP_INSTALL` or `LENS_DEEP_LINK` ads, and `STORY` ads that swipe up to an app install or deep link. Set it when you create the campaign: attribution needs it from the start.',
								properties: {
									ios_app_id: {
										type: 'string',
										description:
											'The App Store ID of the iOS app, for example `1234`.',
									},
									android_app_url: {
										type: 'string',
										description:
											'The package name of the Android app, for example `com.snapchat.android`. It is a package name, not a web URL.',
									},
								},
								required: [],
							},
							objective_v2_properties: {
								type: 'object',
								description:
									'The campaign objective. It replaces the deprecated `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals the ad squads can use.',
								properties: {
									objective_v2_type: {
										type: 'string',
										description: 'The objective type.',
										default: '',
										enum: [
											'',
											'AWARENESS_AND_ENGAGEMENT',
											'SALES',
											'TRAFFIC',
											'APP_PROMOTION',
											'LEADS',
										],
									},
									promotion_type: {
										type: 'string',
										description:
											'The promotion type. `PROMOTE_PLACES` is generally not available to create through the API. The business logic table also names `PROMOTE_STORIES`, which is not an accepted value here.',
										default: '',
										enum: [
											'',
											'PROMOTE_PLACES',
											'PROMOTE_SHOWS',
											'APP_INSTALL',
											'APP_REENGAGEMENT',
										],
									},
								},
								required: [],
							},
							buy_model: {
								type: 'string',
								description:
									'The buy model. Default `AUCTION`. `RESERVED` is for Reach & Frequency campaigns, a beta feature available only to whitelisted ad accounts (see [Reach & Frequency](https://developers.snap.com/marketing-api/Ads-API/reach-and-frequency)). Smart Budgets (`pacing_level` `CAMPAIGN`) need `AUCTION`. Campaigns with `RESERVED` generally cannot be modified through the API.',
								default: '',
								enum: ['', 'AUCTION', 'RESERVED'],
							},
							regulations: {
								type: 'object',
								description:
									'The regulation settings. Each setting must first be enabled at the ad account level.',
								properties: {
									restricted_delivery_signals: {
										type: 'boolean',
										description:
											'Set to `true` for campaigns that run housing, credit or employment (HCE) ads; such campaigns need it. Ad squads in an HCE campaign have fewer optimization goals.',
									},
									candidate_ballot_information: {
										type: 'string',
										description:
											'Candidate or ballot information for political ads, for example `Voting rights for dogs`. Optional, but may be required in some states. The paying advertiser must first be enabled at the ad account level.',
									},
								},
								required: [],
							},
							mobile_app_properties: {
								type: 'object',
								description:
									'The app install configuration for every ad squad in the campaign, including SKAdNetwork enrollment. Leave it out for Snapchat attribution optimization. Once set, ad squads cannot use a different `mobile_app_id`.',
								properties: {
									app_optimization_type: {
										type: 'string',
										description:
											'The attribution and optimization logic. Required when `skad_network_status` is `ENROLLED`. `UNIFIED` and `UNIFIED_WITH_SKAN_MEASURE` need a Snap App with AppsFlyer or Adjust as its mobile measurement partner.',
										default: '',
										enum: ['', 'SKAN', 'UNIFIED', 'UNIFIED_WITH_SKAN_MEASURE'],
									},
									skad_network_status: {
										type: 'string',
										description: 'The SKAdNetwork enrollment of the campaign.',
										default: '',
										enum: ['', 'ENROLLED', 'NOT_ENROLLED'],
									},
									mobile_app_id: {
										type: 'string',
										description:
											'The Snap App ID of the mobile app. Required when `skad_network_status` is `ENROLLED`. Ad squads in the campaign must use the same ID in `event_sources`.',
									},
								},
								required: [],
							},
							shared_properties: {
								type: 'object',
								description:
									'The Smart Budgets rules that every ad squad in the campaign must mirror. Required when `pacing_level` is `CAMPAIGN`. Smart Budgets cannot be used with Dynamic Ads.',
								properties: {
									shared_conversion_location: {
										type: 'string',
										description: 'The conversion location.',
										default: '',
										enum: ['', 'APP', 'WEB', 'CALL', 'TEXT', 'LEAD_FORM'],
									},
									shared_conversion_window: {
										type: 'string',
										description:
											'The conversion window every ad squad must use, with `shared_optimization_goal` `PIXEL_PURCHASE`. Valid windows depend on the Pixel.',
										default: '',
										enum: ['', 'SWIPE_28DAY_VIEW_1DAY', 'SWIPE_7DAY'],
									},
									shared_optimization_goal: {
										type: 'string',
										description:
											'The optimization goal every ad squad must use. Required when `shared_properties` is sent.',
										default: '',
										enum: ['', 'IMPRESSIONS', 'PIXEL_PURCHASE'],
									},
									shared_ad_squad_bid_strategy: {
										type: 'string',
										description:
											'The bid strategy every ad squad must use. Required when `shared_properties` is sent. The shared properties table spells the automatic option `AUTOBID`, while the examples and the ad squad `bid_strategy` use `AUTO_BID`; both values are offered. Check `TARGET_COST` eligibility first with the Target Cost check described in the [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#target-cost-check) docs.',
										default: '',
										enum: [
											'',
											'AUTO_BID',
											'AUTOBID',
											'LOWEST_COST_WITH_MAX_BID',
											'TARGET_COST',
										],
									},
									target_cost_in_micro: {
										type: 'number',
										description:
											'The target cost bid shared by all ad squads, in micro-currency.',
									},
									shared_pixel_id: {
										type: 'string',
										description:
											'The Snapchat ID of the Pixel every ad squad must use. The Pixel must be accessible to the ad account. Required when `shared_optimization_goal` is `PIXEL_PURCHASE`.',
									},
								},
								required: [],
							},
							product_properties: {
								type: 'object',
								description:
									'The Dynamic Product Ads settings. Required for Dynamic Product Ads campaigns. See [Dynamic Product Ads](https://developers.snap.com/marketing-api/Ads-API/dynamic-product-ads#create-the-campaign).',
								properties: {
									catalog_id: {
										type: 'string',
										description:
											'The Snapchat ID of the product catalog to attach. Required when `product_properties` is sent.',
									},
								},
								required: [],
							},
							pacing_level: {
								type: 'string',
								description:
									'Where pacing is set. `CAMPAIGN` turns on Smart Budgets: then `shared_properties` is required, `buy_model` must be `AUCTION`, and at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required.',
								default: '',
								enum: ['', 'AD_SQUAD', 'CAMPAIGN'],
							},
						},
						required: ['ad_account_id', 'name', 'status', 'start_time'],
					},
				},
			},
			required: ['ad_account_id', 'campaigns'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				campaigns: {
					type: 'array',
					description: 'One item per campaign.',
					items: {
						type: 'object',
						description: 'The result for one campaign.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							campaign: {
								type: 'object',
								description: 'The campaign.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the campaign. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the campaign was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the campaign was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The campaign name. Maximum 375 characters.',
									},
									ad_account_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad account that owns the campaign.',
									},
									status: {
										type: 'string',
										description:
											'The campaign status. Values: `ACTIVE`, `PAUSED`.',
									},
									start_time: {
										type: 'string',
										description: 'When the campaign starts (ISO 8601).',
									},
									end_time: {
										type: 'string',
										description: 'When the campaign ends (ISO 8601).',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).',
									},
									lifetime_spend_cap_micro: {
										type: 'number',
										description:
											'The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000.',
									},
									measurement_spec: {
										type: 'object',
										description:
											'The apps tracked for app install and post-install attribution on the ads of this campaign.',
										properties: {
											ios_app_id: {
												type: 'string',
												description:
													'The App Store ID of the iOS app, for example `1234`.',
											},
											android_app_url: {
												type: 'string',
												description:
													'The package name of the Android app, for example `com.snapchat.android`.',
											},
										},
										required: [],
									},
									objective: {
										type: 'string',
										description:
											'Deprecated. Replaced by `objective_v2_properties`; Snapchat still returns it and fills it in automatically. Documented values: `BRAND_AWARENESS` (default), `APP_CONVERSION`, `APP_INSTALL`, `CATALOG_SALES`, `ENGAGEMENT`, `LEAD_GENERATION`, `VIDEO_VIEW`, `WEB_CONVERSION`, `PROMOTE_STORIES`, `PROMOTE_PLACES`. Responses can also hold values outside this list, for example `APP_PROMOTION` or `SALES`.',
									},
									objective_v2_properties: {
										type: 'object',
										description:
											'The campaign objective. It replaces `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals offered to the ad squads.',
										properties: {
											objective_v2_type: {
												type: 'string',
												description:
													'The objective type. Values: `AWARENESS_AND_ENGAGEMENT`, `SALES`, `TRAFFIC`, `APP_PROMOTION`, `LEADS`.',
											},
											promotion_type: {
												type: 'string',
												description:
													'The promotion type. Values: `PROMOTE_PLACES`, `PROMOTE_SHOWS`, `APP_INSTALL`, `APP_REENGAGEMENT`.',
											},
											is_auto_generated: {
												type: 'boolean',
												description:
													'Whether Snapchat filled in `objective_v2_properties` automatically from the old `objective` value. Shown only in the response examples; the docs do not describe it.',
											},
										},
										required: [],
									},
									buy_model: {
										type: 'string',
										description:
											'The buy model. Values: `AUCTION` (default), `RESERVED` (Reach & Frequency campaigns).',
									},
									reserved_type: {
										type: 'string',
										description:
											'The reserved buy type, used only for Reach & Frequency campaigns. Value: `REACH_AND_FREQUENCY`.',
									},
									regulations: {
										type: 'object',
										description: 'The regulation settings of the campaign.',
										properties: {
											restricted_delivery_signals: {
												type: 'boolean',
												description:
													'Whether the campaign runs housing, credit or employment (HCE) ads.',
											},
											candidate_ballot_information: {
												type: 'string',
												description:
													'Candidate or ballot information for political ads.',
											},
										},
										required: [],
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the campaign. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Campaign codes: `INVALID_CAMPAIGN_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_CAMPAIGN_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_REALTIME_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_DAILY_SPEND`, `NO_VALID_AD_SQUAD`, `INVALID_RF_FOR_RESERVED_BUY`, `INVALID_UNKNOWN_FORECAST_ERROR`, `INVALID_CAMPAIGN_HAS_NO_ACTIVE_AD_SQUAD`, `INVALID_TEST_ACCOUNT`. The response examples also show `DELIVERING` and `INVALID_UNKNOWN`, so the list is not closed.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									mobile_app_properties: {
										type: 'object',
										description:
											'The app install configuration that applies to every ad squad in the campaign, including SKAdNetwork enrollment.',
										properties: {
											app_optimization_type: {
												type: 'string',
												description:
													'The attribution and optimization logic. Values: `SKAN`, `UNIFIED`, `UNIFIED_WITH_SKAN_MEASURE`.',
											},
											skad_network_status: {
												type: 'string',
												description:
													'The SKAdNetwork enrollment. Values: `ENROLLED`, `NOT_ENROLLED`.',
											},
											mobile_app_id: {
												type: 'string',
												description: 'The Snap App ID of the mobile app.',
											},
										},
										required: [],
									},
									shared_properties: {
										type: 'object',
										description:
											'The Smart Budgets rules that every ad squad in the campaign must mirror.',
										properties: {
											shared_conversion_location: {
												type: 'string',
												description:
													'The conversion location. Values: `APP`, `WEB`, `CALL`, `TEXT`, `LEAD_FORM`.',
											},
											shared_conversion_window: {
												type: 'string',
												description:
													'The conversion window every ad squad must use. Values in the docs: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
											},
											shared_optimization_goal: {
												type: 'string',
												description:
													'The optimization goal every ad squad must use. Values in the docs: `IMPRESSIONS`, `PIXEL_PURCHASE`.',
											},
											shared_ad_squad_bid_strategy: {
												type: 'string',
												description:
													'The bid strategy every ad squad must use. The shared properties table lists `AUTOBID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`; the response examples return `AUTO_BID`.',
											},
											target_cost_in_micro: {
												type: 'number',
												description:
													'The target cost bid shared by all ad squads, in micro-currency.',
											},
											shared_pixel_id: {
												type: 'string',
												description:
													'The Snapchat ID of the Pixel every ad squad must use.',
											},
										},
										required: [],
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the campaign is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									product_properties: {
										type: 'object',
										description:
											'The Dynamic Product Ads settings of the campaign. See [Dynamic Product Ads](https://developers.snap.com/marketing-api/Ads-API/dynamic-product-ads#create-the-campaign).',
										properties: {
											catalog_id: {
												type: 'string',
												description:
													'The Snapchat ID of the product catalog attached to the campaign.',
											},
										},
										required: [],
									},
									pacing_level: {
										type: 'string',
										description:
											'Where pacing is set. Values: `AD_SQUAD`, `CAMPAIGN` (Smart Budgets).',
									},
									auto_bid_max_bid_micro: {
										type: 'number',
										description:
											'Read-only. Set automatically with Smart Budgets: the highest bid of the ad squads in the campaign, in micro-currency.',
									},
									creation_state: {
										type: 'string',
										description:
											'The creation state of the campaign, for example `PUBLISHED`. Shown only in the examples; the docs give no description or value list.',
									},
									pacing_properties_version: {
										type: 'number',
										description:
											'The version number of the pacing properties, for example `0`. Shown only in the examples; the docs give no description.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									created_by_user: {
										type: 'string',
										description:
											'The user who created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'createOrganizationMember',
		label: 'Create organization members',
		description: 'Invites one or more users to an organization by email.',
		context:
			'---\nname: createOrganizationMember\ndescription: Invites one or more users to an organization by email.\n---\n\nAdds users to an organization as members (`POST /v1/organizations/{organization_id}/members` with the body `{"members": [...]}`).\n\n**Snapchat sends an invitation email to each user.** That is why this endpoint is marked as acting outside the connected account (`openWorldHint`). The new member has `member_status` `INVITED` until the user accepts the invitation; then it becomes `MEMBER`.\n\n- `organization_id` (required): the organization to invite the users to. Get it from the listOrganizations endpoint.\n- `members` (required): the users to invite. Each item needs `email`, `display_name` and `organization_id` (the same value as the path `organization_id`). The docs do not state a maximum number of members per request.\n- The response is the raw Snapchat body: `request_status`, `request_id` and `members`, one `{ sub_request_status, member }` item per user sent. Check `sub_request_status` of each item; a failed item has `sub_request_error_reason`. The `id` of each new member is its `member_id`.\n\n**Next step: give each new member an organization role.** Snapchat says an invited member should get the organization role `member` or `admin` right away and must not be left without one. This is a separate call, and this app has no endpoint for it. Use the arbitraryCall endpoint:\n\n- method `POST`, URL `v1/organizations/{organization_id}/roles`, header `Content-Type: application/json`\n- body `{"roles": [{"member_id": "{member_id}", "organization_id": "{organization_id}", "type": "member"}]}`\n- organization role types: `admin`, `business_admin`, `data_admin`, `agency_admin`, `member`. A member needs the organization role `member` before it can get ad account roles (`POST v1/adaccounts/{ad_account_id}/roles`).\n\nIML transformation: the `members` list passes through `stripEmpty`, a function of this app that removes empty values (null, empty text, empty lists and empty objects) inside the items and keeps every filled value. It stops empty placeholders from reaching Snapchat on runtimes that fill omitted inputs with empty values.\n\nDocs: [Create member](https://developers.snap.com/marketing-api/Ads-API/members#create-member), [Create organization role](https://developers.snap.com/marketing-api/Ads-API/roles#create-organization-role), [Organization roles](https://developers.snap.com/marketing-api/Ads-API/roles#organization-roles).\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: false,
			openWorldHint: true,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				organization_id: {
					type: 'string',
					description:
						'The Snapchat ID of the organization to invite the users to. Get it from the listOrganizations endpoint.',
				},
				members: {
					type: 'array',
					description:
						'The users to invite. Snapchat sends each one an invitation email. The docs do not state a maximum number of members per request.',
					items: {
						type: 'object',
						description: 'A user to invite.',
						properties: {
							email: {
								type: 'string',
								description:
									'The email address of the user to invite. Snapchat sends the invitation email to this address.',
							},
							display_name: { type: 'string', description: 'The name of the user.' },
							organization_id: {
								type: 'string',
								description:
									'The Snapchat ID of the organization. Use the same value as the path `organization_id`.',
							},
						},
						required: ['email', 'display_name', 'organization_id'],
					},
				},
			},
			required: ['organization_id', 'members'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				members: {
					type: 'array',
					description:
						'One result per member sent, in the same order. A new member has `member_status` `INVITED`. Check `sub_request_status` of each item.',
					items: {
						type: 'object',
						description: 'The result for one member.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error code and message for this item. Present only when the item failed.',
							},
							member: {
								type: 'object',
								description: 'The member.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the member.',
									},
									created_at: {
										type: 'string',
										description: 'When the member was created (ISO 8601, UTC).',
									},
									updated_at: {
										type: 'string',
										description:
											'When the member was last updated (ISO 8601, UTC).',
									},
									email: {
										type: 'string',
										description: 'The email address of the user.',
									},
									organization_id: {
										type: 'string',
										description: 'The Snapchat ID of the organization.',
									},
									display_name: {
										type: 'string',
										description: 'The name of the user.',
									},
									member_status: {
										type: 'string',
										description:
											'The member status. Values: `INVITED` (the user has not accepted the email invitation yet), `MEMBER` (the user accepted it).',
									},
									snapchat_username: {
										type: 'string',
										description:
											'Snapchat username of the member. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'deleteAd',
		label: 'Delete an ad',
		description: 'Deletes a Snapchat ad by its ID.',
		context:
			'---\nname: deleteAd\ndescription: Deletes a Snapchat ad by its ID.\n---\n\n# Delete an ad\n\nCalls `DELETE /ads/{ad_id}`.\n\n## Required IDs\n\n- `ad_id`: get it from the listAdSquadAds, listCampaignAds or listAdAccountAds endpoint.\n\n## Warnings\n\n- Deleted objects cannot be undeleted.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id` and an empty `ads` list. No ad data is returned.\n\n## Transformations\n\nNone.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ads#delete-an-ad and https://developers.snap.com/marketing-api/Ads-API/api-patterns#delete-a-single-entity\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad. Get it from the listAdSquadAds, listCampaignAds or listAdAccountAds endpoint.',
				},
			},
			required: ['ad_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				ads: {
					type: 'array',
					description: 'Always an empty list. Snapchat returns no ad data for a delete.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'deleteAdSquad',
		label: 'Delete an ad squad',
		description: 'Deletes a Snapchat ad squad.',
		context:
			'---\nname: deleteAdSquad\ndescription: Deletes a Snapchat ad squad.\n---\n\n# Delete an ad squad\n\nCalls `DELETE /adsquads/{ad_squad_id}` and deletes the ad squad. Snapchat cannot undelete it. To stop delivery and keep the ad squad, set its `status` to `PAUSED` with the updateAdSquad endpoint instead.\n\n## Required IDs\n\n- `ad_squad_id`: get it from the listCampaignAdSquads or listAdAccountAdSquads endpoint.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id` and an empty `adsquads` list.\n\nThe delete docs say deleted ad squads cannot be retrieved through the API. The getAdSquad and listAdAccountAdSquads endpoints still document `read_deleted_entities`, which returns the `deleted` attribute on deleted ad squads.\n\n## Transformations\n\nNone.\n\n## Annotations\n\nDestructive and idempotent: the call removes the ad squad for good, and repeating it with the same ID removes nothing more.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ad-squads#delete-an-ad-squad\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_squad_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad squad to delete. Get it from the listCampaignAdSquads or listAdAccountAdSquads endpoint.',
				},
			},
			required: ['ad_squad_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.',
				},
				request_id: { type: 'string', description: 'Snapchat ID of the request.' },
				adsquads: {
					type: 'array',
					description: 'Always an empty list in the delete response.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'deleteCampaign',
		label: 'Delete a campaign',
		description: 'Deletes a Snapchat campaign by its ID.',
		context:
			'---\nname: deleteCampaign\ndescription: Deletes a Snapchat campaign by its ID.\n---\n\n# Delete a campaign\n\nCalls `DELETE /campaigns/{campaign_id}`.\n\n## Required IDs\n\n- `campaign_id`: get it from the listCampaigns endpoint.\n\n## Warnings\n\n- Deleted objects cannot be undeleted.\n- Deleting a Reach & Frequency campaign cancels its booking. Snap can remove advertisers that cancel bookings often from the Reach & Frequency program.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id` and an empty `campaigns` list. No campaign data is returned.\n\n## Transformations\n\nNone.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/campaigns#delete-a-specific-campaign and https://developers.snap.com/marketing-api/Ads-API/api-patterns#delete-a-single-entity\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				campaign_id: {
					type: 'string',
					description:
						'The Snapchat ID of the campaign. Get it from the listCampaigns endpoint.',
				},
			},
			required: ['campaign_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				campaigns: {
					type: 'array',
					description:
						'Always an empty list. Snapchat returns no campaign data for a delete.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'deleteOrganizationMember',
		label: 'Delete an organization member',
		description: 'Removes a member from an organization.',
		context:
			'---\nname: deleteOrganizationMember\ndescription: Removes a member from an organization.\n---\n\nRemoves a member from its organization (`DELETE /v1/members/{member_id}`). Deleted objects cannot be undeleted. To add the user again, invite them with the createOrganizationMember endpoint.\n\n- `member_id` (required): get it from the listOrganizationMembers endpoint.\n- The response is the raw Snapchat body: `request_status`, `request_id` and `members`, an empty list on success.\n\nNo IML transformation is applied.\n\nDocs: [Delete member](https://developers.snap.com/marketing-api/Ads-API/members#delete-member).\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				member_id: {
					type: 'string',
					description:
						'The Snapchat ID of the member. Get it from the listOrganizationMembers endpoint.',
				},
			},
			required: ['member_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				members: { type: 'array', description: 'An empty list on success.' },
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'getAd',
		label: 'Get an ad',
		description: 'Returns a Snapchat ad by its ID.',
		context:
			'---\nname: getAd\ndescription: Returns a Snapchat ad by its ID.\n---\n\n# Get an ad\n\nCalls `GET /ads/{ad_id}` and returns one ad.\n\n## Required IDs\n\n- `ad_id`: get it from the listAdSquadAds, listCampaignAds or listAdAccountAds endpoint.\n\n## Options\n\n- `read_deleted_entities`: `true` returns the `deleted` attribute when the ad is deleted. Only `true` is documented.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id` and `ads`, a list with one item. The ad is in `ads[0].ad`.\n\n- `render_type` has no documented value list; the examples show `STATIC` and `DYNAMIC`.\n- `on_swipe_tracking_urls` and `third_party_tracking_urls` are deprecated (sunset on 1 January 2020) and may not be returned. Use `third_party_on_swipe_tracking_urls` and `third_party_paid_impression_tracking_urls`.\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page.\n\n## Transformations\n\nNone.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ads#get-a-specific-ad\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad. Get it from the listAdSquadAds, listCampaignAds or listAdAccountAds endpoint.',
				},
				read_deleted_entities: {
					type: 'boolean',
					description:
						'Set to `true` to return the `deleted` attribute when the ad is deleted. Only `true` is documented.',
				},
			},
			required: ['ad_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				ads: {
					type: 'array',
					description: 'One item per ad.',
					items: {
						type: 'object',
						description: 'The result for one ad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							ad: {
								type: 'object',
								description: 'The ad.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the ad was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the ad was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The ad name. Maximum 375 characters.',
									},
									ad_squad_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad squad that contains the ad.',
									},
									creative_id: {
										type: 'string',
										description:
											'The Snapchat ID of the creative the ad shows.',
									},
									status: {
										type: 'string',
										description: 'The ad status. Values: `ACTIVE`, `PAUSED`.',
									},
									type: {
										type: 'string',
										description:
											'The ad type. Values: `SNAP_AD`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `COLLECTION`, `LEAD_GENERATION`, `REMINDER`.',
									},
									render_type: {
										type: 'string',
										description:
											'How the ad is rendered. The docs give no value list: the examples show `STATIC` and `DYNAMIC`, and the Dynamic Product Ads guide sets `DYNAMIC` for dynamic product ads.',
									},
									review_status: {
										type: 'string',
										description:
											'Read-only. The ad review status. Values: `PENDING`, `APPROVED`, `REJECTED`.',
									},
									review_status_reasons: {
										type: 'array',
										description:
											'Read-only. The reasons why the ad was rejected, present when `review_status` is `REJECTED`.',
										items: {
											type: 'string',
											description: 'A rejection reason, as free text.',
										},
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the ad. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Ad codes: `NOT_APPROVED_AD`, `INVALID_NOT_APPROVED_REVIEW_STATUS`, `INVALID_PENDING_REVIEW_STATUS`, `INVALID_DYNAMIC_CONTENT_MARKUP`, `INVALID_UNSUPPORTED_AD_TYPE`, `INVALID_NO_CREATIVE_EFFECTIVE_ACTIVE`, `INVALID_DYNAMIC_FILTER`, `INVALID_CREATIVE_PACKAGING_STATUS`, `INVALID_SKOV_REQUIRES_SKAN`.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									paying_advertiser_name: {
										type: 'string',
										description:
											'The name of the paying advertiser or political entity. Inherited from the ad account and cannot be changed. No response example shows it.',
									},
									third_party_on_swipe_tracking_urls: {
										type: 'array',
										description:
											'Third-party swipe tags, run when the user swipes to the attachment. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party swipe tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									third_party_paid_impression_tracking_urls: {
										type: 'array',
										description:
											'Third-party impression tags, run on each ad impression. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party impression tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the ad is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									on_swipe_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_on_swipe_tracking_urls`; the docs do not give its type.',
									},
									third_party_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_paid_impression_tracking_urls`; the docs do not give its type.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'getAdAccount',
		label: 'Get an ad account',
		description: 'Returns an ad account by its ID.',
		context:
			"---\nname: getAdAccount\ndescription: Returns an ad account by its ID.\n---\n\nReturns one ad account (`GET /v1/adaccounts/{ad_account_id}`).\n\n- `ad_account_id` (required): get it from the listAdAccounts endpoint, or from the listOrganizations endpoint with `with_ad_accounts` set to `true`.\n- The response is the raw Snapchat body: `request_status`, `request_id` and `adaccounts`, a list with one `{ sub_request_status, adaccount }` item.\n- Call this endpoint before the updateAdAccount endpoint: the update replaces the whole ad account, so you must send back every current value.\n- Fields not in the docs' attribute table: `status` (the examples show `ACTIVE` and `PENDING`; the full list is not documented), `billing_center_id` (in the update table and the examples) and `brand_name` (only in the docs' example for updating the lifetime spend cap). `advertiser_organization_id` and `delivery_status` are read-only.\n- Monetary values such as `lifetime_spend_cap_micro` are in micro-currency: 1.00 in the account currency is 1000000.\n\nNo IML transformation is applied.\n\nDocs: [Get a specific ad account](https://developers.snap.com/marketing-api/Ads-API/ad-accounts#get-a-specific-ad-account), [Ad account attributes](https://developers.snap.com/marketing-api/Ads-API/ad-accounts#attributes).\n",
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_account_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad account. Get it from the listAdAccounts endpoint, or from the listOrganizations endpoint with `with_ad_accounts` set to `true`.',
				},
			},
			required: ['ad_account_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				adaccounts: {
					type: 'array',
					description: 'A list with the requested ad account as its only item.',
					items: {
						type: 'object',
						description: 'The result for one ad account.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error code and message for this item. Present only when the item failed.',
							},
							adaccount: {
								type: 'object',
								description: 'The ad account.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad account.',
									},
									created_at: {
										type: 'string',
										description:
											'When the ad account was created (ISO 8601, UTC).',
									},
									updated_at: {
										type: 'string',
										description:
											'When the ad account was last updated (ISO 8601, UTC).',
									},
									name: { type: 'string', description: 'The ad account name.' },
									type: {
										type: 'string',
										description:
											'The account type. Values: `DIRECT`, `PARTNER`.',
									},
									status: {
										type: 'string',
										description:
											"The ad account status. Not in the docs' attribute table: the docs' examples show `ACTIVE` and `PENDING`, and the full list of values is not documented.",
									},
									organization_id: {
										type: 'string',
										description:
											'The Snapchat ID of the organization that owns the ad account.',
									},
									funding_source_ids: {
										type: 'array',
										description:
											'The Snapchat IDs of the funding sources of the ad account.',
										items: {
											type: 'string',
											description: 'The Snapchat ID of a funding source.',
										},
									},
									currency: {
										type: 'string',
										description:
											'The account currency. Values: `AUD`, `DKK`, `CAD`, `EUR`, `GBP`, `NOK`, `SEK`, `USD`.',
									},
									timezone: {
										type: 'string',
										description:
											'The account time zone. Snapchat stores all times in UTC. Values: `Africa/Cairo`, `Africa/Johannesburg`, `America/Anchorage`, `America/Cancun`, `America/Chicago`, `America/Dawson`, `America/Dawson_Creek`, `America/Denver`, `America/Edmonton`, `America/Halifax`, `America/Hermosillo`, `America/Los_Angeles`, `America/Mazatlan`, `America/Mexico_City`, `America/Montevideo`, `America/New_York`, `America/Phoenix`, `America/Rainy_River`, `America/Regina`, `America/Tijuana`, `America/Toronto`, `America/Vancouver`, `Asia/Amman`, `Asia/Beirut`, `Asia/Dubai`, `Asia/Hong_Kong`, `Asia/Irkutsk`, `Asia/Jerusalem`, `Asia/Kamchatka`, `Asia/Krasnoyarsk`, `Asia/Magadan`, `Asia/Nicosia`, `Asia/Omsk`, `Asia/Qatar`, `Asia/Riyadh`, `Asia/Shanghai`, `Asia/Singapore`, `Asia/Vladivostok`, `Asia/Yakutsk`, `Asia/Yekaterinburg`, `Atlantic/Canary`, `Australia/Perth`, `Australia/Sydney`, `Europe/Amsterdam`, `Europe/Berlin`, `Europe/Brussels`, `Europe/Dublin`, `Europe/Helsinki`, `Europe/Istanbul`, `Europe/Kaliningrad`, `Europe/London`, `Europe/Luxembourg`, `Europe/Madrid`, `Europe/Malta`, `Europe/Moscow`, `Europe/Oslo`, `Europe/Paris`, `Europe/Rome`, `Europe/Samara`, `Europe/Stockholm`, `Europe/Vienna`, `Europe/Vilnius`, `Europe/Warsaw`, `Europe/Zurich`, `Pacific/Auckland`, `Pacific/Honolulu`, `UTC`.',
									},
									advertiser: {
										type: 'string',
										description: 'The name of the advertiser.',
									},
									advertiser_organization_id: {
										type: 'string',
										description:
											'Read-only. The organization ID of the selected advertiser.',
									},
									billing_center_id: {
										type: 'string',
										description:
											"The Snapchat ID of the billing center of the ad account. Not in the docs' attribute table; shown in the update table and the examples.",
									},
									billing_type: {
										type: 'string',
										description: 'The billing type. Values: `IO`, `REVOLVING`.',
									},
									lifetime_spend_cap_micro: {
										type: 'number',
										description:
											'The lifetime spend cap of the account in micro-currency: 1.00 in the account currency is 1000000. Used when `billing_type` is `IO`. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).',
									},
									test: {
										type: 'boolean',
										description:
											'`true` for a test ad account. Test ad accounts can never serve live ads.',
									},
									paying_advertiser_name: {
										type: 'string',
										description:
											'The name of the paying advertiser or political entity. Set on ad accounts with political or advocacy ads. Up to 32 characters.',
									},
									regulations: {
										type: 'object',
										description:
											'Regulation settings. Set on ad accounts with credit, housing or employment ads.',
										properties: {
											restricted_delivery_signals: {
												type: 'boolean',
												description:
													'`true` when the ad account runs credit, housing or employment ads. It cannot be changed after it is set to `true`.',
											},
										},
										required: [],
									},
									agency_representing_client: {
										type: 'boolean',
										description:
											'`true` when the ad account is owned by an agency that buys ads for an advertiser.',
									},
									client_based_in_country: {
										type: 'string',
										description:
											'The country of the advertiser the agency represents. Value: `FR`. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
									},
									client_paying_invoices: {
										type: 'boolean',
										description:
											'`true` when the agency pays the invoices, `false` when the advertiser pays them. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
									},
									agency_client_metadata: {
										type: 'object',
										description:
											'Details of the advertiser the agency represents. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
										properties: {
											name: {
												type: 'string',
												description: 'The name of the advertiser.',
											},
											email: {
												type: 'string',
												description: 'The email address of the advertiser.',
											},
											address_line_1: {
												type: 'string',
												description:
													'The street address of the advertiser.',
											},
											city: {
												type: 'string',
												description: 'The city of the advertiser.',
											},
											administrative_district_level_1: {
												type: 'string',
												description:
													'The region of the advertiser, for example `FR-O`.',
											},
											country: {
												type: 'string',
												description:
													'The country code of the advertiser, for example `FR`.',
											},
											zipcode: {
												type: 'string',
												description: 'The postal code of the advertiser.',
											},
											tax_id: {
												type: 'string',
												description:
													'The tax ID of the advertiser, for example `FR12345678900`.',
											},
										},
										required: [],
									},
									delivery_status: {
										type: 'array',
										description:
											'Read-only. Delivery status codes of the ad account. Possible values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `NOT_ACTIVE_ORGANIZATION`, `NOT_ENTERPRISE_ORGANIZATION`, `TEST_AD_ACCOUNT`, `INVALID_REMAINING_AD_ACCOUNT_BUDGET`, `INVALID_AD_ACCOUNT_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_ACCOUNT_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_ACCOUNT_REALTIME_LIFETIME_SPEND`. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status).',
										items: {
											type: 'string',
											description: 'One delivery status code.',
										},
									},
									brand_name: {
										type: 'string',
										description:
											"The brand name. Shown only in the docs' example for updating the lifetime spend cap; not in the attribute table.",
									},
									business_email_preferences: {
										type: 'object',
										description:
											'Business email preferences of the ad account, as an object (returned empty in live tests). Not listed in the Snapchat docs; returned by the API in live responses.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									created_by_user: {
										type: 'string',
										description:
											'The user who created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'getAdSquad',
		label: 'Get an ad squad',
		description: 'Returns a Snapchat ad squad by its ID.',
		context:
			'---\nname: getAdSquad\ndescription: Returns a Snapchat ad squad by its ID.\n---\n\n# Get an ad squad\n\nCalls `GET /adsquads/{ad_squad_id}` and returns one ad squad. Call it before the updateAdSquad endpoint: that call replaces the whole ad squad, so you need every current value.\n\n## Required IDs\n\n- `ad_squad_id`: get it from the listCampaignAdSquads or listAdAccountAdSquads endpoint.\n\n## Options\n\n- `return_placement_v2`: `true` returns the `placement_v2` attribute. Only `true` is documented.\n- `read_deleted_entities`: `true` returns a deleted ad squad with the `deleted` attribute. Without it, deleted ad squads cannot be read. Only `true` is documented.\n- `targeting_v2`: `ENABLED` returns `targeting` in the compact style (several IDs grouped in one list per operation), even when it was saved in the expanded style.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id` and `adsquads`, a list with one item that holds `sub_request_status` and the `adsquad` object.\n\n- Deprecated fields that Snapchat still returns: `auto_bid`, `target_bid`, `placement`, `targeting.enable_targeting_expansion`; `roas_value_micro` and the `MIN_ROAS` bid strategy may appear on old ad squads; `included_content_types` and `excluded_content_types` are replaced by `placement_v2`. Do not send `auto_bid` or `target_bid` back in an update: Snapchat rejects update requests that contain them.\n- An ad squad with more than 500 targeting criteria returns `separated_types` (for example `GEO`) and not the moved criteria. Those live in the separate targeting spec resource, which this app\'s endpoints do not cover; the arbitraryCall endpoint can read it.\n- Reach and Frequency fields appear only on Reach and Frequency ad squads (beta, allowlisted ad accounts).\n- `min_age`, `max_age` and `suggested_min_age` in `targeting` usually come back as strings, for example `"18"`.\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page.\n\n## Transformations\n\nNone. Query values are sent as given; empty ones are dropped by the runtime.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ad-squads#get-a-specific-ad-squad\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_squad_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad squad. Get it from the listCampaignAdSquads or listAdAccountAdSquads endpoint.',
				},
				return_placement_v2: {
					type: 'boolean',
					description:
						'Set to `true` to return the `placement_v2` attribute. Only `true` is documented.',
				},
				read_deleted_entities: {
					type: 'boolean',
					description:
						'Set to `true` to return the `deleted` attribute on deleted ad squads. Only `true` is documented.',
				},
				targeting_v2: {
					type: 'string',
					description: 'Set to `ENABLED` to return `targeting` in the compact style.',
					default: '',
					enum: ['', 'ENABLED'],
				},
			},
			required: ['ad_squad_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.',
				},
				request_id: { type: 'string', description: 'Snapchat ID of the request.' },
				adsquads: {
					type: 'array',
					description: 'Ad squad results, one item per ad squad.',
					items: {
						type: 'object',
						description: 'Result for one ad squad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'Status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'Why this item failed, as `Error code: <code>, message: <message>`. Present only when `sub_request_status` is `ERROR`.',
							},
							adsquad: {
								type: 'object',
								description: 'The ad squad.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad squad.',
									},
									updated_at: {
										type: 'string',
										description: 'When the ad squad was last updated.',
									},
									created_at: {
										type: 'string',
										description: 'When the ad squad was created.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad squad. The docs show it only in a response example.',
									},
									created_by_user: {
										type: 'string',
										description:
											'ID of the user who created the ad squad. The docs show it only in a response example.',
									},
									name: { type: 'string', description: 'Ad squad name.' },
									status: {
										type: 'string',
										description:
											'Configured ad squad status. Values: `ACTIVE`, `PAUSED`.',
									},
									effective_status: {
										type: 'string',
										description:
											'Effective status, taking the parent entities into account. Values seen in the docs: `ACTIVE`, `PAUSED`.',
									},
									campaign_id: {
										type: 'string',
										description: 'The Snapchat ID of the parent campaign.',
									},
									type: {
										type: 'string',
										description:
											'Ad squad type. Values: `SNAP_ADS`, `LENS`, `FILTER`.',
									},
									targeting: {
										type: 'object',
										description:
											'Targeting spec of the ad squad. Requests with `targeting_v2=ENABLED` return it in the compact style. When the ad squad has more than 500 targeting criteria, the moved criteria are missing and `separated_types` lists their types. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec).',
										properties: {
											geos: {
												type: 'array',
												description:
													'Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.',
												items: {
													type: 'object',
													description:
														'One geo target. The fields inside one entry are combined with AND.',
													properties: {
														country_code: {
															type: 'string',
															description:
																'ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).',
														},
														region_id: {
															type: 'array',
															description:
																'Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat region or state ID.',
															},
														},
														metro_id: {
															type: 'array',
															description:
																'Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat metro (DMA) ID.',
															},
														},
														postal_code: {
															type: 'array',
															description:
																'Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.',
															items: {
																type: 'string',
																description:
																	'A postal or zip code.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude this geo target. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											demographics: {
												type: 'array',
												description:
													'Demographic targets (include only). Required when you target more than one country.',
												items: {
													type: 'object',
													description:
														'One demographic target. The fields inside one entry are combined with AND.',
													properties: {
														gender: {
															type: 'string',
															description:
																'Gender to target. Leave it out to target all genders. Values: `MALE`, `FEMALE`, `OTHER`.',
														},
														age_groups: {
															type: 'array',
															description:
																'Predefined age groups to target. Use either age groups or `min_age`/`max_age`. Values: `13-17`, `18-20`, `21-24`, `25-34`, `35+`.',
															items: {
																type: 'string',
																description:
																	'One value from the list above.',
															},
														},
														min_age: {
															type: 'string',
															description:
																'Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads. Returned as a string, for example "18".',
														},
														max_age: {
															type: 'string',
															description:
																'Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string. Returned as a string, for example "18".',
														},
														languages: {
															type: 'array',
															description:
																'Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.',
															items: {
																type: 'string',
																description:
																	'A language ID such as `en` or `es`.',
															},
														},
														advanced_demographics: {
															type: 'array',
															description:
																'Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An advanced demographics ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Demographic targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											devices: {
												type: 'array',
												description:
													'Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.',
												items: {
													type: 'object',
													description:
														'One device target. The fields inside one entry are combined with AND.',
													properties: {
														os_type: {
															type: 'string',
															description:
																'Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`. Values: `iOS`, `ANDROID`, `WEB`.',
														},
														os_version_min: {
															type: 'string',
															description:
																'Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														os_version_max: {
															type: 'string',
															description:
																'Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														connection_type: {
															type: 'string',
															description:
																'Network connection type to target. Values: `WIFI`, `CELL`.',
														},
														carrier_id: {
															type: 'array',
															description:
																'Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.',
															items: {
																type: 'string',
																description: 'A mobile carrier ID.',
															},
														},
														marketing_name: {
															type: 'array',
															description:
																'Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.',
															items: {
																type: 'string',
																description: 'A device make ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Device targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											interests: {
												type: 'array',
												description:
													'Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.',
												items: {
													type: 'object',
													description: 'One interest target.',
													properties: {
														category_id: {
															type: 'array',
															description:
																'Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An interest category ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											locations: {
												type: 'array',
												description:
													'Location targets (include only): location categories or point-radius circles.',
												items: {
													type: 'object',
													description: 'One location target.',
													properties: {
														circles: {
															type: 'array',
															description:
																'Point-radius circles to target. Up to 500 circles.',
															items: {
																type: 'object',
																description:
																	'One circle around a point.',
																properties: {
																	latitude: {
																		type: 'number',
																		description:
																			'Latitude in decimal degrees. Required in each circle.',
																	},
																	longitude: {
																		type: 'number',
																		description:
																			'Longitude in decimal degrees. Required in each circle.',
																	},
																	radius: {
																		type: 'number',
																		description:
																			'Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.',
																	},
																	unit: {
																		type: 'string',
																		description:
																			'Unit of `radius`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
																	},
																},
																required: [],
															},
														},
														location_type: {
															type: 'array',
															description:
																'Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.',
															items: {
																type: 'string',
																description:
																	'A location category ID.',
															},
														},
														proximity: {
															type: 'number',
															description:
																'Distance around the selected location categories. Required when you use `location_type`.',
														},
														proximity_unit: {
															type: 'string',
															description:
																'Unit of `proximity`. Required when you use `location_type`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
														},
														operation: {
															type: 'string',
															description:
																'Location targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											segments: {
												type: 'array',
												description:
													'Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.',
												items: {
													type: 'object',
													description: 'One audience segment target.',
													properties: {
														segment_id: {
															type: 'array',
															description:
																'Audience segment IDs of the ad account.',
															items: {
																type: 'string',
																description:
																	'An audience segment ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these segments. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											app_install_states: {
												type: 'array',
												description:
													'Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.',
												items: {
													type: 'object',
													description: 'One app install state target.',
													properties: {
														state: {
															type: 'string',
															description:
																'Install state to target. Values: `INSTALLED`, `NOT_INSTALLED`, `ALL`.',
														},
														snap_app_ids: {
															type: 'array',
															description:
																'Snap App IDs the install state applies to.',
															items: {
																type: 'string',
																description: 'A Snap App ID.',
															},
														},
													},
													required: [],
												},
											},
											regulated_content: {
												type: 'boolean',
												description:
													'Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.',
											},
											auto_expansion_options: {
												type: 'object',
												description:
													'Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.',
												properties: {
													interest_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether interest expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													custom_audience_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether custom audience expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													demographic_expansion_option: {
														type: 'object',
														description:
															'Demographic expansion settings for Smart targeting.',
														properties: {
															suggested_min_age: {
																type: 'string',
																description:
																	'Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string. Returned as a string, for example "18".',
															},
														},
														required: [],
													},
													auto_expansion_type: {
														type: 'string',
														description:
															'`SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`. Values: `SMART_TARGETING`.',
													},
												},
												required: [],
											},
											enable_targeting_expansion: {
												type: 'boolean',
												description:
													'Deprecated. Replaced by `auto_expansion_options`. Still returned by the API.',
											},
											product_audiences: {
												type: 'array',
												description:
													'Product audiences for Dynamic Product Ads. Responses usually return an empty list. The docs show this key only in examples, with no attribute table.',
												items: {
													type: 'object',
													description:
														'One product audience, as shown in the docs examples.',
													properties: {
														product_set: {
															type: 'string',
															description: 'ID of the product set.',
														},
														event_type: {
															type: 'string',
															description:
																'Event type. Values seen in the docs examples: `PAGE_VIEW`, `ADD_CART`, `PURCHASE`, `VIEW_CONTENT`.',
														},
														retention_seconds: {
															type: 'number',
															description:
																'Look-back window in seconds.',
														},
														operation: {
															type: 'string',
															description:
																'Whether the audience is included or excluded. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											separated_types: {
												type: 'array',
												description:
													'Targeting types moved to the separate targeting spec resource because the ad squad has more than 500 targeting criteria, for example `GEO`. When this is set, the moved criteria are not returned here.',
												items: {
													type: 'string',
													description:
														'A targeting type, for example `GEO`.',
												},
											},
										},
										required: [],
									},
									targeting_reach_status: {
										type: 'string',
										description:
											'Whether the targeting reaches enough users. Value seen in the docs: `VALID`.',
									},
									placement: {
										type: 'string',
										description:
											'Deprecated. Legacy placement, replaced by `placement_v2`. Values: `SNAP_ADS`, `USER_STORIES`, `CONTENT`, `DISCOVER_FEED`, `CAMERA`.',
									},
									placement_v2: {
										type: 'object',
										description:
											'Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2).',
										properties: {
											config: {
												type: 'string',
												description:
													'Placement configuration. Required when you send `placement_v2`. Values: `AUTOMATIC`, `CUSTOM`.',
											},
											platforms: {
												type: 'array',
												description:
													'Platforms to place the ads on. Required with `CUSTOM`. Values: `SNAPCHAT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											snapchat_positions: {
												type: 'array',
												description:
													'Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads. Values: `INTERSTITIAL_USER`, `INTERSTITIAL_CONTENT`, `INTERSTITIAL_SPOTLIGHT`, `INSTREAM`, `PUBLIC_STORIES_INSTREAM`, `CHAT_FEED`, `FEED`, `CAMERA`, `POST_CAPTURE_CAROUSEL`, `INSTREAM_SPOTLIGHT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											inclusion: {
												type: 'object',
												description:
													'Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to include. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
													premium_content_bundle_ids: {
														type: 'array',
														description:
															'Premium content bundle IDs for commercials. The docs show this key only in a placement example.',
														items: {
															type: 'string',
															description:
																'A premium content bundle ID.',
														},
													},
												},
												required: [],
											},
											exclusion: {
												type: 'object',
												description:
													'Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to exclude. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									billing_event: {
										type: 'string',
										description: 'Billing event. Values: `IMPRESSION`.',
									},
									bid_micro: {
										type: 'number',
										description:
											'Max bid or target cost in micro-currency (1.00 = 1000000).',
									},
									auto_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									target_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									bid_strategy: {
										type: 'string',
										description:
											'Bidding strategy. `MIN_ROAS` is deprecated (10 February 2025) and may appear on old ad squads. Values: `AUTO_BID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`, `MIN_ROAS`.',
									},
									roas_value_micro: {
										type: 'number',
										description:
											'Deprecated (10 February 2025, with `MIN_ROAS`). Minimum ROAS in micro-currency.',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'Daily budget in micro-currency (1.00 = 1000000).',
									},
									lifetime_budget_micro: {
										type: 'number',
										description:
											'Lifetime budget in micro-currency (1.00 = 1000000).',
									},
									start_time: {
										type: 'string',
										description: 'When the ad squad starts delivering.',
									},
									end_time: {
										type: 'string',
										description: 'When the ad squad stops delivering.',
									},
									optimization_goal: {
										type: 'string',
										description:
											'Optimization goal. Values: `IMPRESSIONS`, `SWIPES`, `APP_INSTALLS`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `USES`, `STORY_OPENS`, `PIXEL_PAGE_VIEW`, `PIXEL_ADD_TO_CART`, `LANDING_PAGE_VIEW`, `LEAD_FORM_SUBMISSIONS`, `PIXEL_PURCHASE`, `PIXEL_SIGNUP`, `APP_ADD_TO_CART`, `APP_PURCHASE`, `APP_SIGNUP`, `APP_REENGAGE_OPEN`, `APP_REENGAGE_PURCHASE`, `PIXEL_PURCHASE_VO`, `APP_PURCHASE_VO`, `APP_REENGAGE_ADD_TO_CART`, `APP_LEVEL_COMPLETE`, `APP_ACHIEVEMENT_UNLOCKED`, `APP_AD_VIEW`.',
									},
									conversion_window: {
										type: 'string',
										description:
											'Delivery optimization window. Values: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
									},
									pixel_id: {
										type: 'string',
										description: 'The Snapchat ID of the linked Snap Pixel.',
									},
									event_sources: {
										type: 'object',
										description:
											'Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).',
										properties: {
											MOBILE_APP: {
												type: 'array',
												description: 'A list with a single Snap App ID.',
												items: {
													type: 'string',
													description: 'A Snap App ID.',
												},
											},
										},
										required: [],
									},
									delivery_constraint: {
										type: 'string',
										description:
											'Type of delivery. Values: `DAILY_BUDGET`, `LIFETIME_BUDGET`, `REACH_AND_FREQUENCY`.',
									},
									pacing_type: {
										type: 'string',
										description: 'Pacing. Values: `STANDARD`, `ACCELERATED`.',
									},
									creation_state: {
										type: 'string',
										description:
											'Creation state. Value seen in the docs: `PUBLISHED`.',
									},
									delivery_status: {
										type: 'array',
										description:
											'Reasons that affect delivery. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `INVALID_TARGETING_REACH_STATUS`, `INVALID_PENDING_TARGETING_REACH_STATUS`, `INVALID_AD_SQUAD_HAS_NO_ACTIVE_ADS`, `INVALID_AD_SQUAD_WIREOBJECT`, `INVALID_INTERNAL_PLACEMENT`, `INVALID_AD_SQUAD_HAS_UNSUPPORTED_AD_TYPE`, `INVALID_UNSUPPORTED_AD_SQUAD_TYPE`, `INVALID_AD_SQUAD_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_SQUAD_REALTIME_LIFETIME_SPEND`, `INVALID_AD_SQUAD_DAILY_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_DAILY_SPEND`, `INVALID_AD_SQUAD_RESERVED_STATUS_NOT_ACTIVE`, `NOT_DELIVERING_AD_CONTAINS_INVALID_AUDIENCE`, `LEARNING PHASE`.',
										items: {
											type: 'string',
											description: 'One delivery status value.',
										},
									},
									skadnetwork_properties: {
										type: 'object',
										description: 'SKAdNetwork enrollment of the ad squad.',
										properties: {
											status: {
												type: 'string',
												description:
													'SKAdNetwork enrollment status. Values: `ENROLLED`, `NEVER_ENROLLED`, `WITHDRAWN`.',
											},
											enable_skoverlay: {
												type: 'boolean',
												description:
													'Whether the Apple SKOverlay is enabled.',
											},
											ecid_enrollment_status: {
												type: 'string',
												description:
													'Whether an Apple Campaign ID is attached. Values: `ATTACHED`, `DETACHED`.',
											},
										},
										required: [],
									},
									brand_safety_config: {
										type: 'object',
										description:
											'Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.',
										properties: {
											inventory_option: {
												type: 'string',
												description:
													'`LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`. Values: `FULL_INVENTORY`, `LIMITED_INVENTORY`.',
											},
										},
										required: [],
									},
									child_ad_type: {
										type: 'string',
										description:
											'Ad type used in the ad squad. Values: `SNAP_AD`, `LONGFORM_VIDEO`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `LENS_LONGFORM_VIDEO`, `COLLECTION`.',
									},
									forced_view_setting: {
										type: 'string',
										description:
											'Whether the ad squad contains creatives that can serve as a Commercial. Values: `FULL_DURATION`, `SIX_SECONDS`, `NONE`.',
									},
									story_ad_creative_type: {
										type: 'string',
										description:
											'Creative type used in Dynamic Story Ads. Values: `APP_INSTALL`, `WEB_VIEW`, `DEEP_LINK`.',
									},
									measurement_provider_names: {
										type: 'array',
										description:
											'Third-party measurement providers. Values: `DOUBLEVERIFY`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									cap_and_exclusion_config: {
										type: 'object',
										description:
											'Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).',
										properties: {
											frequency_cap_config: {
												type: 'array',
												description: 'Frequency cap rules.',
												items: {
													type: 'object',
													description: 'One frequency cap rule.',
													properties: {
														frequency_cap_count: {
															type: 'number',
															description:
																'Number of times an ad is shown to a user in the interval.',
														},
														frequency_cap_type: {
															type: 'string',
															description:
																'What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`. Values: `IMPRESSIONS`.',
														},
														time_interval: {
															type: 'number',
															description:
																'Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.',
														},
														frequency_cap_interval: {
															type: 'string',
															description:
																'Unit of `time_interval`. Values: `HOURS`, `DAYS`.',
														},
													},
													required: [],
												},
											},
											is_industry_exclusive: {
												type: 'boolean',
												description:
													'Industry exclusivity flag. The docs show it only in a Reach and Frequency response example.',
											},
											is_industry_competitively_separated: {
												type: 'boolean',
												description:
													'Competitive separation flag. The docs show it only in a Reach and Frequency response example.',
											},
										},
										required: [],
									},
									ad_scheduling_config: {
										type: 'object',
										description:
											"Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.",
										properties: {
											monday: {
												type: 'object',
												description: 'Hours to run ads on Monday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											tuesday: {
												type: 'object',
												description: 'Hours to run ads on Tuesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											wednesday: {
												type: 'object',
												description: 'Hours to run ads on Wednesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											thursday: {
												type: 'object',
												description: 'Hours to run ads on Thursday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											friday: {
												type: 'object',
												description: 'Hours to run ads on Friday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											saturday: {
												type: 'object',
												description: 'Hours to run ads on Saturday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											sunday: {
												type: 'object',
												description: 'Hours to run ads on Sunday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									campaign_budget_optimization_properties: {
										type: 'object',
										description:
											'Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).',
										properties: {
											daily_min_spend_micro: {
												type: 'number',
												description:
													'Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).',
											},
											daily_max_spend_micro: {
												type: 'number',
												description:
													'Maximum daily spend. In micro-currency (1.00 = 1000000).',
											},
											lifetime_min_spend_micro: {
												type: 'number',
												description:
													'Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).',
											},
											lifetime_max_spend_micro: {
												type: 'number',
												description:
													'Maximum lifetime spend. In micro-currency (1.00 = 1000000).',
											},
										},
										required: [],
									},
									included_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.inclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									excluded_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.exclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									reach_and_frequency_status: {
										type: 'string',
										description:
											'Reach and Frequency booking status (beta, allowlisted ad accounts only). Values: `PENDING`, `ACTIVE`, `FAILED`.',
									},
									reach_goal: {
										type: 'number',
										description:
											'Reach goal of a Reach and Frequency booking (beta).',
									},
									impression_goal: {
										type: 'number',
										description:
											'Impression goal of a Reach and Frequency booking (beta).',
									},
									reach_and_frequency_rate_micro: {
										type: 'number',
										description:
											'Reach and Frequency rate in micro-currency (beta). The docs show it only in a response example.',
									},
									delivery_properties_version: {
										type: 'number',
										description:
											'Version number of the delivery properties. The docs show it only in a response example, with no description.',
									},
									deleted: {
										type: 'boolean',
										description:
											'Whether the ad squad is deleted. Returned only when you request `read_deleted_entities`.',
									},
									separated_types: {
										type: 'array',
										description:
											'Targeting types moved to the separate targeting spec resource (more than 500 criteria). The attribute table lists it on the ad squad; the response examples show it inside `targeting`.',
										items: {
											type: 'string',
											description: 'A targeting type, for example `GEO`.',
										},
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'getCampaign',
		label: 'Get a campaign',
		description: 'Returns a Snapchat campaign by its ID.',
		context:
			'---\nname: getCampaign\ndescription: Returns a Snapchat campaign by its ID.\n---\n\n# Get a campaign\n\nCalls `GET /campaigns/{campaign_id}` and returns one campaign.\n\n## Required IDs\n\n- `campaign_id`: get it from the listCampaigns endpoint.\n\n## Options\n\n- `read_deleted_entities`: `true` returns the `deleted` attribute when the campaign is deleted. Only `true` is documented.\n\n## Use before an update\n\nThe updateCampaign endpoint replaces the whole campaign (PUT). Call this endpoint first and send every current value back with your changes.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id` and `campaigns`, a list with one item. The campaign is in `campaigns[0].campaign`.\n\n- `objective` is deprecated (replaced by `objective_v2_properties`) but Snapchat still returns it.\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page; responses can contain codes that are not listed there.\n\n## Transformations\n\nNone.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/campaigns#get-a-specific-campaign\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				campaign_id: {
					type: 'string',
					description:
						'The Snapchat ID of the campaign. Get it from the listCampaigns endpoint.',
				},
				read_deleted_entities: {
					type: 'boolean',
					description:
						'Set to `true` to return the `deleted` attribute when the campaign is deleted. Only `true` is documented.',
				},
			},
			required: ['campaign_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				campaigns: {
					type: 'array',
					description: 'One item per campaign.',
					items: {
						type: 'object',
						description: 'The result for one campaign.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							campaign: {
								type: 'object',
								description: 'The campaign.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the campaign. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the campaign was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the campaign was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The campaign name. Maximum 375 characters.',
									},
									ad_account_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad account that owns the campaign.',
									},
									status: {
										type: 'string',
										description:
											'The campaign status. Values: `ACTIVE`, `PAUSED`.',
									},
									start_time: {
										type: 'string',
										description: 'When the campaign starts (ISO 8601).',
									},
									end_time: {
										type: 'string',
										description: 'When the campaign ends (ISO 8601).',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).',
									},
									lifetime_spend_cap_micro: {
										type: 'number',
										description:
											'The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000.',
									},
									measurement_spec: {
										type: 'object',
										description:
											'The apps tracked for app install and post-install attribution on the ads of this campaign.',
										properties: {
											ios_app_id: {
												type: 'string',
												description:
													'The App Store ID of the iOS app, for example `1234`.',
											},
											android_app_url: {
												type: 'string',
												description:
													'The package name of the Android app, for example `com.snapchat.android`.',
											},
										},
										required: [],
									},
									objective: {
										type: 'string',
										description:
											'Deprecated. Replaced by `objective_v2_properties`; Snapchat still returns it and fills it in automatically. Documented values: `BRAND_AWARENESS` (default), `APP_CONVERSION`, `APP_INSTALL`, `CATALOG_SALES`, `ENGAGEMENT`, `LEAD_GENERATION`, `VIDEO_VIEW`, `WEB_CONVERSION`, `PROMOTE_STORIES`, `PROMOTE_PLACES`. Responses can also hold values outside this list, for example `APP_PROMOTION` or `SALES`.',
									},
									objective_v2_properties: {
										type: 'object',
										description:
											'The campaign objective. It replaces `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals offered to the ad squads.',
										properties: {
											objective_v2_type: {
												type: 'string',
												description:
													'The objective type. Values: `AWARENESS_AND_ENGAGEMENT`, `SALES`, `TRAFFIC`, `APP_PROMOTION`, `LEADS`.',
											},
											promotion_type: {
												type: 'string',
												description:
													'The promotion type. Values: `PROMOTE_PLACES`, `PROMOTE_SHOWS`, `APP_INSTALL`, `APP_REENGAGEMENT`.',
											},
											is_auto_generated: {
												type: 'boolean',
												description:
													'Whether Snapchat filled in `objective_v2_properties` automatically from the old `objective` value. Shown only in the response examples; the docs do not describe it.',
											},
										},
										required: [],
									},
									buy_model: {
										type: 'string',
										description:
											'The buy model. Values: `AUCTION` (default), `RESERVED` (Reach & Frequency campaigns).',
									},
									reserved_type: {
										type: 'string',
										description:
											'The reserved buy type, used only for Reach & Frequency campaigns. Value: `REACH_AND_FREQUENCY`.',
									},
									regulations: {
										type: 'object',
										description: 'The regulation settings of the campaign.',
										properties: {
											restricted_delivery_signals: {
												type: 'boolean',
												description:
													'Whether the campaign runs housing, credit or employment (HCE) ads.',
											},
											candidate_ballot_information: {
												type: 'string',
												description:
													'Candidate or ballot information for political ads.',
											},
										},
										required: [],
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the campaign. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Campaign codes: `INVALID_CAMPAIGN_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_CAMPAIGN_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_REALTIME_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_DAILY_SPEND`, `NO_VALID_AD_SQUAD`, `INVALID_RF_FOR_RESERVED_BUY`, `INVALID_UNKNOWN_FORECAST_ERROR`, `INVALID_CAMPAIGN_HAS_NO_ACTIVE_AD_SQUAD`, `INVALID_TEST_ACCOUNT`. The response examples also show `DELIVERING` and `INVALID_UNKNOWN`, so the list is not closed.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									mobile_app_properties: {
										type: 'object',
										description:
											'The app install configuration that applies to every ad squad in the campaign, including SKAdNetwork enrollment.',
										properties: {
											app_optimization_type: {
												type: 'string',
												description:
													'The attribution and optimization logic. Values: `SKAN`, `UNIFIED`, `UNIFIED_WITH_SKAN_MEASURE`.',
											},
											skad_network_status: {
												type: 'string',
												description:
													'The SKAdNetwork enrollment. Values: `ENROLLED`, `NOT_ENROLLED`.',
											},
											mobile_app_id: {
												type: 'string',
												description: 'The Snap App ID of the mobile app.',
											},
										},
										required: [],
									},
									shared_properties: {
										type: 'object',
										description:
											'The Smart Budgets rules that every ad squad in the campaign must mirror.',
										properties: {
											shared_conversion_location: {
												type: 'string',
												description:
													'The conversion location. Values: `APP`, `WEB`, `CALL`, `TEXT`, `LEAD_FORM`.',
											},
											shared_conversion_window: {
												type: 'string',
												description:
													'The conversion window every ad squad must use. Values in the docs: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
											},
											shared_optimization_goal: {
												type: 'string',
												description:
													'The optimization goal every ad squad must use. Values in the docs: `IMPRESSIONS`, `PIXEL_PURCHASE`.',
											},
											shared_ad_squad_bid_strategy: {
												type: 'string',
												description:
													'The bid strategy every ad squad must use. The shared properties table lists `AUTOBID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`; the response examples return `AUTO_BID`.',
											},
											target_cost_in_micro: {
												type: 'number',
												description:
													'The target cost bid shared by all ad squads, in micro-currency.',
											},
											shared_pixel_id: {
												type: 'string',
												description:
													'The Snapchat ID of the Pixel every ad squad must use.',
											},
										},
										required: [],
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the campaign is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									product_properties: {
										type: 'object',
										description:
											'The Dynamic Product Ads settings of the campaign. See [Dynamic Product Ads](https://developers.snap.com/marketing-api/Ads-API/dynamic-product-ads#create-the-campaign).',
										properties: {
											catalog_id: {
												type: 'string',
												description:
													'The Snapchat ID of the product catalog attached to the campaign.',
											},
										},
										required: [],
									},
									pacing_level: {
										type: 'string',
										description:
											'Where pacing is set. Values: `AD_SQUAD`, `CAMPAIGN` (Smart Budgets).',
									},
									auto_bid_max_bid_micro: {
										type: 'number',
										description:
											'Read-only. Set automatically with Smart Budgets: the highest bid of the ad squads in the campaign, in micro-currency.',
									},
									creation_state: {
										type: 'string',
										description:
											'The creation state of the campaign, for example `PUBLISHED`. Shown only in the examples; the docs give no description or value list.',
									},
									pacing_properties_version: {
										type: 'number',
										description:
											'The version number of the pacing properties, for example `0`. Shown only in the examples; the docs give no description.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									created_by_user: {
										type: 'string',
										description:
											'The user who created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'getOrganizationMember',
		label: 'Get an organization member',
		description: 'Returns an organization member by its ID.',
		context:
			'---\nname: getOrganizationMember\ndescription: Returns an organization member by its ID.\n---\n\nReturns one member of an organization (`GET /v1/members/{member_id}`).\n\n- `member_id` (required): get it from the listOrganizationMembers endpoint.\n- `member_status` is `INVITED` until the user accepts the email invitation, then `MEMBER`.\n- The response is the raw Snapchat body: `request_status`, `request_id` and `members`, a list with one `{ sub_request_status, member }` item.\n\nNo IML transformation is applied.\n\nDocs: [Get a specific member](https://developers.snap.com/marketing-api/Ads-API/members#get-a-specific-member).\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				member_id: {
					type: 'string',
					description:
						'The Snapchat ID of the member. Get it from the listOrganizationMembers endpoint.',
				},
			},
			required: ['member_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				members: {
					type: 'array',
					description: 'A list with the requested member as its only item.',
					items: {
						type: 'object',
						description: 'The result for one member.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error code and message for this item. Present only when the item failed.',
							},
							member: {
								type: 'object',
								description: 'The member.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the member.',
									},
									created_at: {
										type: 'string',
										description: 'When the member was created (ISO 8601, UTC).',
									},
									updated_at: {
										type: 'string',
										description:
											'When the member was last updated (ISO 8601, UTC).',
									},
									email: {
										type: 'string',
										description: 'The email address of the user.',
									},
									organization_id: {
										type: 'string',
										description: 'The Snapchat ID of the organization.',
									},
									display_name: {
										type: 'string',
										description: 'The name of the user.',
									},
									member_status: {
										type: 'string',
										description:
											'The member status. Values: `INVITED` (the user has not accepted the email invitation yet), `MEMBER` (the user accepted it).',
									},
									snapchat_username: {
										type: 'string',
										description:
											'Snapchat username of the member. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listAdAccountAds',
		label: 'List ads in an ad account',
		description: 'Lists the ads in a Snapchat ad account, one page per call.',
		context:
			'---\nname: listAdAccountAds\ndescription: Lists the ads in a Snapchat ad account, one page per call.\n---\n\n# List ads in an ad account\n\nCalls `GET /adaccounts/{ad_account_id}/ads` and returns one page of the ads in the ad account.\n\n## Required IDs\n\n- `ad_account_id`: get it from the listAdAccounts endpoint. That endpoint needs an organization ID from the listOrganizations endpoint.\n\n## Paging\n\n- `limit` sets the page size, from 50 to 1000. Snapchat uses 1000 when it is not sent.\n- When more ads exist, the response has `paging.next_link`, the full URL of the next page. Take its `cursor` query value and call this endpoint again with the same `ad_account_id`, `limit` and `sort`, plus `cursor`.\n- On the last page `paging` is empty. The docs list `cursor` only inside `paging.next_link`, not as a parameter.\n- Paginated results are ordered by creation time unless `sort` is set.\n\n## Options\n\n- `sort`: `updated_at-desc` or `created_at-desc`. Cannot be combined with `read_deleted_entities`.\n- `read_deleted_entities`: `true` returns the `deleted` attribute on deleted ads. Only `true` is documented.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id`, `paging` and `ads`. Each `ads` item holds `sub_request_status` and the `ad` object.\n\n- `render_type` has no documented value list; the examples show `STATIC` and `DYNAMIC`.\n- `on_swipe_tracking_urls` and `third_party_tracking_urls` are deprecated (sunset on 1 January 2020) and may not be returned. Use `third_party_on_swipe_tracking_urls` and `third_party_paid_impression_tracking_urls`.\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page.\n\n## Transformations\n\nNone. Query values are sent as given; empty ones are dropped by the runtime.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ads#get-all-ads-under-an-ad-account and https://developers.snap.com/marketing-api/Ads-API/api-patterns#pagination\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_account_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad account. Get it from the listAdAccounts endpoint.',
				},
				read_deleted_entities: {
					type: 'boolean',
					description:
						'Set to `true` to return the `deleted` attribute on deleted ads. Only `true` is documented. Cannot be combined with `sort`.',
				},
				sort: {
					type: 'string',
					description:
						'Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated ads by creation time. Cannot be combined with `read_deleted_entities`.',
					default: '',
					enum: ['', 'updated_at-desc', 'created_at-desc'],
				},
				limit: {
					type: 'number',
					description: 'The number of ads per page, from 50 to 1000. Default 1000.',
					minimum: 50,
					maximum: 1000,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.',
				},
			},
			required: ['ad_account_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				paging: {
					type: 'object',
					description: 'Paging details. Empty on the last page.',
					properties: {
						next_link: {
							type: 'string',
							description:
								'The full URL of the next page. Its `cursor` query value goes into the `cursor` input of the next call. Missing on the last page.',
						},
					},
					required: [],
				},
				ads: {
					type: 'array',
					description: 'One item per ad.',
					items: {
						type: 'object',
						description: 'The result for one ad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							ad: {
								type: 'object',
								description: 'The ad.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the ad was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the ad was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The ad name. Maximum 375 characters.',
									},
									ad_squad_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad squad that contains the ad.',
									},
									creative_id: {
										type: 'string',
										description:
											'The Snapchat ID of the creative the ad shows.',
									},
									status: {
										type: 'string',
										description: 'The ad status. Values: `ACTIVE`, `PAUSED`.',
									},
									type: {
										type: 'string',
										description:
											'The ad type. Values: `SNAP_AD`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `COLLECTION`, `LEAD_GENERATION`, `REMINDER`.',
									},
									render_type: {
										type: 'string',
										description:
											'How the ad is rendered. The docs give no value list: the examples show `STATIC` and `DYNAMIC`, and the Dynamic Product Ads guide sets `DYNAMIC` for dynamic product ads.',
									},
									review_status: {
										type: 'string',
										description:
											'Read-only. The ad review status. Values: `PENDING`, `APPROVED`, `REJECTED`.',
									},
									review_status_reasons: {
										type: 'array',
										description:
											'Read-only. The reasons why the ad was rejected, present when `review_status` is `REJECTED`.',
										items: {
											type: 'string',
											description: 'A rejection reason, as free text.',
										},
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the ad. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Ad codes: `NOT_APPROVED_AD`, `INVALID_NOT_APPROVED_REVIEW_STATUS`, `INVALID_PENDING_REVIEW_STATUS`, `INVALID_DYNAMIC_CONTENT_MARKUP`, `INVALID_UNSUPPORTED_AD_TYPE`, `INVALID_NO_CREATIVE_EFFECTIVE_ACTIVE`, `INVALID_DYNAMIC_FILTER`, `INVALID_CREATIVE_PACKAGING_STATUS`, `INVALID_SKOV_REQUIRES_SKAN`.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									paying_advertiser_name: {
										type: 'string',
										description:
											'The name of the paying advertiser or political entity. Inherited from the ad account and cannot be changed. No response example shows it.',
									},
									third_party_on_swipe_tracking_urls: {
										type: 'array',
										description:
											'Third-party swipe tags, run when the user swipes to the attachment. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party swipe tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									third_party_paid_impression_tracking_urls: {
										type: 'array',
										description:
											'Third-party impression tags, run on each ad impression. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party impression tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the ad is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									on_swipe_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_on_swipe_tracking_urls`; the docs do not give its type.',
									},
									third_party_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_paid_impression_tracking_urls`; the docs do not give its type.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listAdAccountAdSquads',
		label: 'List ad squads in an ad account',
		description: 'Lists the ad squads in a Snapchat ad account, one page per call.',
		context:
			"---\nname: listAdAccountAdSquads\ndescription: Lists the ad squads in a Snapchat ad account, one page per call.\n---\n\n# List ad squads in an ad account\n\nCalls `GET /adaccounts/{ad_account_id}/adsquads` and returns one page of the ad squads in all campaigns of the ad account. Use it to find an ad squad ID when you do not know its campaign. To list the ad squads of one campaign, use the listCampaignAdSquads endpoint.\n\n## Required IDs\n\n- `ad_account_id`: get it from the listAdAccounts endpoint. That endpoint needs an organization ID from the listOrganizations endpoint.\n\n## Paging\n\n- `limit` sets the page size, from 50 to 1000. Snapchat uses 1000 when it is not sent.\n- When more ad squads exist, the response has `paging.next_link`, the full URL of the next page. Take its `cursor` query value and call this endpoint again with the same inputs, plus `cursor`.\n- On the last page `paging` is empty. The docs list `cursor` only inside `paging.next_link`, not as a parameter.\n- Paginated results are ordered by creation time unless `sort` is set.\n\n## Options\n\n- `sort`: `updated_at-desc` or `created_at-desc`. Cannot be combined with `read_deleted_entities`.\n- `read_deleted_entities`: `true` also returns deleted ad squads, with the `deleted` attribute. Only `true` is documented.\n- `return_placement_v2`: `true` returns the `placement_v2` attribute. Only `true` is documented.\n- `targeting_v2` is not documented for this call. To get the compact targeting style, use the listCampaignAdSquads or getAdSquad endpoint.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id`, `paging` and `adsquads`. Each `adsquads` item holds `sub_request_status` and the `adsquad` object.\n\n- Deprecated fields that Snapchat still returns: `auto_bid`, `target_bid`, `placement`, `targeting.enable_targeting_expansion`; `roas_value_micro` and the `MIN_ROAS` bid strategy may appear on old ad squads; `included_content_types` and `excluded_content_types` are replaced by `placement_v2`.\n- An ad squad with more than 500 targeting criteria returns `separated_types` (for example `GEO`) and not the moved criteria. Those live in the separate targeting spec resource, which this app's endpoints do not cover; the arbitraryCall endpoint can read it.\n- Reach and Frequency fields appear only on Reach and Frequency ad squads (beta, allowlisted ad accounts).\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page.\n\n## Transformations\n\nNone. Query values are sent as given; empty ones are dropped by the runtime.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ad-squads#fetch-all-ad-squads-under-an-ad-account and https://developers.snap.com/marketing-api/Ads-API/api-patterns#pagination\n",
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_account_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad account. Get it from the listAdAccounts endpoint.',
				},
				read_deleted_entities: {
					type: 'boolean',
					description:
						'Set to `true` to return the `deleted` attribute on deleted ad squads. Only `true` is documented. Cannot be combined with `sort`.',
				},
				sort: {
					type: 'string',
					description:
						'Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated ad squads by creation time. Cannot be combined with `read_deleted_entities`.',
					default: '',
					enum: ['', 'updated_at-desc', 'created_at-desc'],
				},
				return_placement_v2: {
					type: 'boolean',
					description:
						'Set to `true` to return the `placement_v2` attribute. Only `true` is documented.',
				},
				limit: {
					type: 'number',
					description: 'The number of ad squads per page, from 50 to 1000. Default 1000.',
					minimum: 50,
					maximum: 1000,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.',
				},
			},
			required: ['ad_account_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.',
				},
				request_id: { type: 'string', description: 'Snapchat ID of the request.' },
				paging: {
					type: 'object',
					description: 'Paging data. Empty on the last page.',
					properties: {
						next_link: {
							type: 'string',
							description:
								'Full URL of the next page. Take its `cursor` query value and send it as the `cursor` input. Missing on the last page.',
						},
					},
					required: [],
				},
				adsquads: {
					type: 'array',
					description: 'Ad squad results, one item per ad squad.',
					items: {
						type: 'object',
						description: 'Result for one ad squad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'Status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'Why this item failed, as `Error code: <code>, message: <message>`. Present only when `sub_request_status` is `ERROR`.',
							},
							adsquad: {
								type: 'object',
								description: 'The ad squad.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad squad.',
									},
									updated_at: {
										type: 'string',
										description: 'When the ad squad was last updated.',
									},
									created_at: {
										type: 'string',
										description: 'When the ad squad was created.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad squad. The docs show it only in a response example.',
									},
									created_by_user: {
										type: 'string',
										description:
											'ID of the user who created the ad squad. The docs show it only in a response example.',
									},
									name: { type: 'string', description: 'Ad squad name.' },
									status: {
										type: 'string',
										description:
											'Configured ad squad status. Values: `ACTIVE`, `PAUSED`.',
									},
									effective_status: {
										type: 'string',
										description:
											'Effective status, taking the parent entities into account. Values seen in the docs: `ACTIVE`, `PAUSED`.',
									},
									campaign_id: {
										type: 'string',
										description: 'The Snapchat ID of the parent campaign.',
									},
									type: {
										type: 'string',
										description:
											'Ad squad type. Values: `SNAP_ADS`, `LENS`, `FILTER`.',
									},
									targeting: {
										type: 'object',
										description:
											'Targeting spec of the ad squad. Requests with `targeting_v2=ENABLED` return it in the compact style. When the ad squad has more than 500 targeting criteria, the moved criteria are missing and `separated_types` lists their types. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec).',
										properties: {
											geos: {
												type: 'array',
												description:
													'Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.',
												items: {
													type: 'object',
													description:
														'One geo target. The fields inside one entry are combined with AND.',
													properties: {
														country_code: {
															type: 'string',
															description:
																'ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).',
														},
														region_id: {
															type: 'array',
															description:
																'Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat region or state ID.',
															},
														},
														metro_id: {
															type: 'array',
															description:
																'Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat metro (DMA) ID.',
															},
														},
														postal_code: {
															type: 'array',
															description:
																'Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.',
															items: {
																type: 'string',
																description:
																	'A postal or zip code.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude this geo target. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											demographics: {
												type: 'array',
												description:
													'Demographic targets (include only). Required when you target more than one country.',
												items: {
													type: 'object',
													description:
														'One demographic target. The fields inside one entry are combined with AND.',
													properties: {
														gender: {
															type: 'string',
															description:
																'Gender to target. Leave it out to target all genders. Values: `MALE`, `FEMALE`, `OTHER`.',
														},
														age_groups: {
															type: 'array',
															description:
																'Predefined age groups to target. Use either age groups or `min_age`/`max_age`. Values: `13-17`, `18-20`, `21-24`, `25-34`, `35+`.',
															items: {
																type: 'string',
																description:
																	'One value from the list above.',
															},
														},
														min_age: {
															type: 'string',
															description:
																'Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads. Returned as a string, for example "18".',
														},
														max_age: {
															type: 'string',
															description:
																'Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string. Returned as a string, for example "18".',
														},
														languages: {
															type: 'array',
															description:
																'Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.',
															items: {
																type: 'string',
																description:
																	'A language ID such as `en` or `es`.',
															},
														},
														advanced_demographics: {
															type: 'array',
															description:
																'Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An advanced demographics ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Demographic targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											devices: {
												type: 'array',
												description:
													'Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.',
												items: {
													type: 'object',
													description:
														'One device target. The fields inside one entry are combined with AND.',
													properties: {
														os_type: {
															type: 'string',
															description:
																'Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`. Values: `iOS`, `ANDROID`, `WEB`.',
														},
														os_version_min: {
															type: 'string',
															description:
																'Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														os_version_max: {
															type: 'string',
															description:
																'Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														connection_type: {
															type: 'string',
															description:
																'Network connection type to target. Values: `WIFI`, `CELL`.',
														},
														carrier_id: {
															type: 'array',
															description:
																'Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.',
															items: {
																type: 'string',
																description: 'A mobile carrier ID.',
															},
														},
														marketing_name: {
															type: 'array',
															description:
																'Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.',
															items: {
																type: 'string',
																description: 'A device make ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Device targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											interests: {
												type: 'array',
												description:
													'Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.',
												items: {
													type: 'object',
													description: 'One interest target.',
													properties: {
														category_id: {
															type: 'array',
															description:
																'Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An interest category ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											locations: {
												type: 'array',
												description:
													'Location targets (include only): location categories or point-radius circles.',
												items: {
													type: 'object',
													description: 'One location target.',
													properties: {
														circles: {
															type: 'array',
															description:
																'Point-radius circles to target. Up to 500 circles.',
															items: {
																type: 'object',
																description:
																	'One circle around a point.',
																properties: {
																	latitude: {
																		type: 'number',
																		description:
																			'Latitude in decimal degrees. Required in each circle.',
																	},
																	longitude: {
																		type: 'number',
																		description:
																			'Longitude in decimal degrees. Required in each circle.',
																	},
																	radius: {
																		type: 'number',
																		description:
																			'Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.',
																	},
																	unit: {
																		type: 'string',
																		description:
																			'Unit of `radius`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
																	},
																},
																required: [],
															},
														},
														location_type: {
															type: 'array',
															description:
																'Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.',
															items: {
																type: 'string',
																description:
																	'A location category ID.',
															},
														},
														proximity: {
															type: 'number',
															description:
																'Distance around the selected location categories. Required when you use `location_type`.',
														},
														proximity_unit: {
															type: 'string',
															description:
																'Unit of `proximity`. Required when you use `location_type`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
														},
														operation: {
															type: 'string',
															description:
																'Location targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											segments: {
												type: 'array',
												description:
													'Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.',
												items: {
													type: 'object',
													description: 'One audience segment target.',
													properties: {
														segment_id: {
															type: 'array',
															description:
																'Audience segment IDs of the ad account.',
															items: {
																type: 'string',
																description:
																	'An audience segment ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these segments. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											app_install_states: {
												type: 'array',
												description:
													'Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.',
												items: {
													type: 'object',
													description: 'One app install state target.',
													properties: {
														state: {
															type: 'string',
															description:
																'Install state to target. Values: `INSTALLED`, `NOT_INSTALLED`, `ALL`.',
														},
														snap_app_ids: {
															type: 'array',
															description:
																'Snap App IDs the install state applies to.',
															items: {
																type: 'string',
																description: 'A Snap App ID.',
															},
														},
													},
													required: [],
												},
											},
											regulated_content: {
												type: 'boolean',
												description:
													'Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.',
											},
											auto_expansion_options: {
												type: 'object',
												description:
													'Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.',
												properties: {
													interest_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether interest expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													custom_audience_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether custom audience expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													demographic_expansion_option: {
														type: 'object',
														description:
															'Demographic expansion settings for Smart targeting.',
														properties: {
															suggested_min_age: {
																type: 'string',
																description:
																	'Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string. Returned as a string, for example "18".',
															},
														},
														required: [],
													},
													auto_expansion_type: {
														type: 'string',
														description:
															'`SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`. Values: `SMART_TARGETING`.',
													},
												},
												required: [],
											},
											enable_targeting_expansion: {
												type: 'boolean',
												description:
													'Deprecated. Replaced by `auto_expansion_options`. Still returned by the API.',
											},
											product_audiences: {
												type: 'array',
												description:
													'Product audiences for Dynamic Product Ads. Responses usually return an empty list. The docs show this key only in examples, with no attribute table.',
												items: {
													type: 'object',
													description:
														'One product audience, as shown in the docs examples.',
													properties: {
														product_set: {
															type: 'string',
															description: 'ID of the product set.',
														},
														event_type: {
															type: 'string',
															description:
																'Event type. Values seen in the docs examples: `PAGE_VIEW`, `ADD_CART`, `PURCHASE`, `VIEW_CONTENT`.',
														},
														retention_seconds: {
															type: 'number',
															description:
																'Look-back window in seconds.',
														},
														operation: {
															type: 'string',
															description:
																'Whether the audience is included or excluded. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											separated_types: {
												type: 'array',
												description:
													'Targeting types moved to the separate targeting spec resource because the ad squad has more than 500 targeting criteria, for example `GEO`. When this is set, the moved criteria are not returned here.',
												items: {
													type: 'string',
													description:
														'A targeting type, for example `GEO`.',
												},
											},
										},
										required: [],
									},
									targeting_reach_status: {
										type: 'string',
										description:
											'Whether the targeting reaches enough users. Value seen in the docs: `VALID`.',
									},
									placement: {
										type: 'string',
										description:
											'Deprecated. Legacy placement, replaced by `placement_v2`. Values: `SNAP_ADS`, `USER_STORIES`, `CONTENT`, `DISCOVER_FEED`, `CAMERA`.',
									},
									placement_v2: {
										type: 'object',
										description:
											'Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2).',
										properties: {
											config: {
												type: 'string',
												description:
													'Placement configuration. Required when you send `placement_v2`. Values: `AUTOMATIC`, `CUSTOM`.',
											},
											platforms: {
												type: 'array',
												description:
													'Platforms to place the ads on. Required with `CUSTOM`. Values: `SNAPCHAT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											snapchat_positions: {
												type: 'array',
												description:
													'Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads. Values: `INTERSTITIAL_USER`, `INTERSTITIAL_CONTENT`, `INTERSTITIAL_SPOTLIGHT`, `INSTREAM`, `PUBLIC_STORIES_INSTREAM`, `CHAT_FEED`, `FEED`, `CAMERA`, `POST_CAPTURE_CAROUSEL`, `INSTREAM_SPOTLIGHT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											inclusion: {
												type: 'object',
												description:
													'Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to include. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
													premium_content_bundle_ids: {
														type: 'array',
														description:
															'Premium content bundle IDs for commercials. The docs show this key only in a placement example.',
														items: {
															type: 'string',
															description:
																'A premium content bundle ID.',
														},
													},
												},
												required: [],
											},
											exclusion: {
												type: 'object',
												description:
													'Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to exclude. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									billing_event: {
										type: 'string',
										description: 'Billing event. Values: `IMPRESSION`.',
									},
									bid_micro: {
										type: 'number',
										description:
											'Max bid or target cost in micro-currency (1.00 = 1000000).',
									},
									auto_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									target_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									bid_strategy: {
										type: 'string',
										description:
											'Bidding strategy. `MIN_ROAS` is deprecated (10 February 2025) and may appear on old ad squads. Values: `AUTO_BID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`, `MIN_ROAS`.',
									},
									roas_value_micro: {
										type: 'number',
										description:
											'Deprecated (10 February 2025, with `MIN_ROAS`). Minimum ROAS in micro-currency.',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'Daily budget in micro-currency (1.00 = 1000000).',
									},
									lifetime_budget_micro: {
										type: 'number',
										description:
											'Lifetime budget in micro-currency (1.00 = 1000000).',
									},
									start_time: {
										type: 'string',
										description: 'When the ad squad starts delivering.',
									},
									end_time: {
										type: 'string',
										description: 'When the ad squad stops delivering.',
									},
									optimization_goal: {
										type: 'string',
										description:
											'Optimization goal. Values: `IMPRESSIONS`, `SWIPES`, `APP_INSTALLS`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `USES`, `STORY_OPENS`, `PIXEL_PAGE_VIEW`, `PIXEL_ADD_TO_CART`, `LANDING_PAGE_VIEW`, `LEAD_FORM_SUBMISSIONS`, `PIXEL_PURCHASE`, `PIXEL_SIGNUP`, `APP_ADD_TO_CART`, `APP_PURCHASE`, `APP_SIGNUP`, `APP_REENGAGE_OPEN`, `APP_REENGAGE_PURCHASE`, `PIXEL_PURCHASE_VO`, `APP_PURCHASE_VO`, `APP_REENGAGE_ADD_TO_CART`, `APP_LEVEL_COMPLETE`, `APP_ACHIEVEMENT_UNLOCKED`, `APP_AD_VIEW`.',
									},
									conversion_window: {
										type: 'string',
										description:
											'Delivery optimization window. Values: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
									},
									pixel_id: {
										type: 'string',
										description: 'The Snapchat ID of the linked Snap Pixel.',
									},
									event_sources: {
										type: 'object',
										description:
											'Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).',
										properties: {
											MOBILE_APP: {
												type: 'array',
												description: 'A list with a single Snap App ID.',
												items: {
													type: 'string',
													description: 'A Snap App ID.',
												},
											},
										},
										required: [],
									},
									delivery_constraint: {
										type: 'string',
										description:
											'Type of delivery. Values: `DAILY_BUDGET`, `LIFETIME_BUDGET`, `REACH_AND_FREQUENCY`.',
									},
									pacing_type: {
										type: 'string',
										description: 'Pacing. Values: `STANDARD`, `ACCELERATED`.',
									},
									creation_state: {
										type: 'string',
										description:
											'Creation state. Value seen in the docs: `PUBLISHED`.',
									},
									delivery_status: {
										type: 'array',
										description:
											'Reasons that affect delivery. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `INVALID_TARGETING_REACH_STATUS`, `INVALID_PENDING_TARGETING_REACH_STATUS`, `INVALID_AD_SQUAD_HAS_NO_ACTIVE_ADS`, `INVALID_AD_SQUAD_WIREOBJECT`, `INVALID_INTERNAL_PLACEMENT`, `INVALID_AD_SQUAD_HAS_UNSUPPORTED_AD_TYPE`, `INVALID_UNSUPPORTED_AD_SQUAD_TYPE`, `INVALID_AD_SQUAD_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_SQUAD_REALTIME_LIFETIME_SPEND`, `INVALID_AD_SQUAD_DAILY_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_DAILY_SPEND`, `INVALID_AD_SQUAD_RESERVED_STATUS_NOT_ACTIVE`, `NOT_DELIVERING_AD_CONTAINS_INVALID_AUDIENCE`, `LEARNING PHASE`.',
										items: {
											type: 'string',
											description: 'One delivery status value.',
										},
									},
									skadnetwork_properties: {
										type: 'object',
										description: 'SKAdNetwork enrollment of the ad squad.',
										properties: {
											status: {
												type: 'string',
												description:
													'SKAdNetwork enrollment status. Values: `ENROLLED`, `NEVER_ENROLLED`, `WITHDRAWN`.',
											},
											enable_skoverlay: {
												type: 'boolean',
												description:
													'Whether the Apple SKOverlay is enabled.',
											},
											ecid_enrollment_status: {
												type: 'string',
												description:
													'Whether an Apple Campaign ID is attached. Values: `ATTACHED`, `DETACHED`.',
											},
										},
										required: [],
									},
									brand_safety_config: {
										type: 'object',
										description:
											'Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.',
										properties: {
											inventory_option: {
												type: 'string',
												description:
													'`LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`. Values: `FULL_INVENTORY`, `LIMITED_INVENTORY`.',
											},
										},
										required: [],
									},
									child_ad_type: {
										type: 'string',
										description:
											'Ad type used in the ad squad. Values: `SNAP_AD`, `LONGFORM_VIDEO`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `LENS_LONGFORM_VIDEO`, `COLLECTION`.',
									},
									forced_view_setting: {
										type: 'string',
										description:
											'Whether the ad squad contains creatives that can serve as a Commercial. Values: `FULL_DURATION`, `SIX_SECONDS`, `NONE`.',
									},
									story_ad_creative_type: {
										type: 'string',
										description:
											'Creative type used in Dynamic Story Ads. Values: `APP_INSTALL`, `WEB_VIEW`, `DEEP_LINK`.',
									},
									measurement_provider_names: {
										type: 'array',
										description:
											'Third-party measurement providers. Values: `DOUBLEVERIFY`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									cap_and_exclusion_config: {
										type: 'object',
										description:
											'Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).',
										properties: {
											frequency_cap_config: {
												type: 'array',
												description: 'Frequency cap rules.',
												items: {
													type: 'object',
													description: 'One frequency cap rule.',
													properties: {
														frequency_cap_count: {
															type: 'number',
															description:
																'Number of times an ad is shown to a user in the interval.',
														},
														frequency_cap_type: {
															type: 'string',
															description:
																'What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`. Values: `IMPRESSIONS`.',
														},
														time_interval: {
															type: 'number',
															description:
																'Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.',
														},
														frequency_cap_interval: {
															type: 'string',
															description:
																'Unit of `time_interval`. Values: `HOURS`, `DAYS`.',
														},
													},
													required: [],
												},
											},
											is_industry_exclusive: {
												type: 'boolean',
												description:
													'Industry exclusivity flag. The docs show it only in a Reach and Frequency response example.',
											},
											is_industry_competitively_separated: {
												type: 'boolean',
												description:
													'Competitive separation flag. The docs show it only in a Reach and Frequency response example.',
											},
										},
										required: [],
									},
									ad_scheduling_config: {
										type: 'object',
										description:
											"Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.",
										properties: {
											monday: {
												type: 'object',
												description: 'Hours to run ads on Monday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											tuesday: {
												type: 'object',
												description: 'Hours to run ads on Tuesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											wednesday: {
												type: 'object',
												description: 'Hours to run ads on Wednesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											thursday: {
												type: 'object',
												description: 'Hours to run ads on Thursday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											friday: {
												type: 'object',
												description: 'Hours to run ads on Friday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											saturday: {
												type: 'object',
												description: 'Hours to run ads on Saturday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											sunday: {
												type: 'object',
												description: 'Hours to run ads on Sunday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									campaign_budget_optimization_properties: {
										type: 'object',
										description:
											'Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).',
										properties: {
											daily_min_spend_micro: {
												type: 'number',
												description:
													'Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).',
											},
											daily_max_spend_micro: {
												type: 'number',
												description:
													'Maximum daily spend. In micro-currency (1.00 = 1000000).',
											},
											lifetime_min_spend_micro: {
												type: 'number',
												description:
													'Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).',
											},
											lifetime_max_spend_micro: {
												type: 'number',
												description:
													'Maximum lifetime spend. In micro-currency (1.00 = 1000000).',
											},
										},
										required: [],
									},
									included_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.inclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									excluded_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.exclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									reach_and_frequency_status: {
										type: 'string',
										description:
											'Reach and Frequency booking status (beta, allowlisted ad accounts only). Values: `PENDING`, `ACTIVE`, `FAILED`.',
									},
									reach_goal: {
										type: 'number',
										description:
											'Reach goal of a Reach and Frequency booking (beta).',
									},
									impression_goal: {
										type: 'number',
										description:
											'Impression goal of a Reach and Frequency booking (beta).',
									},
									reach_and_frequency_rate_micro: {
										type: 'number',
										description:
											'Reach and Frequency rate in micro-currency (beta). The docs show it only in a response example.',
									},
									delivery_properties_version: {
										type: 'number',
										description:
											'Version number of the delivery properties. The docs show it only in a response example, with no description.',
									},
									deleted: {
										type: 'boolean',
										description:
											'Whether the ad squad is deleted. Returned only when you request `read_deleted_entities`.',
									},
									separated_types: {
										type: 'array',
										description:
											'Targeting types moved to the separate targeting spec resource (more than 500 criteria). The attribute table lists it on the ad squad; the response examples show it inside `targeting`.',
										items: {
											type: 'string',
											description: 'A targeting type, for example `GEO`.',
										},
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listAdAccounts',
		label: 'List ad accounts',
		description: 'Returns one page of the ad accounts in an organization.',
		context:
			"---\nname: listAdAccounts\ndescription: Returns one page of the ad accounts in an organization.\n---\n\nReturns one page of the ad accounts that belong to an organization (`GET /v1/organizations/{organization_id}/adaccounts`).\n\n- `organization_id` (required): get it from the listOrganizations endpoint.\n- Paging: `limit` sets the page size, from 50 to 1000 (default 1000). Results are ordered by creation time. When more results exist, the response has `paging.next_link`, the full URL of the next page. To get the next page, call this endpoint again with the same `organization_id` and `limit`, and pass the `cursor` query value of `paging.next_link` as `cursor`. On the last page, `paging` is empty or missing. The docs show `cursor` only inside `next_link`, not as a documented parameter.\n- The response is the raw Snapchat body: `request_status`, `request_id`, `paging` and `adaccounts`, a list of `{ sub_request_status, adaccount }` items.\n- The listOrganizations endpoint with `with_ad_accounts` set to `true` returns a short form of the ad accounts the user can access, with the user's roles.\n\nNo IML transformation is applied: `limit` and `cursor` go to the query string as sent, and empty values are dropped from the query string.\n\nDocs: [Get all ad accounts](https://developers.snap.com/marketing-api/Ads-API/ad-accounts#get-all-ad-accounts), [Pagination](https://developers.snap.com/marketing-api/Ads-API/api-patterns#pagination).\n",
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				organization_id: {
					type: 'string',
					description:
						'The Snapchat ID of the organization. Get it from the listOrganizations endpoint.',
				},
				limit: {
					type: 'number',
					description:
						'The number of ad accounts per page, from 50 to 1000. Default: 1000.',
					minimum: 50,
					maximum: 1000,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.',
				},
			},
			required: ['organization_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				paging: {
					type: 'object',
					description: 'Paging details. Empty or missing on the last page.',
					properties: {
						next_link: {
							type: 'string',
							description:
								'The full URL of the next page. Its `cursor` query value is the `cursor` input of the next call. Missing on the last page.',
						},
					},
					required: [],
				},
				adaccounts: {
					type: 'array',
					description: 'The ad accounts on this page, ordered by creation time.',
					items: {
						type: 'object',
						description: 'The result for one ad account.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error code and message for this item. Present only when the item failed.',
							},
							adaccount: {
								type: 'object',
								description: 'The ad account.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad account.',
									},
									created_at: {
										type: 'string',
										description:
											'When the ad account was created (ISO 8601, UTC).',
									},
									updated_at: {
										type: 'string',
										description:
											'When the ad account was last updated (ISO 8601, UTC).',
									},
									name: { type: 'string', description: 'The ad account name.' },
									type: {
										type: 'string',
										description:
											'The account type. Values: `DIRECT`, `PARTNER`.',
									},
									status: {
										type: 'string',
										description:
											"The ad account status. Not in the docs' attribute table: the docs' examples show `ACTIVE` and `PENDING`, and the full list of values is not documented.",
									},
									organization_id: {
										type: 'string',
										description:
											'The Snapchat ID of the organization that owns the ad account.',
									},
									funding_source_ids: {
										type: 'array',
										description:
											'The Snapchat IDs of the funding sources of the ad account.',
										items: {
											type: 'string',
											description: 'The Snapchat ID of a funding source.',
										},
									},
									currency: {
										type: 'string',
										description:
											'The account currency. Values: `AUD`, `DKK`, `CAD`, `EUR`, `GBP`, `NOK`, `SEK`, `USD`.',
									},
									timezone: {
										type: 'string',
										description:
											'The account time zone. Snapchat stores all times in UTC. Values: `Africa/Cairo`, `Africa/Johannesburg`, `America/Anchorage`, `America/Cancun`, `America/Chicago`, `America/Dawson`, `America/Dawson_Creek`, `America/Denver`, `America/Edmonton`, `America/Halifax`, `America/Hermosillo`, `America/Los_Angeles`, `America/Mazatlan`, `America/Mexico_City`, `America/Montevideo`, `America/New_York`, `America/Phoenix`, `America/Rainy_River`, `America/Regina`, `America/Tijuana`, `America/Toronto`, `America/Vancouver`, `Asia/Amman`, `Asia/Beirut`, `Asia/Dubai`, `Asia/Hong_Kong`, `Asia/Irkutsk`, `Asia/Jerusalem`, `Asia/Kamchatka`, `Asia/Krasnoyarsk`, `Asia/Magadan`, `Asia/Nicosia`, `Asia/Omsk`, `Asia/Qatar`, `Asia/Riyadh`, `Asia/Shanghai`, `Asia/Singapore`, `Asia/Vladivostok`, `Asia/Yakutsk`, `Asia/Yekaterinburg`, `Atlantic/Canary`, `Australia/Perth`, `Australia/Sydney`, `Europe/Amsterdam`, `Europe/Berlin`, `Europe/Brussels`, `Europe/Dublin`, `Europe/Helsinki`, `Europe/Istanbul`, `Europe/Kaliningrad`, `Europe/London`, `Europe/Luxembourg`, `Europe/Madrid`, `Europe/Malta`, `Europe/Moscow`, `Europe/Oslo`, `Europe/Paris`, `Europe/Rome`, `Europe/Samara`, `Europe/Stockholm`, `Europe/Vienna`, `Europe/Vilnius`, `Europe/Warsaw`, `Europe/Zurich`, `Pacific/Auckland`, `Pacific/Honolulu`, `UTC`.',
									},
									advertiser: {
										type: 'string',
										description: 'The name of the advertiser.',
									},
									advertiser_organization_id: {
										type: 'string',
										description:
											'Read-only. The organization ID of the selected advertiser.',
									},
									billing_center_id: {
										type: 'string',
										description:
											"The Snapchat ID of the billing center of the ad account. Not in the docs' attribute table; shown in the update table and the examples.",
									},
									billing_type: {
										type: 'string',
										description: 'The billing type. Values: `IO`, `REVOLVING`.',
									},
									lifetime_spend_cap_micro: {
										type: 'number',
										description:
											'The lifetime spend cap of the account in micro-currency: 1.00 in the account currency is 1000000. Used when `billing_type` is `IO`. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).',
									},
									test: {
										type: 'boolean',
										description:
											'`true` for a test ad account. Test ad accounts can never serve live ads.',
									},
									paying_advertiser_name: {
										type: 'string',
										description:
											'The name of the paying advertiser or political entity. Set on ad accounts with political or advocacy ads. Up to 32 characters.',
									},
									regulations: {
										type: 'object',
										description:
											'Regulation settings. Set on ad accounts with credit, housing or employment ads.',
										properties: {
											restricted_delivery_signals: {
												type: 'boolean',
												description:
													'`true` when the ad account runs credit, housing or employment ads. It cannot be changed after it is set to `true`.',
											},
										},
										required: [],
									},
									agency_representing_client: {
										type: 'boolean',
										description:
											'`true` when the ad account is owned by an agency that buys ads for an advertiser.',
									},
									client_based_in_country: {
										type: 'string',
										description:
											'The country of the advertiser the agency represents. Value: `FR`. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
									},
									client_paying_invoices: {
										type: 'boolean',
										description:
											'`true` when the agency pays the invoices, `false` when the advertiser pays them. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
									},
									agency_client_metadata: {
										type: 'object',
										description:
											'Details of the advertiser the agency represents. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
										properties: {
											name: {
												type: 'string',
												description: 'The name of the advertiser.',
											},
											email: {
												type: 'string',
												description: 'The email address of the advertiser.',
											},
											address_line_1: {
												type: 'string',
												description:
													'The street address of the advertiser.',
											},
											city: {
												type: 'string',
												description: 'The city of the advertiser.',
											},
											administrative_district_level_1: {
												type: 'string',
												description:
													'The region of the advertiser, for example `FR-O`.',
											},
											country: {
												type: 'string',
												description:
													'The country code of the advertiser, for example `FR`.',
											},
											zipcode: {
												type: 'string',
												description: 'The postal code of the advertiser.',
											},
											tax_id: {
												type: 'string',
												description:
													'The tax ID of the advertiser, for example `FR12345678900`.',
											},
										},
										required: [],
									},
									delivery_status: {
										type: 'array',
										description:
											'Read-only. Delivery status codes of the ad account. Possible values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `NOT_ACTIVE_ORGANIZATION`, `NOT_ENTERPRISE_ORGANIZATION`, `TEST_AD_ACCOUNT`, `INVALID_REMAINING_AD_ACCOUNT_BUDGET`, `INVALID_AD_ACCOUNT_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_ACCOUNT_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_ACCOUNT_REALTIME_LIFETIME_SPEND`. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status).',
										items: {
											type: 'string',
											description: 'One delivery status code.',
										},
									},
									brand_name: {
										type: 'string',
										description:
											"The brand name. Shown only in the docs' example for updating the lifetime spend cap; not in the attribute table.",
									},
									business_email_preferences: {
										type: 'object',
										description:
											'Business email preferences of the ad account, as an object (returned empty in live tests). Not listed in the Snapchat docs; returned by the API in live responses.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									created_by_user: {
										type: 'string',
										description:
											'The user who created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listAdSquadAds',
		label: 'List ads in an ad squad',
		description: 'Lists the ads in a Snapchat ad squad, one page per call.',
		context:
			'---\nname: listAdSquadAds\ndescription: Lists the ads in a Snapchat ad squad, one page per call.\n---\n\n# List ads in an ad squad\n\nCalls `GET /adsquads/{ad_squad_id}/ads` and returns one page of the ads in the ad squad.\n\n## Required IDs\n\n- `ad_squad_id`: get it from the listCampaignAdSquads or listAdAccountAdSquads endpoint.\n\n## Paging\n\n- `limit` sets the page size, from 50 to 1000. Snapchat uses 1000 when it is not sent.\n- When more ads exist, the response has `paging.next_link`, the full URL of the next page. Take its `cursor` query value and call this endpoint again with the same `ad_squad_id`, `limit` and `sort`, plus `cursor`.\n- On the last page `paging` is empty. The docs list `cursor` only inside `paging.next_link`, not as a parameter.\n- Paginated results are ordered by creation time unless `sort` is set.\n\n## Options\n\n- `sort`: `updated_at-desc` or `created_at-desc`.\n- The docs do not list `read_deleted_entities` for this call. To see deleted ads, use the listAdAccountAds endpoint.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id`, `paging` and `ads`. Each `ads` item holds `sub_request_status` and the `ad` object.\n\n- `render_type` has no documented value list; the examples show `STATIC` and `DYNAMIC`.\n- `on_swipe_tracking_urls` and `third_party_tracking_urls` are deprecated (sunset on 1 January 2020) and may not be returned. Use `third_party_on_swipe_tracking_urls` and `third_party_paid_impression_tracking_urls`.\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page.\n\n## Transformations\n\nNone. Query values are sent as given; empty ones are dropped by the runtime.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ads#get-all-ads-under-an-ad-squad and https://developers.snap.com/marketing-api/Ads-API/api-patterns#pagination\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_squad_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad squad. Get it from the listCampaignAdSquads or listAdAccountAdSquads endpoint.',
				},
				sort: {
					type: 'string',
					description:
						'Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated ads by creation time.',
					default: '',
					enum: ['', 'updated_at-desc', 'created_at-desc'],
				},
				limit: {
					type: 'number',
					description: 'The number of ads per page, from 50 to 1000. Default 1000.',
					minimum: 50,
					maximum: 1000,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.',
				},
			},
			required: ['ad_squad_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				paging: {
					type: 'object',
					description: 'Paging details. Empty on the last page.',
					properties: {
						next_link: {
							type: 'string',
							description:
								'The full URL of the next page. Its `cursor` query value goes into the `cursor` input of the next call. Missing on the last page.',
						},
					},
					required: [],
				},
				ads: {
					type: 'array',
					description: 'One item per ad.',
					items: {
						type: 'object',
						description: 'The result for one ad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							ad: {
								type: 'object',
								description: 'The ad.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the ad was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the ad was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The ad name. Maximum 375 characters.',
									},
									ad_squad_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad squad that contains the ad.',
									},
									creative_id: {
										type: 'string',
										description:
											'The Snapchat ID of the creative the ad shows.',
									},
									status: {
										type: 'string',
										description: 'The ad status. Values: `ACTIVE`, `PAUSED`.',
									},
									type: {
										type: 'string',
										description:
											'The ad type. Values: `SNAP_AD`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `COLLECTION`, `LEAD_GENERATION`, `REMINDER`.',
									},
									render_type: {
										type: 'string',
										description:
											'How the ad is rendered. The docs give no value list: the examples show `STATIC` and `DYNAMIC`, and the Dynamic Product Ads guide sets `DYNAMIC` for dynamic product ads.',
									},
									review_status: {
										type: 'string',
										description:
											'Read-only. The ad review status. Values: `PENDING`, `APPROVED`, `REJECTED`.',
									},
									review_status_reasons: {
										type: 'array',
										description:
											'Read-only. The reasons why the ad was rejected, present when `review_status` is `REJECTED`.',
										items: {
											type: 'string',
											description: 'A rejection reason, as free text.',
										},
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the ad. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Ad codes: `NOT_APPROVED_AD`, `INVALID_NOT_APPROVED_REVIEW_STATUS`, `INVALID_PENDING_REVIEW_STATUS`, `INVALID_DYNAMIC_CONTENT_MARKUP`, `INVALID_UNSUPPORTED_AD_TYPE`, `INVALID_NO_CREATIVE_EFFECTIVE_ACTIVE`, `INVALID_DYNAMIC_FILTER`, `INVALID_CREATIVE_PACKAGING_STATUS`, `INVALID_SKOV_REQUIRES_SKAN`.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									paying_advertiser_name: {
										type: 'string',
										description:
											'The name of the paying advertiser or political entity. Inherited from the ad account and cannot be changed. No response example shows it.',
									},
									third_party_on_swipe_tracking_urls: {
										type: 'array',
										description:
											'Third-party swipe tags, run when the user swipes to the attachment. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party swipe tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									third_party_paid_impression_tracking_urls: {
										type: 'array',
										description:
											'Third-party impression tags, run on each ad impression. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party impression tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the ad is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									on_swipe_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_on_swipe_tracking_urls`; the docs do not give its type.',
									},
									third_party_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_paid_impression_tracking_urls`; the docs do not give its type.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listCampaignAds',
		label: 'List ads in a campaign',
		description: 'Lists the ads in a Snapchat campaign, one page per call.',
		context:
			'---\nname: listCampaignAds\ndescription: Lists the ads in a Snapchat campaign, one page per call.\n---\n\n# List ads in a campaign\n\nCalls `GET /campaigns/{campaign_id}/ads` and returns one page of the ads under the campaign.\n\n## Required IDs\n\n- `campaign_id`: get it from the listCampaigns endpoint.\n\n## Paging\n\n- `limit` sets the page size, from 50 to 1000. Snapchat uses 1000 when it is not sent.\n- When more ads exist, the response has `paging.next_link`, the full URL of the next page. Take its `cursor` query value and call this endpoint again with the same `campaign_id`, `limit` and `sort`, plus `cursor`.\n- On the last page `paging` is empty. The docs list `cursor` only inside `paging.next_link`, not as a parameter.\n- Paginated results are ordered by creation time unless `sort` is set.\n\n## Options\n\n- `sort`: `updated_at-desc` or `created_at-desc`.\n- The docs do not list `read_deleted_entities` for this call. To see deleted ads, use the listAdAccountAds endpoint.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id`, `paging` and `ads`. Each `ads` item holds `sub_request_status` and the `ad` object.\n\n- `render_type` has no documented value list; the examples show `STATIC` and `DYNAMIC`.\n- `on_swipe_tracking_urls` and `third_party_tracking_urls` are deprecated (sunset on 1 January 2020) and may not be returned. Use `third_party_on_swipe_tracking_urls` and `third_party_paid_impression_tracking_urls`.\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page.\n\n## Transformations\n\nNone. Query values are sent as given; empty ones are dropped by the runtime.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ads#get-all-ads-under-a-campaign and https://developers.snap.com/marketing-api/Ads-API/api-patterns#pagination\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				campaign_id: {
					type: 'string',
					description:
						'The Snapchat ID of the campaign. Get it from the listCampaigns endpoint.',
				},
				sort: {
					type: 'string',
					description:
						'Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated ads by creation time.',
					default: '',
					enum: ['', 'updated_at-desc', 'created_at-desc'],
				},
				limit: {
					type: 'number',
					description: 'The number of ads per page, from 50 to 1000. Default 1000.',
					minimum: 50,
					maximum: 1000,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.',
				},
			},
			required: ['campaign_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				paging: {
					type: 'object',
					description: 'Paging details. Empty on the last page.',
					properties: {
						next_link: {
							type: 'string',
							description:
								'The full URL of the next page. Its `cursor` query value goes into the `cursor` input of the next call. Missing on the last page.',
						},
					},
					required: [],
				},
				ads: {
					type: 'array',
					description: 'One item per ad.',
					items: {
						type: 'object',
						description: 'The result for one ad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							ad: {
								type: 'object',
								description: 'The ad.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the ad was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the ad was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The ad name. Maximum 375 characters.',
									},
									ad_squad_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad squad that contains the ad.',
									},
									creative_id: {
										type: 'string',
										description:
											'The Snapchat ID of the creative the ad shows.',
									},
									status: {
										type: 'string',
										description: 'The ad status. Values: `ACTIVE`, `PAUSED`.',
									},
									type: {
										type: 'string',
										description:
											'The ad type. Values: `SNAP_AD`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `COLLECTION`, `LEAD_GENERATION`, `REMINDER`.',
									},
									render_type: {
										type: 'string',
										description:
											'How the ad is rendered. The docs give no value list: the examples show `STATIC` and `DYNAMIC`, and the Dynamic Product Ads guide sets `DYNAMIC` for dynamic product ads.',
									},
									review_status: {
										type: 'string',
										description:
											'Read-only. The ad review status. Values: `PENDING`, `APPROVED`, `REJECTED`.',
									},
									review_status_reasons: {
										type: 'array',
										description:
											'Read-only. The reasons why the ad was rejected, present when `review_status` is `REJECTED`.',
										items: {
											type: 'string',
											description: 'A rejection reason, as free text.',
										},
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the ad. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Ad codes: `NOT_APPROVED_AD`, `INVALID_NOT_APPROVED_REVIEW_STATUS`, `INVALID_PENDING_REVIEW_STATUS`, `INVALID_DYNAMIC_CONTENT_MARKUP`, `INVALID_UNSUPPORTED_AD_TYPE`, `INVALID_NO_CREATIVE_EFFECTIVE_ACTIVE`, `INVALID_DYNAMIC_FILTER`, `INVALID_CREATIVE_PACKAGING_STATUS`, `INVALID_SKOV_REQUIRES_SKAN`.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									paying_advertiser_name: {
										type: 'string',
										description:
											'The name of the paying advertiser or political entity. Inherited from the ad account and cannot be changed. No response example shows it.',
									},
									third_party_on_swipe_tracking_urls: {
										type: 'array',
										description:
											'Third-party swipe tags, run when the user swipes to the attachment. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party swipe tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									third_party_paid_impression_tracking_urls: {
										type: 'array',
										description:
											'Third-party impression tags, run on each ad impression. Only approved domains are allowed; see [Approved Third Party Tracking URL domains](https://developers.snap.com/marketing-api/Ads-API/ads#approved-third-party-tracking-url-domains).',
										items: {
											type: 'object',
											description: 'A third-party impression tag.',
											properties: {
												trackingUrlMetadata: {
													description:
														'Metadata of the tracking URL. It is `null` in every example; the docs do not describe it.',
												},
												expandedTrackingUrl: {
													type: 'string',
													description:
														'The tracking URL with its macros expanded. Shown only in the response examples.',
												},
												tracking_url: {
													type: 'string',
													description:
														'The tracking URL as it was sent. It can contain macros such as `~.~TIMESTAMP~.~`.',
												},
											},
											required: [],
										},
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the ad is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									on_swipe_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_on_swipe_tracking_urls`; the docs do not give its type.',
									},
									third_party_tracking_urls: {
										description:
											'Deprecated. Sunset on 1 January 2020; may not be returned. Replaced by `third_party_paid_impression_tracking_urls`; the docs do not give its type.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listCampaignAdSquads',
		label: 'List ad squads in a campaign',
		description: 'Lists the ad squads in a Snapchat campaign, one page per call.',
		context:
			"---\nname: listCampaignAdSquads\ndescription: Lists the ad squads in a Snapchat campaign, one page per call.\n---\n\n# List ad squads in a campaign\n\nCalls `GET /campaigns/{campaign_id}/adsquads` and returns one page of the ad squads in the campaign. Use it to find an ad squad ID or to read the settings of the ad squads in one campaign. To list every ad squad of an ad account, use the listAdAccountAdSquads endpoint.\n\n## Required IDs\n\n- `campaign_id`: get it from the listCampaigns endpoint. That endpoint needs an ad account ID from the listAdAccounts endpoint.\n\n## Paging\n\n- `limit` sets the page size, from 50 to 1000. Snapchat uses 1000 when it is not sent.\n- When more ad squads exist, the response has `paging.next_link`, the full URL of the next page. Take its `cursor` query value and call this endpoint again with the same inputs, plus `cursor`.\n- On the last page `paging` is empty. The docs list `cursor` only inside `paging.next_link`, not as a parameter.\n- Paginated results are ordered by creation time unless `sort` is set.\n\n## Options\n\n- `sort`: `updated_at-desc` or `created_at-desc`.\n- `return_placement_v2`: `true` returns the `placement_v2` attribute. Only `true` is documented.\n- `targeting_v2`: `ENABLED` returns `targeting` in the compact style (several IDs grouped in one list per operation). The Targeting page lists this call for `targeting_v2`; the Ad Squads page does not list it in the parameters of this call.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id`, `paging` and `adsquads`. Each `adsquads` item holds `sub_request_status` and the `adsquad` object.\n\n- Deprecated fields that Snapchat still returns: `auto_bid`, `target_bid`, `placement`, `targeting.enable_targeting_expansion`; `roas_value_micro` and the `MIN_ROAS` bid strategy may appear on old ad squads; `included_content_types` and `excluded_content_types` are replaced by `placement_v2`.\n- An ad squad with more than 500 targeting criteria returns `separated_types` (for example `GEO`) and not the moved criteria. Those live in the separate targeting spec resource, which this app's endpoints do not cover; the arbitraryCall endpoint can read it.\n- Reach and Frequency fields (`reach_and_frequency_status`, `reach_goal`, `impression_goal`, `reach_and_frequency_rate_micro`) appear only on Reach and Frequency ad squads (beta, allowlisted ad accounts).\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page.\n\n## Transformations\n\nNone. Query values are sent as given; empty ones are dropped by the runtime.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ad-squads#fetch-all-ad-squads-under-a-campaign, https://developers.snap.com/marketing-api/Ads-API/targeting#new-parameter---targeting_v2 and https://developers.snap.com/marketing-api/Ads-API/api-patterns#pagination\n",
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				campaign_id: {
					type: 'string',
					description:
						'The Snapchat ID of the campaign. Get it from the listCampaigns endpoint.',
				},
				sort: {
					type: 'string',
					description:
						'Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated ad squads by creation time.',
					default: '',
					enum: ['', 'updated_at-desc', 'created_at-desc'],
				},
				return_placement_v2: {
					type: 'boolean',
					description:
						'Set to `true` to return the `placement_v2` attribute. Only `true` is documented.',
				},
				targeting_v2: {
					type: 'string',
					description:
						'Set to `ENABLED` to return `targeting` in the compact style. Documented for this call on the Targeting page only.',
					default: '',
					enum: ['', 'ENABLED'],
				},
				limit: {
					type: 'number',
					description: 'The number of ad squads per page, from 50 to 1000. Default 1000.',
					minimum: 50,
					maximum: 1000,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.',
				},
			},
			required: ['campaign_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.',
				},
				request_id: { type: 'string', description: 'Snapchat ID of the request.' },
				paging: {
					type: 'object',
					description: 'Paging data. Empty on the last page.',
					properties: {
						next_link: {
							type: 'string',
							description:
								'Full URL of the next page. Take its `cursor` query value and send it as the `cursor` input. Missing on the last page.',
						},
					},
					required: [],
				},
				adsquads: {
					type: 'array',
					description: 'Ad squad results, one item per ad squad.',
					items: {
						type: 'object',
						description: 'Result for one ad squad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'Status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'Why this item failed, as `Error code: <code>, message: <message>`. Present only when `sub_request_status` is `ERROR`.',
							},
							adsquad: {
								type: 'object',
								description: 'The ad squad.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad squad.',
									},
									updated_at: {
										type: 'string',
										description: 'When the ad squad was last updated.',
									},
									created_at: {
										type: 'string',
										description: 'When the ad squad was created.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad squad. The docs show it only in a response example.',
									},
									created_by_user: {
										type: 'string',
										description:
											'ID of the user who created the ad squad. The docs show it only in a response example.',
									},
									name: { type: 'string', description: 'Ad squad name.' },
									status: {
										type: 'string',
										description:
											'Configured ad squad status. Values: `ACTIVE`, `PAUSED`.',
									},
									effective_status: {
										type: 'string',
										description:
											'Effective status, taking the parent entities into account. Values seen in the docs: `ACTIVE`, `PAUSED`.',
									},
									campaign_id: {
										type: 'string',
										description: 'The Snapchat ID of the parent campaign.',
									},
									type: {
										type: 'string',
										description:
											'Ad squad type. Values: `SNAP_ADS`, `LENS`, `FILTER`.',
									},
									targeting: {
										type: 'object',
										description:
											'Targeting spec of the ad squad. Requests with `targeting_v2=ENABLED` return it in the compact style. When the ad squad has more than 500 targeting criteria, the moved criteria are missing and `separated_types` lists their types. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec).',
										properties: {
											geos: {
												type: 'array',
												description:
													'Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.',
												items: {
													type: 'object',
													description:
														'One geo target. The fields inside one entry are combined with AND.',
													properties: {
														country_code: {
															type: 'string',
															description:
																'ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).',
														},
														region_id: {
															type: 'array',
															description:
																'Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat region or state ID.',
															},
														},
														metro_id: {
															type: 'array',
															description:
																'Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat metro (DMA) ID.',
															},
														},
														postal_code: {
															type: 'array',
															description:
																'Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.',
															items: {
																type: 'string',
																description:
																	'A postal or zip code.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude this geo target. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											demographics: {
												type: 'array',
												description:
													'Demographic targets (include only). Required when you target more than one country.',
												items: {
													type: 'object',
													description:
														'One demographic target. The fields inside one entry are combined with AND.',
													properties: {
														gender: {
															type: 'string',
															description:
																'Gender to target. Leave it out to target all genders. Values: `MALE`, `FEMALE`, `OTHER`.',
														},
														age_groups: {
															type: 'array',
															description:
																'Predefined age groups to target. Use either age groups or `min_age`/`max_age`. Values: `13-17`, `18-20`, `21-24`, `25-34`, `35+`.',
															items: {
																type: 'string',
																description:
																	'One value from the list above.',
															},
														},
														min_age: {
															type: 'string',
															description:
																'Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads. Returned as a string, for example "18".',
														},
														max_age: {
															type: 'string',
															description:
																'Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string. Returned as a string, for example "18".',
														},
														languages: {
															type: 'array',
															description:
																'Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.',
															items: {
																type: 'string',
																description:
																	'A language ID such as `en` or `es`.',
															},
														},
														advanced_demographics: {
															type: 'array',
															description:
																'Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An advanced demographics ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Demographic targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											devices: {
												type: 'array',
												description:
													'Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.',
												items: {
													type: 'object',
													description:
														'One device target. The fields inside one entry are combined with AND.',
													properties: {
														os_type: {
															type: 'string',
															description:
																'Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`. Values: `iOS`, `ANDROID`, `WEB`.',
														},
														os_version_min: {
															type: 'string',
															description:
																'Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														os_version_max: {
															type: 'string',
															description:
																'Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														connection_type: {
															type: 'string',
															description:
																'Network connection type to target. Values: `WIFI`, `CELL`.',
														},
														carrier_id: {
															type: 'array',
															description:
																'Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.',
															items: {
																type: 'string',
																description: 'A mobile carrier ID.',
															},
														},
														marketing_name: {
															type: 'array',
															description:
																'Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.',
															items: {
																type: 'string',
																description: 'A device make ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Device targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											interests: {
												type: 'array',
												description:
													'Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.',
												items: {
													type: 'object',
													description: 'One interest target.',
													properties: {
														category_id: {
															type: 'array',
															description:
																'Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An interest category ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											locations: {
												type: 'array',
												description:
													'Location targets (include only): location categories or point-radius circles.',
												items: {
													type: 'object',
													description: 'One location target.',
													properties: {
														circles: {
															type: 'array',
															description:
																'Point-radius circles to target. Up to 500 circles.',
															items: {
																type: 'object',
																description:
																	'One circle around a point.',
																properties: {
																	latitude: {
																		type: 'number',
																		description:
																			'Latitude in decimal degrees. Required in each circle.',
																	},
																	longitude: {
																		type: 'number',
																		description:
																			'Longitude in decimal degrees. Required in each circle.',
																	},
																	radius: {
																		type: 'number',
																		description:
																			'Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.',
																	},
																	unit: {
																		type: 'string',
																		description:
																			'Unit of `radius`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
																	},
																},
																required: [],
															},
														},
														location_type: {
															type: 'array',
															description:
																'Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.',
															items: {
																type: 'string',
																description:
																	'A location category ID.',
															},
														},
														proximity: {
															type: 'number',
															description:
																'Distance around the selected location categories. Required when you use `location_type`.',
														},
														proximity_unit: {
															type: 'string',
															description:
																'Unit of `proximity`. Required when you use `location_type`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
														},
														operation: {
															type: 'string',
															description:
																'Location targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											segments: {
												type: 'array',
												description:
													'Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.',
												items: {
													type: 'object',
													description: 'One audience segment target.',
													properties: {
														segment_id: {
															type: 'array',
															description:
																'Audience segment IDs of the ad account.',
															items: {
																type: 'string',
																description:
																	'An audience segment ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these segments. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											app_install_states: {
												type: 'array',
												description:
													'Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.',
												items: {
													type: 'object',
													description: 'One app install state target.',
													properties: {
														state: {
															type: 'string',
															description:
																'Install state to target. Values: `INSTALLED`, `NOT_INSTALLED`, `ALL`.',
														},
														snap_app_ids: {
															type: 'array',
															description:
																'Snap App IDs the install state applies to.',
															items: {
																type: 'string',
																description: 'A Snap App ID.',
															},
														},
													},
													required: [],
												},
											},
											regulated_content: {
												type: 'boolean',
												description:
													'Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.',
											},
											auto_expansion_options: {
												type: 'object',
												description:
													'Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.',
												properties: {
													interest_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether interest expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													custom_audience_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether custom audience expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													demographic_expansion_option: {
														type: 'object',
														description:
															'Demographic expansion settings for Smart targeting.',
														properties: {
															suggested_min_age: {
																type: 'string',
																description:
																	'Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string. Returned as a string, for example "18".',
															},
														},
														required: [],
													},
													auto_expansion_type: {
														type: 'string',
														description:
															'`SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`. Values: `SMART_TARGETING`.',
													},
												},
												required: [],
											},
											enable_targeting_expansion: {
												type: 'boolean',
												description:
													'Deprecated. Replaced by `auto_expansion_options`. Still returned by the API.',
											},
											product_audiences: {
												type: 'array',
												description:
													'Product audiences for Dynamic Product Ads. Responses usually return an empty list. The docs show this key only in examples, with no attribute table.',
												items: {
													type: 'object',
													description:
														'One product audience, as shown in the docs examples.',
													properties: {
														product_set: {
															type: 'string',
															description: 'ID of the product set.',
														},
														event_type: {
															type: 'string',
															description:
																'Event type. Values seen in the docs examples: `PAGE_VIEW`, `ADD_CART`, `PURCHASE`, `VIEW_CONTENT`.',
														},
														retention_seconds: {
															type: 'number',
															description:
																'Look-back window in seconds.',
														},
														operation: {
															type: 'string',
															description:
																'Whether the audience is included or excluded. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											separated_types: {
												type: 'array',
												description:
													'Targeting types moved to the separate targeting spec resource because the ad squad has more than 500 targeting criteria, for example `GEO`. When this is set, the moved criteria are not returned here.',
												items: {
													type: 'string',
													description:
														'A targeting type, for example `GEO`.',
												},
											},
										},
										required: [],
									},
									targeting_reach_status: {
										type: 'string',
										description:
											'Whether the targeting reaches enough users. Value seen in the docs: `VALID`.',
									},
									placement: {
										type: 'string',
										description:
											'Deprecated. Legacy placement, replaced by `placement_v2`. Values: `SNAP_ADS`, `USER_STORIES`, `CONTENT`, `DISCOVER_FEED`, `CAMERA`.',
									},
									placement_v2: {
										type: 'object',
										description:
											'Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2).',
										properties: {
											config: {
												type: 'string',
												description:
													'Placement configuration. Required when you send `placement_v2`. Values: `AUTOMATIC`, `CUSTOM`.',
											},
											platforms: {
												type: 'array',
												description:
													'Platforms to place the ads on. Required with `CUSTOM`. Values: `SNAPCHAT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											snapchat_positions: {
												type: 'array',
												description:
													'Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads. Values: `INTERSTITIAL_USER`, `INTERSTITIAL_CONTENT`, `INTERSTITIAL_SPOTLIGHT`, `INSTREAM`, `PUBLIC_STORIES_INSTREAM`, `CHAT_FEED`, `FEED`, `CAMERA`, `POST_CAPTURE_CAROUSEL`, `INSTREAM_SPOTLIGHT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											inclusion: {
												type: 'object',
												description:
													'Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to include. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
													premium_content_bundle_ids: {
														type: 'array',
														description:
															'Premium content bundle IDs for commercials. The docs show this key only in a placement example.',
														items: {
															type: 'string',
															description:
																'A premium content bundle ID.',
														},
													},
												},
												required: [],
											},
											exclusion: {
												type: 'object',
												description:
													'Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to exclude. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									billing_event: {
										type: 'string',
										description: 'Billing event. Values: `IMPRESSION`.',
									},
									bid_micro: {
										type: 'number',
										description:
											'Max bid or target cost in micro-currency (1.00 = 1000000).',
									},
									auto_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									target_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									bid_strategy: {
										type: 'string',
										description:
											'Bidding strategy. `MIN_ROAS` is deprecated (10 February 2025) and may appear on old ad squads. Values: `AUTO_BID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`, `MIN_ROAS`.',
									},
									roas_value_micro: {
										type: 'number',
										description:
											'Deprecated (10 February 2025, with `MIN_ROAS`). Minimum ROAS in micro-currency.',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'Daily budget in micro-currency (1.00 = 1000000).',
									},
									lifetime_budget_micro: {
										type: 'number',
										description:
											'Lifetime budget in micro-currency (1.00 = 1000000).',
									},
									start_time: {
										type: 'string',
										description: 'When the ad squad starts delivering.',
									},
									end_time: {
										type: 'string',
										description: 'When the ad squad stops delivering.',
									},
									optimization_goal: {
										type: 'string',
										description:
											'Optimization goal. Values: `IMPRESSIONS`, `SWIPES`, `APP_INSTALLS`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `USES`, `STORY_OPENS`, `PIXEL_PAGE_VIEW`, `PIXEL_ADD_TO_CART`, `LANDING_PAGE_VIEW`, `LEAD_FORM_SUBMISSIONS`, `PIXEL_PURCHASE`, `PIXEL_SIGNUP`, `APP_ADD_TO_CART`, `APP_PURCHASE`, `APP_SIGNUP`, `APP_REENGAGE_OPEN`, `APP_REENGAGE_PURCHASE`, `PIXEL_PURCHASE_VO`, `APP_PURCHASE_VO`, `APP_REENGAGE_ADD_TO_CART`, `APP_LEVEL_COMPLETE`, `APP_ACHIEVEMENT_UNLOCKED`, `APP_AD_VIEW`.',
									},
									conversion_window: {
										type: 'string',
										description:
											'Delivery optimization window. Values: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
									},
									pixel_id: {
										type: 'string',
										description: 'The Snapchat ID of the linked Snap Pixel.',
									},
									event_sources: {
										type: 'object',
										description:
											'Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).',
										properties: {
											MOBILE_APP: {
												type: 'array',
												description: 'A list with a single Snap App ID.',
												items: {
													type: 'string',
													description: 'A Snap App ID.',
												},
											},
										},
										required: [],
									},
									delivery_constraint: {
										type: 'string',
										description:
											'Type of delivery. Values: `DAILY_BUDGET`, `LIFETIME_BUDGET`, `REACH_AND_FREQUENCY`.',
									},
									pacing_type: {
										type: 'string',
										description: 'Pacing. Values: `STANDARD`, `ACCELERATED`.',
									},
									creation_state: {
										type: 'string',
										description:
											'Creation state. Value seen in the docs: `PUBLISHED`.',
									},
									delivery_status: {
										type: 'array',
										description:
											'Reasons that affect delivery. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `INVALID_TARGETING_REACH_STATUS`, `INVALID_PENDING_TARGETING_REACH_STATUS`, `INVALID_AD_SQUAD_HAS_NO_ACTIVE_ADS`, `INVALID_AD_SQUAD_WIREOBJECT`, `INVALID_INTERNAL_PLACEMENT`, `INVALID_AD_SQUAD_HAS_UNSUPPORTED_AD_TYPE`, `INVALID_UNSUPPORTED_AD_SQUAD_TYPE`, `INVALID_AD_SQUAD_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_SQUAD_REALTIME_LIFETIME_SPEND`, `INVALID_AD_SQUAD_DAILY_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_DAILY_SPEND`, `INVALID_AD_SQUAD_RESERVED_STATUS_NOT_ACTIVE`, `NOT_DELIVERING_AD_CONTAINS_INVALID_AUDIENCE`, `LEARNING PHASE`.',
										items: {
											type: 'string',
											description: 'One delivery status value.',
										},
									},
									skadnetwork_properties: {
										type: 'object',
										description: 'SKAdNetwork enrollment of the ad squad.',
										properties: {
											status: {
												type: 'string',
												description:
													'SKAdNetwork enrollment status. Values: `ENROLLED`, `NEVER_ENROLLED`, `WITHDRAWN`.',
											},
											enable_skoverlay: {
												type: 'boolean',
												description:
													'Whether the Apple SKOverlay is enabled.',
											},
											ecid_enrollment_status: {
												type: 'string',
												description:
													'Whether an Apple Campaign ID is attached. Values: `ATTACHED`, `DETACHED`.',
											},
										},
										required: [],
									},
									brand_safety_config: {
										type: 'object',
										description:
											'Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.',
										properties: {
											inventory_option: {
												type: 'string',
												description:
													'`LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`. Values: `FULL_INVENTORY`, `LIMITED_INVENTORY`.',
											},
										},
										required: [],
									},
									child_ad_type: {
										type: 'string',
										description:
											'Ad type used in the ad squad. Values: `SNAP_AD`, `LONGFORM_VIDEO`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `LENS_LONGFORM_VIDEO`, `COLLECTION`.',
									},
									forced_view_setting: {
										type: 'string',
										description:
											'Whether the ad squad contains creatives that can serve as a Commercial. Values: `FULL_DURATION`, `SIX_SECONDS`, `NONE`.',
									},
									story_ad_creative_type: {
										type: 'string',
										description:
											'Creative type used in Dynamic Story Ads. Values: `APP_INSTALL`, `WEB_VIEW`, `DEEP_LINK`.',
									},
									measurement_provider_names: {
										type: 'array',
										description:
											'Third-party measurement providers. Values: `DOUBLEVERIFY`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									cap_and_exclusion_config: {
										type: 'object',
										description:
											'Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).',
										properties: {
											frequency_cap_config: {
												type: 'array',
												description: 'Frequency cap rules.',
												items: {
													type: 'object',
													description: 'One frequency cap rule.',
													properties: {
														frequency_cap_count: {
															type: 'number',
															description:
																'Number of times an ad is shown to a user in the interval.',
														},
														frequency_cap_type: {
															type: 'string',
															description:
																'What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`. Values: `IMPRESSIONS`.',
														},
														time_interval: {
															type: 'number',
															description:
																'Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.',
														},
														frequency_cap_interval: {
															type: 'string',
															description:
																'Unit of `time_interval`. Values: `HOURS`, `DAYS`.',
														},
													},
													required: [],
												},
											},
											is_industry_exclusive: {
												type: 'boolean',
												description:
													'Industry exclusivity flag. The docs show it only in a Reach and Frequency response example.',
											},
											is_industry_competitively_separated: {
												type: 'boolean',
												description:
													'Competitive separation flag. The docs show it only in a Reach and Frequency response example.',
											},
										},
										required: [],
									},
									ad_scheduling_config: {
										type: 'object',
										description:
											"Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.",
										properties: {
											monday: {
												type: 'object',
												description: 'Hours to run ads on Monday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											tuesday: {
												type: 'object',
												description: 'Hours to run ads on Tuesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											wednesday: {
												type: 'object',
												description: 'Hours to run ads on Wednesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											thursday: {
												type: 'object',
												description: 'Hours to run ads on Thursday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											friday: {
												type: 'object',
												description: 'Hours to run ads on Friday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											saturday: {
												type: 'object',
												description: 'Hours to run ads on Saturday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											sunday: {
												type: 'object',
												description: 'Hours to run ads on Sunday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									campaign_budget_optimization_properties: {
										type: 'object',
										description:
											'Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).',
										properties: {
											daily_min_spend_micro: {
												type: 'number',
												description:
													'Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).',
											},
											daily_max_spend_micro: {
												type: 'number',
												description:
													'Maximum daily spend. In micro-currency (1.00 = 1000000).',
											},
											lifetime_min_spend_micro: {
												type: 'number',
												description:
													'Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).',
											},
											lifetime_max_spend_micro: {
												type: 'number',
												description:
													'Maximum lifetime spend. In micro-currency (1.00 = 1000000).',
											},
										},
										required: [],
									},
									included_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.inclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									excluded_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.exclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									reach_and_frequency_status: {
										type: 'string',
										description:
											'Reach and Frequency booking status (beta, allowlisted ad accounts only). Values: `PENDING`, `ACTIVE`, `FAILED`.',
									},
									reach_goal: {
										type: 'number',
										description:
											'Reach goal of a Reach and Frequency booking (beta).',
									},
									impression_goal: {
										type: 'number',
										description:
											'Impression goal of a Reach and Frequency booking (beta).',
									},
									reach_and_frequency_rate_micro: {
										type: 'number',
										description:
											'Reach and Frequency rate in micro-currency (beta). The docs show it only in a response example.',
									},
									delivery_properties_version: {
										type: 'number',
										description:
											'Version number of the delivery properties. The docs show it only in a response example, with no description.',
									},
									deleted: {
										type: 'boolean',
										description:
											'Whether the ad squad is deleted. Returned only when you request `read_deleted_entities`.',
									},
									separated_types: {
										type: 'array',
										description:
											'Targeting types moved to the separate targeting spec resource (more than 500 criteria). The attribute table lists it on the ad squad; the response examples show it inside `targeting`.',
										items: {
											type: 'string',
											description: 'A targeting type, for example `GEO`.',
										},
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listCampaigns',
		label: 'List campaigns',
		description: 'Lists the campaigns in a Snapchat ad account, one page per call.',
		context:
			'---\nname: listCampaigns\ndescription: Lists the campaigns in a Snapchat ad account, one page per call.\n---\n\n# List campaigns\n\nCalls `GET /adaccounts/{ad_account_id}/campaigns` and returns one page of the campaigns in the ad account.\n\n## Required IDs\n\n- `ad_account_id`: get it from the listAdAccounts endpoint. That endpoint needs an organization ID from the listOrganizations endpoint.\n\n## Paging\n\n- `limit` sets the page size, from 50 to 1000. Snapchat uses 1000 when it is not sent.\n- When more campaigns exist, the response has `paging.next_link`, the full URL of the next page. Take its `cursor` query value and call this endpoint again with the same `ad_account_id`, `limit` and `sort`, plus `cursor`.\n- On the last page `paging` is empty. The docs list `cursor` only inside `paging.next_link`, not as a parameter.\n- Paginated results are ordered by creation time unless `sort` is set.\n\n## Options\n\n- `sort`: `updated_at-desc` or `created_at-desc`. Cannot be combined with `read_deleted_entities`. The Campaigns page documents `sort` for this call, but the API patterns page does not list campaigns among the sortable entities.\n- `read_deleted_entities`: `true` returns the `deleted` attribute on deleted campaigns. Only `true` is documented.\n\n## Response\n\nThe raw Snapchat body: `request_status`, `request_id`, `paging` and `campaigns`. Each `campaigns` item holds `sub_request_status` and the `campaign` object.\n\n- `objective` is deprecated (replaced by `objective_v2_properties`) but Snapchat still returns it.\n- `delivery_status` codes are listed on the [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status) page; responses can contain codes that are not listed there.\n\n## Transformations\n\nNone. Query values are sent as given; empty ones are dropped by the runtime.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/campaigns#fetch-all-campaigns-under-an-ad-account and https://developers.snap.com/marketing-api/Ads-API/api-patterns#pagination\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_account_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad account. Get it from the listAdAccounts endpoint.',
				},
				read_deleted_entities: {
					type: 'boolean',
					description:
						'Set to `true` to return the `deleted` attribute on deleted campaigns. Only `true` is documented. Cannot be combined with `sort`.',
				},
				sort: {
					type: 'string',
					description:
						'Sort order, newest first: by last update (`updated_at-desc`) or by creation (`created_at-desc`). Without it, Snapchat orders paginated campaigns by creation time. Cannot be combined with `read_deleted_entities`.',
					default: '',
					enum: ['', 'updated_at-desc', 'created_at-desc'],
				},
				limit: {
					type: 'number',
					description: 'The number of campaigns per page, from 50 to 1000. Default 1000.',
					minimum: 50,
					maximum: 1000,
				},
				cursor: {
					type: 'string',
					description:
						'Cursor for the next page. Take the `cursor` query value from `paging.next_link` of the previous response.',
				},
			},
			required: ['ad_account_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				paging: {
					type: 'object',
					description: 'Paging details. Empty on the last page.',
					properties: {
						next_link: {
							type: 'string',
							description:
								'The full URL of the next page. Its `cursor` query value goes into the `cursor` input of the next call. Missing on the last page.',
						},
					},
					required: [],
				},
				campaigns: {
					type: 'array',
					description: 'One item per campaign.',
					items: {
						type: 'object',
						description: 'The result for one campaign.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							campaign: {
								type: 'object',
								description: 'The campaign.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the campaign. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the campaign was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the campaign was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The campaign name. Maximum 375 characters.',
									},
									ad_account_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad account that owns the campaign.',
									},
									status: {
										type: 'string',
										description:
											'The campaign status. Values: `ACTIVE`, `PAUSED`.',
									},
									start_time: {
										type: 'string',
										description: 'When the campaign starts (ISO 8601).',
									},
									end_time: {
										type: 'string',
										description: 'When the campaign ends (ISO 8601).',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).',
									},
									lifetime_spend_cap_micro: {
										type: 'number',
										description:
											'The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000.',
									},
									measurement_spec: {
										type: 'object',
										description:
											'The apps tracked for app install and post-install attribution on the ads of this campaign.',
										properties: {
											ios_app_id: {
												type: 'string',
												description:
													'The App Store ID of the iOS app, for example `1234`.',
											},
											android_app_url: {
												type: 'string',
												description:
													'The package name of the Android app, for example `com.snapchat.android`.',
											},
										},
										required: [],
									},
									objective: {
										type: 'string',
										description:
											'Deprecated. Replaced by `objective_v2_properties`; Snapchat still returns it and fills it in automatically. Documented values: `BRAND_AWARENESS` (default), `APP_CONVERSION`, `APP_INSTALL`, `CATALOG_SALES`, `ENGAGEMENT`, `LEAD_GENERATION`, `VIDEO_VIEW`, `WEB_CONVERSION`, `PROMOTE_STORIES`, `PROMOTE_PLACES`. Responses can also hold values outside this list, for example `APP_PROMOTION` or `SALES`.',
									},
									objective_v2_properties: {
										type: 'object',
										description:
											'The campaign objective. It replaces `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals offered to the ad squads.',
										properties: {
											objective_v2_type: {
												type: 'string',
												description:
													'The objective type. Values: `AWARENESS_AND_ENGAGEMENT`, `SALES`, `TRAFFIC`, `APP_PROMOTION`, `LEADS`.',
											},
											promotion_type: {
												type: 'string',
												description:
													'The promotion type. Values: `PROMOTE_PLACES`, `PROMOTE_SHOWS`, `APP_INSTALL`, `APP_REENGAGEMENT`.',
											},
											is_auto_generated: {
												type: 'boolean',
												description:
													'Whether Snapchat filled in `objective_v2_properties` automatically from the old `objective` value. Shown only in the response examples; the docs do not describe it.',
											},
										},
										required: [],
									},
									buy_model: {
										type: 'string',
										description:
											'The buy model. Values: `AUCTION` (default), `RESERVED` (Reach & Frequency campaigns).',
									},
									reserved_type: {
										type: 'string',
										description:
											'The reserved buy type, used only for Reach & Frequency campaigns. Value: `REACH_AND_FREQUENCY`.',
									},
									regulations: {
										type: 'object',
										description: 'The regulation settings of the campaign.',
										properties: {
											restricted_delivery_signals: {
												type: 'boolean',
												description:
													'Whether the campaign runs housing, credit or employment (HCE) ads.',
											},
											candidate_ballot_information: {
												type: 'string',
												description:
													'Candidate or ballot information for political ads.',
											},
										},
										required: [],
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the campaign. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Campaign codes: `INVALID_CAMPAIGN_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_CAMPAIGN_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_REALTIME_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_DAILY_SPEND`, `NO_VALID_AD_SQUAD`, `INVALID_RF_FOR_RESERVED_BUY`, `INVALID_UNKNOWN_FORECAST_ERROR`, `INVALID_CAMPAIGN_HAS_NO_ACTIVE_AD_SQUAD`, `INVALID_TEST_ACCOUNT`. The response examples also show `DELIVERING` and `INVALID_UNKNOWN`, so the list is not closed.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									mobile_app_properties: {
										type: 'object',
										description:
											'The app install configuration that applies to every ad squad in the campaign, including SKAdNetwork enrollment.',
										properties: {
											app_optimization_type: {
												type: 'string',
												description:
													'The attribution and optimization logic. Values: `SKAN`, `UNIFIED`, `UNIFIED_WITH_SKAN_MEASURE`.',
											},
											skad_network_status: {
												type: 'string',
												description:
													'The SKAdNetwork enrollment. Values: `ENROLLED`, `NOT_ENROLLED`.',
											},
											mobile_app_id: {
												type: 'string',
												description: 'The Snap App ID of the mobile app.',
											},
										},
										required: [],
									},
									shared_properties: {
										type: 'object',
										description:
											'The Smart Budgets rules that every ad squad in the campaign must mirror.',
										properties: {
											shared_conversion_location: {
												type: 'string',
												description:
													'The conversion location. Values: `APP`, `WEB`, `CALL`, `TEXT`, `LEAD_FORM`.',
											},
											shared_conversion_window: {
												type: 'string',
												description:
													'The conversion window every ad squad must use. Values in the docs: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
											},
											shared_optimization_goal: {
												type: 'string',
												description:
													'The optimization goal every ad squad must use. Values in the docs: `IMPRESSIONS`, `PIXEL_PURCHASE`.',
											},
											shared_ad_squad_bid_strategy: {
												type: 'string',
												description:
													'The bid strategy every ad squad must use. The shared properties table lists `AUTOBID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`; the response examples return `AUTO_BID`.',
											},
											target_cost_in_micro: {
												type: 'number',
												description:
													'The target cost bid shared by all ad squads, in micro-currency.',
											},
											shared_pixel_id: {
												type: 'string',
												description:
													'The Snapchat ID of the Pixel every ad squad must use.',
											},
										},
										required: [],
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the campaign is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									product_properties: {
										type: 'object',
										description:
											'The Dynamic Product Ads settings of the campaign. See [Dynamic Product Ads](https://developers.snap.com/marketing-api/Ads-API/dynamic-product-ads#create-the-campaign).',
										properties: {
											catalog_id: {
												type: 'string',
												description:
													'The Snapchat ID of the product catalog attached to the campaign.',
											},
										},
										required: [],
									},
									pacing_level: {
										type: 'string',
										description:
											'Where pacing is set. Values: `AD_SQUAD`, `CAMPAIGN` (Smart Budgets).',
									},
									auto_bid_max_bid_micro: {
										type: 'number',
										description:
											'Read-only. Set automatically with Smart Budgets: the highest bid of the ad squads in the campaign, in micro-currency.',
									},
									creation_state: {
										type: 'string',
										description:
											'The creation state of the campaign, for example `PUBLISHED`. Shown only in the examples; the docs give no description or value list.',
									},
									pacing_properties_version: {
										type: 'number',
										description:
											'The version number of the pacing properties, for example `0`. Shown only in the examples; the docs give no description.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									created_by_user: {
										type: 'string',
										description:
											'The user who created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listOrganizationMembers',
		label: 'List organization members',
		description: 'Returns all members of an organization.',
		context:
			"---\nname: listOrganizationMembers\ndescription: Returns all members of an organization.\n---\n\nReturns every member of an organization (`GET /v1/organizations/{organization_id}/members`), including users who were invited but have not accepted yet.\n\n- `organization_id` (required): get it from the listOrganizations endpoint.\n- `member_status` is `INVITED` until the user accepts the email invitation, then `MEMBER`.\n- The response is not paginated: the docs list no paging parameters for this route.\n- The response is the raw Snapchat body: `request_status`, `request_id` and `members`, a list of `{ sub_request_status, member }` items.\n- A member's roles are not part of the member object. To read them, use the arbitraryCall endpoint with `GET v1/members/{member_id}/roles`.\n\nNo IML transformation is applied.\n\nDocs: [Get all members of an organization](https://developers.snap.com/marketing-api/Ads-API/members#get-all-members-of-an-organization).\n",
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				organization_id: {
					type: 'string',
					description:
						'The Snapchat ID of the organization. Get it from the listOrganizations endpoint.',
				},
			},
			required: ['organization_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				members: {
					type: 'array',
					description:
						'All members of the organization, including invited users who have not accepted yet. Not paginated.',
					items: {
						type: 'object',
						description: 'The result for one member.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error code and message for this item. Present only when the item failed.',
							},
							member: {
								type: 'object',
								description: 'The member.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the member.',
									},
									created_at: {
										type: 'string',
										description: 'When the member was created (ISO 8601, UTC).',
									},
									updated_at: {
										type: 'string',
										description:
											'When the member was last updated (ISO 8601, UTC).',
									},
									email: {
										type: 'string',
										description: 'The email address of the user.',
									},
									organization_id: {
										type: 'string',
										description: 'The Snapchat ID of the organization.',
									},
									display_name: {
										type: 'string',
										description: 'The name of the user.',
									},
									member_status: {
										type: 'string',
										description:
											'The member status. Values: `INVITED` (the user has not accepted the email invitation yet), `MEMBER` (the user accepted it).',
									},
									snapchat_username: {
										type: 'string',
										description:
											'Snapchat username of the member. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'listOrganizations',
		label: 'List organizations',
		description:
			'Returns the organizations the connected user belongs to, optionally with their ad accounts.',
		context:
			"---\nname: listOrganizations\ndescription: Returns the organizations the connected user belongs to, optionally with their ad accounts.\n---\n\nReturns every organization the connected Snapchat user is a member of (`GET /v1/me/organizations`). Use it first: most other endpoints of this app need an `organization_id` or an `ad_account_id`, and this call is where you find them.\n\n- `with_ad_accounts`: set it to `true` to also get, for each organization, the ad accounts the user can access (`ad_accounts`) and the user's roles in each of them. The docs do not state the default; their example without the parameter returns no `ad_accounts`. With `true`, the docs' example also shows extra organization fields (`contact_name`, `contact_email`, `contact_phone`, `tax_type`, `accepted_term_version`, `is_agency`, `configuration_settings`, `state`, `roles`, `my_display_name`, `my_invited_email`, `my_member_id`). Whether the call without the parameter returns them is not documented.\n- The response is not paginated: the docs list no paging parameters for this route.\n- The response is the raw Snapchat body: `request_status`, `request_id` and `organizations`, a list of `{ sub_request_status, organization }` items.\n- The docs' attribute table lists only `name`; the other organization fields come from the docs' response examples.\n\nNo IML transformation is applied: `with_ad_accounts` goes to the query string as sent, and an empty value is dropped from the query string.\n\nDocs: [Get all organizations](https://developers.snap.com/marketing-api/Ads-API/organizations#get-all-organizations), [Get all organizations with ad accounts](https://developers.snap.com/marketing-api/Ads-API/organizations#get-all-organizations-with-ad-accounts).\n",
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				with_ad_accounts: {
					type: 'boolean',
					description:
						"Set to `true` to also return, for each organization, the ad accounts the connected user can access (in `ad_accounts`, with the user's roles in each). The docs do not state the default; their example without this parameter returns no `ad_accounts`.",
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				organizations: {
					type: 'array',
					description: 'The organizations the connected user belongs to. Not paginated.',
					items: {
						type: 'object',
						description: 'The result for one organization.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error code and message for this item. Present only when the item failed.',
							},
							organization: {
								type: 'object',
								description:
									"The organization. The docs' attribute table lists only `name`; the other fields come from the docs' response examples.",
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the organization.',
									},
									created_at: {
										type: 'string',
										description:
											'When the organization was created (ISO 8601, UTC).',
									},
									updated_at: {
										type: 'string',
										description:
											'When the organization was last updated (ISO 8601, UTC).',
									},
									name: { type: 'string', description: 'The organization name.' },
									address_line_1: {
										type: 'string',
										description: 'The street address of the organization.',
									},
									locality: {
										type: 'string',
										description: 'The city of the organization.',
									},
									administrative_district_level_1: {
										type: 'string',
										description:
											'The state or region of the organization, for example `CA`.',
									},
									country: {
										type: 'string',
										description:
											'The country code of the organization, for example `US`.',
									},
									postal_code: {
										type: 'string',
										description: 'The postal code of the organization.',
									},
									type: {
										type: 'string',
										description:
											"The organization type. The docs' examples show `ENTERPRISE`; the full list of values is not documented.",
									},
									contact_name: {
										type: 'string',
										description:
											"The name of the organization contact. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									contact_email: {
										type: 'string',
										description:
											"The email address of the organization contact. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									contact_phone: {
										type: 'string',
										description:
											"The phone number of the organization contact. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									tax_type: {
										type: 'string',
										description:
											"The tax type, for example `NONE`. The full list of values is not documented. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									accepted_term_version: {
										type: 'string',
										description:
											"The version of the terms the organization accepted, as a string (for example `8`). Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									is_agency: {
										type: 'boolean',
										description:
											"`true` when the organization is an agency. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									configuration_settings: {
										type: 'object',
										description:
											"Organization settings. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
										properties: {
											notifications_enabled: {
												type: 'boolean',
												description:
													'`true` when notifications are on for the organization.',
											},
										},
										required: [],
									},
									state: {
										type: 'string',
										description:
											"The organization state, for example `ACTIVE`. The full list of values is not documented. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									roles: {
										type: 'array',
										description:
											"The roles of the connected user in the organization, for example `member`. Organization role types: `admin`, `business_admin`, `data_admin`, `agency_admin`, `member`. See [Roles](https://developers.snap.com/marketing-api/Ads-API/roles#organization-roles). Shown only in the docs' example with `with_ad_accounts` set to `true`.",
										items: {
											type: 'string',
											description: 'One organization role type.',
										},
									},
									ad_accounts: {
										type: 'array',
										description:
											"The ad accounts of the organization that the connected user can access, with the user's roles in each. Returned only when `with_ad_accounts` is `true`.",
										items: {
											type: 'object',
											description:
												'A short form of an ad account. Use the getAdAccount endpoint for all fields.',
											properties: {
												id: {
													type: 'string',
													description:
														'The Snapchat ID of the ad account.',
												},
												created_at: {
													type: 'string',
													description:
														'When the ad account was created (ISO 8601, UTC).',
												},
												updated_at: {
													type: 'string',
													description:
														'When the ad account was last updated (ISO 8601, UTC).',
												},
												name: {
													type: 'string',
													description: 'The ad account name.',
												},
												type: {
													type: 'string',
													description:
														'The account type. Values: `DIRECT`, `PARTNER`.',
												},
												status: {
													type: 'string',
													description:
														'The ad account status, for example `ACTIVE`. The full list of values is not documented.',
												},
												currency: {
													type: 'string',
													description:
														'The account currency. Values: `AUD`, `DKK`, `CAD`, `EUR`, `GBP`, `NOK`, `SEK`, `USD`.',
												},
												timezone: {
													type: 'string',
													description:
														'The account time zone, for example `America/Los_Angeles`. The getAdAccount endpoint output lists all documented values.',
												},
												roles: {
													type: 'array',
													description:
														'The roles of the connected user in this ad account. Ad account role types: `admin`, `creative`, `general`, `reports`, `audience`, `agency_member`. See [Roles](https://developers.snap.com/marketing-api/Ads-API/roles#ad-account-roles).',
													items: {
														type: 'string',
														description: 'One ad account role type.',
													},
												},
											},
											required: [],
										},
									},
									my_display_name: {
										type: 'string',
										description:
											"The display name of the connected user in this organization. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									my_invited_email: {
										type: 'string',
										description:
											"The email address the connected user was invited with. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									my_member_id: {
										type: 'string',
										description:
											"The member ID of the connected user in this organization. Shown only in the docs' example with `with_ad_accounts` set to `true`.",
									},
									tax_id: {
										type: 'string',
										description:
											'Tax ID of the organization. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
									contact_phone_optin: {
										type: 'boolean',
										description:
											'Whether the contact agreed to be contacted by phone. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
									business_type: {
										type: 'string',
										description:
											'Business type of the organization. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
									createdByCaller: {
										type: 'boolean',
										description:
											'Whether the organization was created by the authenticated user. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
									profile_creation_mode: {
										type: 'string',
										description:
											'How the organization profile was created. Not listed in the Snapchat docs; returned by the API in live responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'updateAdAccount',
		label: 'Update ad accounts',
		description: 'Replaces one or more ad accounts of an organization with the values sent.',
		context:
			"---\nname: updateAdAccount\ndescription: Replaces one or more ad accounts of an organization with the values sent.\n---\n\nUpdates ad accounts of one organization in a single call (`PUT /v1/organizations/{organization_id}/adaccounts` with the body `{\"adaccounts\": [...]}`).\n\n**PUT replaces the whole object. Omitted fields are reset to their defaults. Call getAdAccount first and send every current value back with your changes.** Do this for each ad account in the list.\n\n- `organization_id` (required): the organization that owns the ad accounts. Get it from the listOrganizations endpoint. Every ad account in one request must belong to this organization.\n- `adaccounts` (required): up to 15 ad accounts per request. Each item needs `id` (from the listAdAccounts endpoint) and `name`, `billing_center_id` and `agency_representing_client`. The docs' update table also marks `advertiser`, `lifetime_spend_cap_micro` and `regulations.restricted_delivery_signals` required, but some ad accounts (for example `REVOLVING` partner accounts) have no value for them, so this endpoint takes them as optional. Send them whenever getAdAccount returns them.\n- The docs disagree on two of these: the attribute table marks `lifetime_spend_cap_micro` and `regulations` optional, and says the spend cap is needed only when `billing_type` is `IO`. The spend cap can be updated only on `IO` accounts. Once set, it can be increased or decreased but not removed. Increases are limited per rolling 24 hours; over the limit the item fails with error `E38301`, so wait 24 hours before you retry.\n- `regulations.restricted_delivery_signals` cannot be changed after it is set to `true`.\n- `paying_advertiser_name` (up to 32 characters) is required when the ad account contains political or advocacy ads.\n- When `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France, `client_based_in_country` (`FR`), `client_paying_invoices` and `agency_client_metadata` are required.\n- The docs' update example also sends `organization_id`, `type`, `status`, `funding_source_ids`, `currency`, `timezone`, `billing_type` and `advertiser_organization_id`, and the spend cap example sends `brand_name`. They are not in the update table: send the values from getAdAccount unchanged. Funding sources are assigned in Snap Business Manager, not through the API.\n- This app has no billing center endpoint. To list the billing centers of an organization, use the arbitraryCall endpoint with `GET v1/organizations/{organization_id}/billingcenters`.\n- Monetary values are in micro-currency: 1.00 in the account currency is 1000000.\n- The response is the raw Snapchat body: `request_status`, `request_id` and `adaccounts`, one `{ sub_request_status, adaccount }` item per ad account sent. Check `sub_request_status` of each item; a failed item has `sub_request_error_reason`.\n\nIML transformation: the `adaccounts` list passes through `stripEmpty`, a function of this app that removes empty values (null, empty text, empty lists and empty objects) inside the items and keeps `false`, `0` and every filled value. It stops empty placeholders from reaching Snapchat on runtimes that fill omitted inputs with empty values. Because the call is a full replace, an empty or omitted field is reset to its default either way.\n\nDocs: [Update ad account](https://developers.snap.com/marketing-api/Ads-API/ad-accounts#update-ad-account), [Update an ad account's lifetime spend cap](https://developers.snap.com/marketing-api/Ads-API/ad-accounts#update-an-ad-accounts-lifetime-spend-cap), [Entity request limits](https://developers.snap.com/marketing-api/Ads-API/api-patterns#entity-request-limits).\n",
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				organization_id: {
					type: 'string',
					description:
						'The Snapchat ID of the organization the ad accounts belong to. All ad accounts in one request must belong to this organization. Get it from the listOrganizations endpoint.',
				},
				adaccounts: {
					type: 'array',
					description:
						'The ad accounts to update, up to 15 per request. PUT replaces the whole object. Omitted fields are reset to their defaults. Call getAdAccount first and send every current value back with your changes.',
					items: {
						type: 'object',
						description:
							'An ad account with all its values. PUT replaces the whole object. Omitted fields are reset to their defaults. Call getAdAccount first and send every current value back with your changes.',
						properties: {
							id: {
								type: 'string',
								description:
									'The Snapchat ID of the ad account to update. Get it from the listAdAccounts endpoint.',
							},
							name: { type: 'string', description: 'The ad account name.' },
							advertiser: {
								type: 'string',
								description:
									'The name of the advertiser. Optional in this endpoint: some ad accounts, such as `REVOLVING` partner accounts, have no value for it. Send it when getAdAccount returns it.',
							},
							billing_center_id: {
								type: 'string',
								description:
									'The Snapchat ID of the billing center of the ad account. Send the current value from the getAdAccount endpoint to keep it.',
							},
							lifetime_spend_cap_micro: {
								type: 'number',
								description:
									"The lifetime spend cap of the account in micro-currency: 1.00 in the account currency is 1000000 (see [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values)). The docs' update table marks it required, while the attribute table marks it optional and required only when `billing_type` is `IO`. It can be updated only on `IO` accounts. Once set, it can be increased or decreased but not removed. Increases are limited per rolling 24 hours; over the limit the item fails with error `E38301`, so wait 24 hours before you retry. Send the current value from the getAdAccount endpoint to keep it. Optional in this endpoint: some ad accounts, such as `REVOLVING` partner accounts, have no value for it. Send it when getAdAccount returns it.",
							},
							regulations: {
								type: 'object',
								description:
									"Regulation settings. Needed for ad accounts with credit, housing or employment ads. The docs' update table marks it required, while the attribute table marks it optional. Send the current value from the getAdAccount endpoint to keep it. Optional in this endpoint: some ad accounts, such as `REVOLVING` partner accounts, have no value for it. Send it when getAdAccount returns it.",
								properties: {
									restricted_delivery_signals: {
										type: 'boolean',
										description:
											'Set to `true` when the ad account runs credit, housing or employment ads. It cannot be changed after it is set to `true`.',
									},
								},
								required: ['restricted_delivery_signals'],
							},
							agency_representing_client: {
								type: 'boolean',
								description:
									'Set to `true` when the ad account is owned by an agency that buys ads for an advertiser.',
							},
							paying_advertiser_name: {
								type: 'string',
								description:
									'The name of the paying advertiser or political entity. Required when the ad account will contain political or advocacy ads. Up to 32 characters. Send the current value from the getAdAccount endpoint to keep it.',
								maximum: 32,
							},
							client_paying_invoices: {
								type: 'boolean',
								description:
									'Set to `true` when the agency pays the invoices, or `false` when the advertiser pays them. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
							},
							client_based_in_country: {
								type: 'string',
								description:
									'The country of the advertiser the agency represents. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
								default: '',
								enum: ['', 'FR'],
							},
							agency_client_metadata: {
								type: 'object',
								description:
									'Details of the advertiser the agency represents. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France. The docs do not state which keys are required.',
								properties: {
									name: {
										type: 'string',
										description: 'The name of the advertiser.',
									},
									email: {
										type: 'string',
										description: 'The email address of the advertiser.',
									},
									address_line_1: {
										type: 'string',
										description: 'The street address of the advertiser.',
									},
									city: {
										type: 'string',
										description: 'The city of the advertiser.',
									},
									administrative_district_level_1: {
										type: 'string',
										description:
											'The region of the advertiser, for example `FR-O`.',
									},
									country: {
										type: 'string',
										description:
											'The country code of the advertiser, for example `FR`.',
									},
									zipcode: {
										type: 'string',
										description: 'The postal code of the advertiser.',
									},
									tax_id: {
										type: 'string',
										description:
											'The tax ID of the advertiser, for example `FR12345678900`.',
									},
								},
								required: [],
							},
							organization_id: {
								type: 'string',
								description:
									"The Snapchat ID of the organization that owns the ad account. Not in the update table; the docs' update example sends it. Use the same value as the path `organization_id`.",
							},
							type: {
								type: 'string',
								description:
									"The account type. Not in the update table; the docs' update example sends it. Send the current value from the getAdAccount endpoint to keep it.",
								default: '',
								enum: ['', 'DIRECT', 'PARTNER'],
							},
							status: {
								type: 'string',
								description:
									"The ad account status, for example `ACTIVE` or `PENDING`. The full list of values is not documented. Not in the update table; the docs' update example sends it. Send the current value from the getAdAccount endpoint to keep it.",
							},
							funding_source_ids: {
								type: 'array',
								description:
									"The Snapchat IDs of the funding sources of the ad account. Not in the update table; the docs' update example sends it. Funding sources are assigned in Snap Business Manager, not through the API. Send the current value from the getAdAccount endpoint to keep it.",
								items: {
									type: 'string',
									description: 'The Snapchat ID of a funding source.',
								},
							},
							currency: {
								type: 'string',
								description:
									"The account currency. Not in the update table; the docs' update example sends it. Send the current value from the getAdAccount endpoint to keep it.",
								default: '',
								enum: ['', 'AUD', 'DKK', 'CAD', 'EUR', 'GBP', 'NOK', 'SEK', 'USD'],
							},
							timezone: {
								type: 'string',
								description:
									"The account time zone. Not in the update table; the docs' update example sends it. Send the current value from the getAdAccount endpoint to keep it.",
								default: '',
								enum: [
									'',
									'Africa/Cairo',
									'Africa/Johannesburg',
									'America/Anchorage',
									'America/Cancun',
									'America/Chicago',
									'America/Dawson',
									'America/Dawson_Creek',
									'America/Denver',
									'America/Edmonton',
									'America/Halifax',
									'America/Hermosillo',
									'America/Los_Angeles',
									'America/Mazatlan',
									'America/Mexico_City',
									'America/Montevideo',
									'America/New_York',
									'America/Phoenix',
									'America/Rainy_River',
									'America/Regina',
									'America/Tijuana',
									'America/Toronto',
									'America/Vancouver',
									'Asia/Amman',
									'Asia/Beirut',
									'Asia/Dubai',
									'Asia/Hong_Kong',
									'Asia/Irkutsk',
									'Asia/Jerusalem',
									'Asia/Kamchatka',
									'Asia/Krasnoyarsk',
									'Asia/Magadan',
									'Asia/Nicosia',
									'Asia/Omsk',
									'Asia/Qatar',
									'Asia/Riyadh',
									'Asia/Shanghai',
									'Asia/Singapore',
									'Asia/Vladivostok',
									'Asia/Yakutsk',
									'Asia/Yekaterinburg',
									'Atlantic/Canary',
									'Australia/Perth',
									'Australia/Sydney',
									'Europe/Amsterdam',
									'Europe/Berlin',
									'Europe/Brussels',
									'Europe/Dublin',
									'Europe/Helsinki',
									'Europe/Istanbul',
									'Europe/Kaliningrad',
									'Europe/London',
									'Europe/Luxembourg',
									'Europe/Madrid',
									'Europe/Malta',
									'Europe/Moscow',
									'Europe/Oslo',
									'Europe/Paris',
									'Europe/Rome',
									'Europe/Samara',
									'Europe/Stockholm',
									'Europe/Vienna',
									'Europe/Vilnius',
									'Europe/Warsaw',
									'Europe/Zurich',
									'Pacific/Auckland',
									'Pacific/Honolulu',
									'UTC',
								],
							},
							billing_type: {
								type: 'string',
								description:
									"The billing type. Not in the update table; the docs' update example sends it. Send the current value from the getAdAccount endpoint to keep it.",
								default: '',
								enum: ['', 'IO', 'REVOLVING'],
							},
							advertiser_organization_id: {
								type: 'string',
								description:
									"The organization ID of the selected advertiser. The attribute table marks it read-only, but the docs' update example sends it. Send the current value from the getAdAccount endpoint to keep it.",
							},
							brand_name: {
								type: 'string',
								description:
									"The brand name. Shown only in the docs' example for updating the lifetime spend cap; not in the attribute table or the update table. Send the current value from the getAdAccount endpoint to keep it.",
							},
						},
						required: ['id', 'name', 'billing_center_id', 'agency_representing_client'],
					},
				},
			},
			required: ['organization_id', 'adaccounts'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of the request.' },
				adaccounts: {
					type: 'array',
					description:
						'One result per ad account sent, in the same order. Check `sub_request_status` of each item.',
					items: {
						type: 'object',
						description: 'The result for one ad account.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item: `SUCCESS` or `ERROR`. The docs also show it in lowercase (`success`).',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error code and message for this item. Present only when the item failed.',
							},
							adaccount: {
								type: 'object',
								description: 'The ad account.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad account.',
									},
									created_at: {
										type: 'string',
										description:
											'When the ad account was created (ISO 8601, UTC).',
									},
									updated_at: {
										type: 'string',
										description:
											'When the ad account was last updated (ISO 8601, UTC).',
									},
									name: { type: 'string', description: 'The ad account name.' },
									type: {
										type: 'string',
										description:
											'The account type. Values: `DIRECT`, `PARTNER`.',
									},
									status: {
										type: 'string',
										description:
											"The ad account status. Not in the docs' attribute table: the docs' examples show `ACTIVE` and `PENDING`, and the full list of values is not documented.",
									},
									organization_id: {
										type: 'string',
										description:
											'The Snapchat ID of the organization that owns the ad account.',
									},
									funding_source_ids: {
										type: 'array',
										description:
											'The Snapchat IDs of the funding sources of the ad account.',
										items: {
											type: 'string',
											description: 'The Snapchat ID of a funding source.',
										},
									},
									currency: {
										type: 'string',
										description:
											'The account currency. Values: `AUD`, `DKK`, `CAD`, `EUR`, `GBP`, `NOK`, `SEK`, `USD`.',
									},
									timezone: {
										type: 'string',
										description:
											'The account time zone. Snapchat stores all times in UTC. Values: `Africa/Cairo`, `Africa/Johannesburg`, `America/Anchorage`, `America/Cancun`, `America/Chicago`, `America/Dawson`, `America/Dawson_Creek`, `America/Denver`, `America/Edmonton`, `America/Halifax`, `America/Hermosillo`, `America/Los_Angeles`, `America/Mazatlan`, `America/Mexico_City`, `America/Montevideo`, `America/New_York`, `America/Phoenix`, `America/Rainy_River`, `America/Regina`, `America/Tijuana`, `America/Toronto`, `America/Vancouver`, `Asia/Amman`, `Asia/Beirut`, `Asia/Dubai`, `Asia/Hong_Kong`, `Asia/Irkutsk`, `Asia/Jerusalem`, `Asia/Kamchatka`, `Asia/Krasnoyarsk`, `Asia/Magadan`, `Asia/Nicosia`, `Asia/Omsk`, `Asia/Qatar`, `Asia/Riyadh`, `Asia/Shanghai`, `Asia/Singapore`, `Asia/Vladivostok`, `Asia/Yakutsk`, `Asia/Yekaterinburg`, `Atlantic/Canary`, `Australia/Perth`, `Australia/Sydney`, `Europe/Amsterdam`, `Europe/Berlin`, `Europe/Brussels`, `Europe/Dublin`, `Europe/Helsinki`, `Europe/Istanbul`, `Europe/Kaliningrad`, `Europe/London`, `Europe/Luxembourg`, `Europe/Madrid`, `Europe/Malta`, `Europe/Moscow`, `Europe/Oslo`, `Europe/Paris`, `Europe/Rome`, `Europe/Samara`, `Europe/Stockholm`, `Europe/Vienna`, `Europe/Vilnius`, `Europe/Warsaw`, `Europe/Zurich`, `Pacific/Auckland`, `Pacific/Honolulu`, `UTC`.',
									},
									advertiser: {
										type: 'string',
										description: 'The name of the advertiser.',
									},
									advertiser_organization_id: {
										type: 'string',
										description:
											'Read-only. The organization ID of the selected advertiser.',
									},
									billing_center_id: {
										type: 'string',
										description:
											"The Snapchat ID of the billing center of the ad account. Not in the docs' attribute table; shown in the update table and the examples.",
									},
									billing_type: {
										type: 'string',
										description: 'The billing type. Values: `IO`, `REVOLVING`.',
									},
									lifetime_spend_cap_micro: {
										type: 'number',
										description:
											'The lifetime spend cap of the account in micro-currency: 1.00 in the account currency is 1000000. Used when `billing_type` is `IO`. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).',
									},
									test: {
										type: 'boolean',
										description:
											'`true` for a test ad account. Test ad accounts can never serve live ads.',
									},
									paying_advertiser_name: {
										type: 'string',
										description:
											'The name of the paying advertiser or political entity. Set on ad accounts with political or advocacy ads. Up to 32 characters.',
									},
									regulations: {
										type: 'object',
										description:
											'Regulation settings. Set on ad accounts with credit, housing or employment ads.',
										properties: {
											restricted_delivery_signals: {
												type: 'boolean',
												description:
													'`true` when the ad account runs credit, housing or employment ads. It cannot be changed after it is set to `true`.',
											},
										},
										required: [],
									},
									agency_representing_client: {
										type: 'boolean',
										description:
											'`true` when the ad account is owned by an agency that buys ads for an advertiser.',
									},
									client_based_in_country: {
										type: 'string',
										description:
											'The country of the advertiser the agency represents. Value: `FR`. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
									},
									client_paying_invoices: {
										type: 'boolean',
										description:
											'`true` when the agency pays the invoices, `false` when the advertiser pays them. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
									},
									agency_client_metadata: {
										type: 'object',
										description:
											'Details of the advertiser the agency represents. Required when `agency_representing_client` is `true` and the advertiser is based in France or targets ads to audiences in France.',
										properties: {
											name: {
												type: 'string',
												description: 'The name of the advertiser.',
											},
											email: {
												type: 'string',
												description: 'The email address of the advertiser.',
											},
											address_line_1: {
												type: 'string',
												description:
													'The street address of the advertiser.',
											},
											city: {
												type: 'string',
												description: 'The city of the advertiser.',
											},
											administrative_district_level_1: {
												type: 'string',
												description:
													'The region of the advertiser, for example `FR-O`.',
											},
											country: {
												type: 'string',
												description:
													'The country code of the advertiser, for example `FR`.',
											},
											zipcode: {
												type: 'string',
												description: 'The postal code of the advertiser.',
											},
											tax_id: {
												type: 'string',
												description:
													'The tax ID of the advertiser, for example `FR12345678900`.',
											},
										},
										required: [],
									},
									delivery_status: {
										type: 'array',
										description:
											'Read-only. Delivery status codes of the ad account. Possible values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `NOT_ACTIVE_ORGANIZATION`, `NOT_ENTERPRISE_ORGANIZATION`, `TEST_AD_ACCOUNT`, `INVALID_REMAINING_AD_ACCOUNT_BUDGET`, `INVALID_AD_ACCOUNT_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_ACCOUNT_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_ACCOUNT_REALTIME_LIFETIME_SPEND`. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status).',
										items: {
											type: 'string',
											description: 'One delivery status code.',
										},
									},
									brand_name: {
										type: 'string',
										description:
											"The brand name. Shown only in the docs' example for updating the lifetime spend cap; not in the attribute table.",
									},
									business_email_preferences: {
										type: 'object',
										description:
											'Business email preferences of the ad account, as an object (returned empty in live tests). Not listed in the Snapchat docs; returned by the API in live responses.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									created_by_user: {
										type: 'string',
										description:
											'The user who created the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad account. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'updateAdSquad',
		label: 'Update ad squads',
		description: 'Replaces one or more ad squads in a Snapchat campaign with the values sent.',
		context:
			'---\nname: updateAdSquad\ndescription: Replaces one or more ad squads in a Snapchat campaign with the values sent.\n---\n\n# Update ad squads\n\nCalls `PUT /campaigns/{campaign_id}/adsquads` with the body `{"adsquads": [...]}`. Each item is a full ad squad object with its `id`.\n\n## Full replace: read first\n\nPUT replaces the whole object. Omitted fields are reset to their defaults. Call getAdSquad first and send every current value back with your changes.\n\n- Call getAdSquad with `return_placement_v2` set to `true`. Without it the response has the legacy `placement` instead of `placement_v2`, and an update without `placement_v2` fails with error `E2025` ("AdSquad was created with placement v2, please update the placement in Ads Manager"). Nothing is changed then.\n- Copy each value from `adsquads[0].adsquad` of the getAdSquad response into the item, including `placement_v2`, then change only what you need.\n- Leave out the read-only and deprecated fields of that response: `created_at`, `updated_at`, `created_by_app_id`, `created_by_user`, `effective_status`, `targeting_reach_status`, `delivery_status`, `creation_state`, `deleted`, `delivery_properties_version`, `separated_types`, `targeting.separated_types`, `targeting.enable_targeting_expansion`, `targeting.product_audiences`, `auto_bid`, `target_bid`, `roas_value_micro`, `placement`, `included_content_types`, `excluded_content_types` and the Reach and Frequency fields. This endpoint has no inputs for them. Snapchat rejects update requests that contain `auto_bid` or `target_bid`.\n- `targeting` values `min_age`, `max_age` and `suggested_min_age` come back as strings; send them as integers.\n- `skadnetwork_properties.status` and `ecid_enrollment_status` are marked read-only in the attribute table. Send them only when the campaign enforces SKAdNetwork (see Field rules).\n\n## Required IDs\n\n- `campaign_id`: the campaign of the ad squads. Get it from the listCampaigns endpoint or from the ad squad itself.\n- Each item: `id` (from the listCampaignAdSquads, listAdAccountAdSquads or getAdSquad endpoint).\n\n## Batch\n\n- Up to 30 ad squads per request, all in the same campaign.\n- Snapchat returns one `adsquads` item per ad squad, with `sub_request_status`, the updated `adsquad` and, when that item failed, `sub_request_error_reason`. Check every item.\n- `targeting_v2` `ENABLED` returns `targeting` in the compact style in the response. It does not change what is stored.\n\n## Field rules\n\n- Required in each item (editable attributes table): `id`, `name`, `status`, `bid_strategy`, `start_time`, `targeting`. Also send one budget: `daily_budget_micro` or `lifetime_budget_micro`.\n- Immutable after creation: `campaign_id`, `optimization_goal`, `billing_event` (auction ad squads), and `child_ad_type` once an ad exists. Send their current values.\n- `start_time`: a new value must be the current time or later.\n- `bid_micro` is required for `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST`.\n- Changing `targeting` sends the ads back to review; live ad squads pause until the ads are approved again. The country cannot be changed for ad squads with `AD_TO_CALL` or `AD_TO_MESSAGE` ads.\n- An ad squad with more than 500 targeting criteria (`separated_types` in the response) cannot have its targeting updated here: that returns an error. Its other fields can still be updated. The separate targeting spec resource is reachable through the arbitraryCall endpoint.\n- SKAdNetwork: enrollment cannot be added or removed by an update. `skadnetwork_properties.ecid_enroll_action` `DETACH` frees the Apple Campaign ID (set `status` to `PAUSED` in the same item to withdraw the ad squad). `ATTACH` attaches a free Apple Campaign ID again. When the campaign enforces SKAdNetwork through `mobile_app_properties`, send `skadnetwork_properties.status` `ENROLLED` and `ecid_enrollment_status` `ATTACHED`.\n- `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027. An existing ad squad whose only position is one of the two will stop delivering then, until its placement is updated.\n\n## Fields this endpoint cannot send\n\n- Deprecated: `auto_bid`, `target_bid`, the `MIN_ROAS` bid strategy and `roas_value_micro`, `placement`, `included_content_types` / `excluded_content_types`, `targeting.enable_targeting_expansion`, and `skadnetwork_properties.enroll_action` (deprecated on update since 7 September 2022).\n- Reach and Frequency fields (beta, allowlisted): use the arbitraryCall endpoint.\n- `targeting.product_audiences` and `placement_v2.inclusion.premium_content_bundle_ids` appear only in docs examples. The docs do not say whether a PUT without them keeps or resets them. If the ad squad has any of them, use the arbitraryCall endpoint, or call getAdSquad after the update and check them.\n\n## Transformations\n\nThe `adsquads` list goes through the app\'s `stripEmpty` function. It removes empty values (`null`, empty text, empty lists and objects) inside the items and keeps `false`, `0` and every filled value. One runtime fills omitted inputs with empty values. So you cannot send an explicit empty value. To remove an optional field such as `end_time`, leave it out: the docs say PUT resets omitted fields to their defaults.\n\n## Annotations\n\nDestructive and idempotent: the call overwrites the whole stored ad squad, and repeating it with the same values changes nothing more.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/ad-squads#update-an-ad-squad-put, https://developers.snap.com/marketing-api/Ads-API/ad-squads#ad-squad---editable-attributes, https://developers.snap.com/marketing-api/Ads-API/api-patterns#update-one-or-more-entities\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				campaign_id: {
					type: 'string',
					description:
						'The Snapchat ID of the campaign that owns the ad squads. Get it from the listCampaigns endpoint or from the ad squad itself.',
				},
				adsquads: {
					type: 'array',
					description:
						'PUT replaces the whole object. Omitted fields are reset to their defaults. Call getAdSquad first and send every current value back with your changes. Up to 30 ad squads per request, all in the campaign `campaign_id`. Snapchat returns one result item per ad squad. Read each ad squad with `return_placement_v2` set to `true` and send `placement_v2` back, or Snapchat returns error `E2025`.',
					items: {
						type: 'object',
						description: 'The full ad squad object to store.',
						properties: {
							id: {
								type: 'string',
								description: 'The Snapchat ID of the ad squad to replace.',
							},
							campaign_id: {
								type: 'string',
								description:
									'The Snapchat ID of the parent campaign. Must be the same as the `campaign_id` path input. Immutable after creation: send the current value.',
							},
							name: {
								type: 'string',
								description: 'Ad squad name. Maximum 375 characters.',
								maximum: 375,
							},
							type: {
								type: 'string',
								description:
									'Ad squad type. Immutable after creation: send the current value.',
								default: '',
								enum: ['', 'SNAP_ADS', 'LENS', 'FILTER'],
							},
							status: {
								type: 'string',
								description: 'Ad squad status.',
								enum: ['ACTIVE', 'PAUSED'],
							},
							targeting: {
								type: 'object',
								description:
									'Targeting spec of the ad squad. `geos` is required. Fields inside one object are combined with AND, objects in the same list with OR; `EXCLUDE` entries always apply last. Snapchat accepts the expanded style (one criterion per entry), the compact style (several IDs in one list per operation) or a mix. An ad squad with more than 500 targeting criteria keeps them in a separate targeting spec resource; its targeting cannot be changed through the ad squad. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec) and [Example targeting specs](https://developers.snap.com/marketing-api/Ads-API/example-targeting-specs).',
								properties: {
									geos: {
										type: 'array',
										description:
											'Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.',
										items: {
											type: 'object',
											description:
												'One geo target. The fields inside one entry are combined with AND.',
											properties: {
												country_code: {
													type: 'string',
													description:
														'ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).',
												},
												region_id: {
													type: 'array',
													description:
														'Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.',
													items: {
														type: 'string',
														description:
															'A Snapchat region or state ID.',
													},
												},
												metro_id: {
													type: 'array',
													description:
														'Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.',
													items: {
														type: 'string',
														description: 'A Snapchat metro (DMA) ID.',
													},
												},
												postal_code: {
													type: 'array',
													description:
														'Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.',
													items: {
														type: 'string',
														description: 'A postal or zip code.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Whether to include or exclude this geo target.',
													default: '',
													enum: ['', 'INCLUDE', 'EXCLUDE'],
												},
											},
											required: [],
										},
									},
									demographics: {
										type: 'array',
										description:
											'Demographic targets (include only). Required when you target more than one country.',
										items: {
											type: 'object',
											description:
												'One demographic target. The fields inside one entry are combined with AND.',
											properties: {
												gender: {
													type: 'string',
													description:
														'Gender to target. Leave it out to target all genders.',
													default: '',
													enum: ['', 'MALE', 'FEMALE', 'OTHER'],
												},
												age_groups: {
													type: 'string',
													description:
														'Predefined age groups to target. Use either age groups or `min_age`/`max_age`.',
													default: '',
													enum: [
														'',
														'13-17',
														'18-20',
														'21-24',
														'25-34',
														'35+',
													],
												},
												min_age: {
													type: 'number',
													description:
														'Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads.',
													minimum: 13,
													maximum: 35,
												},
												max_age: {
													type: 'number',
													description:
														'Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string.',
													minimum: 13,
													maximum: 55,
												},
												languages: {
													type: 'array',
													description:
														'Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.',
													items: {
														type: 'string',
														description:
															'A language ID such as `en` or `es`.',
													},
												},
												advanced_demographics: {
													type: 'array',
													description:
														'Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.',
													items: {
														type: 'string',
														description: 'An advanced demographics ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Demographic targets support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE'],
												},
											},
											required: [],
										},
									},
									devices: {
										type: 'array',
										description:
											'Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.',
										items: {
											type: 'object',
											description:
												'One device target. The fields inside one entry are combined with AND.',
											properties: {
												os_type: {
													type: 'string',
													description:
														'Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`.',
													default: '',
													enum: ['', 'iOS', 'ANDROID', 'WEB'],
												},
												os_version_min: {
													type: 'string',
													description:
														'Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
												},
												os_version_max: {
													type: 'string',
													description:
														'Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
												},
												connection_type: {
													type: 'string',
													description:
														'Network connection type to target.',
													default: '',
													enum: ['', 'WIFI', 'CELL'],
												},
												carrier_id: {
													type: 'array',
													description:
														'Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.',
													items: {
														type: 'string',
														description: 'A mobile carrier ID.',
													},
												},
												marketing_name: {
													type: 'array',
													description:
														'Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.',
													items: {
														type: 'string',
														description: 'A device make ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Device targets support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE'],
												},
											},
											required: [],
										},
									},
									interests: {
										type: 'array',
										description:
											'Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.',
										items: {
											type: 'object',
											description: 'One interest target.',
											properties: {
												category_id: {
													type: 'array',
													description:
														'Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.',
													items: {
														type: 'string',
														description: 'An interest category ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE', 'EXCLUDE'],
												},
											},
											required: [],
										},
									},
									locations: {
										type: 'array',
										description:
											'Location targets (include only): location categories or point-radius circles.',
										items: {
											type: 'object',
											description: 'One location target.',
											properties: {
												circles: {
													type: 'array',
													description:
														'Point-radius circles to target. Up to 500 circles.',
													items: {
														type: 'object',
														description: 'One circle around a point.',
														properties: {
															latitude: {
																type: 'number',
																description:
																	'Latitude in decimal degrees. Required in each circle.',
															},
															longitude: {
																type: 'number',
																description:
																	'Longitude in decimal degrees. Required in each circle.',
															},
															radius: {
																type: 'number',
																description:
																	'Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.',
															},
															unit: {
																type: 'string',
																description:
																	'Unit of `radius`. Default: `METERS`.',
																default: '',
																enum: [
																	'',
																	'METERS',
																	'KILOMETERS',
																	'FEET',
																	'MILES',
																],
															},
														},
														required: [],
													},
												},
												location_type: {
													type: 'array',
													description:
														'Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.',
													items: {
														type: 'string',
														description: 'A location category ID.',
													},
												},
												proximity: {
													type: 'number',
													description:
														'Distance around the selected location categories. Required when you use `location_type`.',
												},
												proximity_unit: {
													type: 'string',
													description:
														'Unit of `proximity`. Required when you use `location_type`. Default: `METERS`.',
													default: '',
													enum: [
														'',
														'METERS',
														'KILOMETERS',
														'FEET',
														'MILES',
													],
												},
												operation: {
													type: 'string',
													description:
														'Location targets support `INCLUDE` only.',
													default: '',
													enum: ['', 'INCLUDE'],
												},
											},
											required: [],
										},
									},
									segments: {
										type: 'array',
										description:
											'Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.',
										items: {
											type: 'object',
											description: 'One audience segment target.',
											properties: {
												segment_id: {
													type: 'array',
													description:
														'Audience segment IDs of the ad account.',
													items: {
														type: 'string',
														description: 'An audience segment ID.',
													},
												},
												operation: {
													type: 'string',
													description:
														'Whether to include or exclude these segments.',
													default: '',
													enum: ['', 'INCLUDE', 'EXCLUDE'],
												},
											},
											required: [],
										},
									},
									app_install_states: {
										type: 'array',
										description:
											'Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.',
										items: {
											type: 'object',
											description: 'One app install state target.',
											properties: {
												state: {
													type: 'string',
													description: 'Install state to target.',
													default: '',
													enum: ['', 'INSTALLED', 'NOT_INSTALLED', 'ALL'],
												},
												snap_app_ids: {
													type: 'array',
													description:
														'Snap App IDs the install state applies to.',
													items: {
														type: 'string',
														description: 'A Snap App ID.',
													},
												},
											},
											required: [],
										},
									},
									regulated_content: {
										type: 'boolean',
										description:
											'Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.',
									},
									auto_expansion_options: {
										type: 'object',
										description:
											'Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.',
										properties: {
											interest_expansion_option: {
												type: 'object',
												description:
													'Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.',
												properties: {
													enabled: {
														type: 'boolean',
														description:
															'Whether interest expansion is on. Default: `true`.',
													},
												},
												required: [],
											},
											custom_audience_expansion_option: {
												type: 'object',
												description:
													'Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.',
												properties: {
													enabled: {
														type: 'boolean',
														description:
															'Whether custom audience expansion is on. Default: `true`.',
													},
												},
												required: [],
											},
											demographic_expansion_option: {
												type: 'object',
												description:
													'Demographic expansion settings for Smart targeting.',
												properties: {
													suggested_min_age: {
														type: 'number',
														description:
															'Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string.',
														minimum: 13,
														maximum: 55,
													},
												},
												required: [],
											},
											auto_expansion_type: {
												type: 'string',
												description:
													'`SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`.',
												default: '',
												enum: ['', 'SMART_TARGETING'],
											},
										},
										required: [],
									},
								},
								required: ['geos'],
							},
							placement_v2: {
								type: 'object',
								description:
									'Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2). Read the ad squad with the getAdSquad endpoint with `return_placement_v2` set to `true` and send its `placement_v2` back (changed or not). Without it, Snapchat rejects the update with error `E2025` ("AdSquad was created with placement v2").',
								properties: {
									config: {
										type: 'string',
										description:
											'Placement configuration. Required when you send `placement_v2`.',
										default: '',
										enum: ['', 'AUTOMATIC', 'CUSTOM'],
									},
									platforms: {
										type: 'string',
										description:
											'Platforms to place the ads on. Required with `CUSTOM`.',
										default: '',
										enum: ['', 'SNAPCHAT'],
									},
									snapchat_positions: {
										type: 'string',
										description:
											'Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads.',
										default: '',
										enum: [
											'',
											'INTERSTITIAL_USER',
											'INTERSTITIAL_CONTENT',
											'INTERSTITIAL_SPOTLIGHT',
											'INSTREAM',
											'PUBLIC_STORIES_INSTREAM',
											'CHAT_FEED',
											'FEED',
											'CAMERA',
											'POST_CAPTURE_CAROUSEL',
											'INSTREAM_SPOTLIGHT',
										],
									},
									inclusion: {
										type: 'object',
										description:
											'Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.',
										properties: {
											content_types: {
												type: 'string',
												description: 'Content types to include.',
												default: '',
												enum: [
													'',
													'NEWS',
													'ENTERTAINMENT',
													'SCIENCE_TECHNOLOGY',
													'BEAUTY_FASHION',
													'MENS_LIFESTYLE',
													'WOMENS_LIFESTYLE',
													'GAMING',
													'GENERAL_LIFESTYLE',
													'FOOD',
													'SPORTS',
													'YOUNG_BOLD',
												],
											},
										},
										required: [],
									},
									exclusion: {
										type: 'object',
										description:
											'Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.',
										properties: {
											content_types: {
												type: 'string',
												description: 'Content types to exclude.',
												default: '',
												enum: [
													'',
													'NEWS',
													'ENTERTAINMENT',
													'SCIENCE_TECHNOLOGY',
													'BEAUTY_FASHION',
													'MENS_LIFESTYLE',
													'WOMENS_LIFESTYLE',
													'GAMING',
													'GENERAL_LIFESTYLE',
													'FOOD',
													'SPORTS',
													'YOUNG_BOLD',
												],
											},
										},
										required: [],
									},
								},
								required: [],
							},
							billing_event: {
								type: 'string',
								description:
									'Billing event. Always `IMPRESSION`, whatever the optimization goal. Immutable after creation for auction ad squads.',
								default: '',
								enum: ['', 'IMPRESSION'],
							},
							bid_strategy: {
								type: 'string',
								description:
									'Bidding strategy. `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST` need `bid_micro`. `TARGET_COST` is not available with SKAdNetwork. The deprecated `MIN_ROAS` strategy is not offered. See [Bid strategy](https://developers.snap.com/marketing-api/Ads-API/ad-squads#bid-strategy).',
								enum: ['AUTO_BID', 'LOWEST_COST_WITH_MAX_BID', 'TARGET_COST'],
							},
							bid_micro: {
								type: 'number',
								description:
									'Max bid or target cost in micro-currency (1.00 = 1000000). Required for `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST`, optional for `AUTO_BID`. Minimum 10000; the maximum depends on the ad account currency (for example 5000000000 for USD and EUR). For `IMPRESSIONS` it is a CPM cap; for other goals it is a target that can be exceeded.',
								minimum: 10_000,
							},
							daily_budget_micro: {
								type: 'number',
								description:
									'Daily budget in micro-currency (1.00 = 1000000). Minimum 5000000. Send exactly one of `daily_budget_micro` and `lifetime_budget_micro`.',
								minimum: 5_000_000,
							},
							lifetime_budget_micro: {
								type: 'number',
								description:
									'Lifetime budget in micro-currency (1.00 = 1000000). Send exactly one of `daily_budget_micro` and `lifetime_budget_micro`. Required instead of the daily budget when you use `ad_scheduling_config`.',
							},
							delivery_constraint: {
								type: 'string',
								description:
									'Type of delivery. Use `DAILY_BUDGET` with `daily_budget_micro` and `LIFETIME_BUDGET` with `lifetime_budget_micro`. The Reach and Frequency value (beta, allowlisted) is not offered.',
								default: '',
								enum: ['', 'DAILY_BUDGET', 'LIFETIME_BUDGET'],
							},
							start_time: {
								type: 'string',
								description:
									'When the ad squad starts delivering. A new value must be the current time or later.',
							},
							end_time: {
								type: 'string',
								description:
									'When the ad squad stops delivering. Must be after `start_time`.',
							},
							optimization_goal: {
								type: 'string',
								description:
									'Goal the delivery optimizes for. It also changes how `bid_micro` is read. `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE` need `app_install_states` targeting. Not every goal is available for every campaign objective, ad type or pixel/app; check the eligibility endpoints. The attribute table lists 16 values; the other 8 come from the optimization goal, campaign objective and Smart Audience tables. See [Squad optimization goals](https://developers.snap.com/marketing-api/Ads-API/ad-squads#squad-optimization-goals). Immutable after creation: send the current value.',
								default: '',
								enum: [
									'',
									'IMPRESSIONS',
									'SWIPES',
									'APP_INSTALLS',
									'VIDEO_VIEWS',
									'VIDEO_VIEWS_15_SEC',
									'USES',
									'STORY_OPENS',
									'PIXEL_PAGE_VIEW',
									'PIXEL_ADD_TO_CART',
									'LANDING_PAGE_VIEW',
									'LEAD_FORM_SUBMISSIONS',
									'PIXEL_PURCHASE',
									'PIXEL_SIGNUP',
									'APP_ADD_TO_CART',
									'APP_PURCHASE',
									'APP_SIGNUP',
									'APP_REENGAGE_OPEN',
									'APP_REENGAGE_PURCHASE',
									'PIXEL_PURCHASE_VO',
									'APP_PURCHASE_VO',
									'APP_REENGAGE_ADD_TO_CART',
									'APP_LEVEL_COMPLETE',
									'APP_ACHIEVEMENT_UNLOCKED',
									'APP_AD_VIEW',
								],
							},
							conversion_window: {
								type: 'string',
								description:
									'Delivery optimization window. If it is left out on creation, it is set to `SWIPE_28DAY_VIEW_1DAY` and the response has the warning `CONVERSION_WINDOW_NULL_AUTO_SET`.',
								default: '',
								enum: ['', 'SWIPE_28DAY_VIEW_1DAY', 'SWIPE_7DAY'],
							},
							pixel_id: {
								type: 'string',
								description:
									'The Snapchat ID of the Snap Pixel linked to the ad squad.',
							},
							child_ad_type: {
								type: 'string',
								description:
									'Ad type used in the ad squad. If not set, it is set when the first ad is added; after that it cannot be changed.',
								default: '',
								enum: [
									'',
									'SNAP_AD',
									'LONGFORM_VIDEO',
									'APP_INSTALL',
									'REMOTE_WEBPAGE',
									'DEEP_LINK',
									'STORY',
									'AD_TO_LENS',
									'AD_TO_CALL',
									'AD_TO_MESSAGE',
									'FILTER',
									'LENS',
									'LENS_WEB_VIEW',
									'LENS_APP_INSTALL',
									'LENS_DEEP_LINK',
									'LENS_LONGFORM_VIDEO',
									'COLLECTION',
								],
							},
							forced_view_setting: {
								type: 'string',
								description:
									'Whether the ad squad contains creatives that can serve as a Commercial.',
								default: '',
								enum: ['', 'FULL_DURATION', 'SIX_SECONDS', 'NONE'],
							},
							story_ad_creative_type: {
								type: 'string',
								description:
									'Creative type used in Dynamic Story Ads. Required when you use Dynamic Story Ads.',
								default: '',
								enum: ['', 'APP_INSTALL', 'WEB_VIEW', 'DEEP_LINK'],
							},
							brand_safety_config: {
								type: 'object',
								description:
									'Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.',
								properties: {
									inventory_option: {
										type: 'string',
										description:
											'`LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`.',
										default: '',
										enum: ['', 'FULL_INVENTORY', 'LIMITED_INVENTORY'],
									},
								},
								required: [],
							},
							cap_and_exclusion_config: {
								type: 'object',
								description:
									'Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).',
								properties: {
									frequency_cap_config: {
										type: 'array',
										description: 'Frequency cap rules.',
										items: {
											type: 'object',
											description: 'One frequency cap rule.',
											properties: {
												frequency_cap_count: {
													type: 'number',
													description:
														'Number of times an ad is shown to a user in the interval.',
												},
												frequency_cap_type: {
													type: 'string',
													description:
														'What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`.',
													default: '',
													enum: ['', 'IMPRESSIONS'],
												},
												time_interval: {
													type: 'number',
													description:
														'Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.',
												},
												frequency_cap_interval: {
													type: 'string',
													description: 'Unit of `time_interval`.',
													default: '',
													enum: ['', 'HOURS', 'DAYS'],
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
							ad_scheduling_config: {
								type: 'object',
								description:
									"Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.",
								properties: {
									monday: {
										type: 'object',
										description: 'Hours to run ads on Monday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									tuesday: {
										type: 'object',
										description: 'Hours to run ads on Tuesday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									wednesday: {
										type: 'object',
										description: 'Hours to run ads on Wednesday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									thursday: {
										type: 'object',
										description: 'Hours to run ads on Thursday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									friday: {
										type: 'object',
										description: 'Hours to run ads on Friday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									saturday: {
										type: 'object',
										description: 'Hours to run ads on Saturday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
									sunday: {
										type: 'object',
										description: 'Hours to run ads on Sunday.',
										properties: {
											hour_of_day: {
												type: 'array',
												description:
													"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
												items: {
													type: 'number',
													description: 'An hour of the day from 0 to 23.',
													minimum: 0,
													maximum: 23,
												},
											},
										},
										required: [],
									},
								},
								required: [],
							},
							pacing_type: {
								type: 'string',
								description:
									'Pacing. Default: `STANDARD`. `ACCELERATED` needs `bid_strategy` `LOWEST_COST_WITH_MAX_BID`, a `bid_micro`, and one of the goals `IMPRESSIONS`, `USES`, `SWIPES`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `STORY_OPENS`.',
								default: '',
								enum: ['', 'STANDARD', 'ACCELERATED'],
							},
							measurement_provider_names: {
								type: 'string',
								description:
									'Approved third-party measurement providers. Auto-tags all ads in the ad squad.',
								default: '',
								enum: ['', 'DOUBLEVERIFY'],
							},
							event_sources: {
								type: 'object',
								description:
									'Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).',
								properties: {
									MOBILE_APP: {
										type: 'array',
										description: 'A list with a single Snap App ID.',
										items: { type: 'string', description: 'A Snap App ID.' },
									},
								},
								required: [],
							},
							skadnetwork_properties: {
								type: 'object',
								description:
									'SKAdNetwork settings. See [SKAdNetwork tracking](https://developers.snap.com/marketing-api/Ads-API/ad-squads#skadnetwork-tracking).',
								properties: {
									enable_skoverlay: {
										type: 'boolean',
										description:
											'Whether the Apple SKOverlay is enabled. Needed for App Install creatives in an ad squad enrolled in SKAdNetwork.',
									},
									ecid_enroll_action: {
										type: 'string',
										description:
											'`DETACH` frees the Apple Campaign ID (pause the ad squad in the same request to withdraw it from SKAdNetwork tracking). `ATTACH` attaches a free Apple Campaign ID again.',
										default: '',
										enum: ['', 'ATTACH', 'DETACH'],
									},
									status: {
										type: 'string',
										description:
											'SKAdNetwork enrollment status. The ad squad attribute table marks it read-only, but when the campaign enforces SKAdNetwork through `mobile_app_properties`, the docs require `ENROLLED` here (error `E2941` otherwise).',
										default: '',
										enum: ['', 'ENROLLED', 'NEVER_ENROLLED', 'WITHDRAWN'],
									},
									ecid_enrollment_status: {
										type: 'string',
										description:
											'Apple Campaign ID status. When the campaign enforces SKAdNetwork through `mobile_app_properties`, the docs require `ATTACHED` here.',
										default: '',
										enum: ['', 'ATTACHED', 'DETACHED'],
									},
								},
								required: [],
							},
							campaign_budget_optimization_properties: {
								type: 'object',
								description:
									'Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).',
								properties: {
									daily_min_spend_micro: {
										type: 'number',
										description:
											'Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).',
									},
									daily_max_spend_micro: {
										type: 'number',
										description:
											'Maximum daily spend. In micro-currency (1.00 = 1000000).',
									},
									lifetime_min_spend_micro: {
										type: 'number',
										description:
											'Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).',
									},
									lifetime_max_spend_micro: {
										type: 'number',
										description:
											'Maximum lifetime spend. In micro-currency (1.00 = 1000000).',
									},
								},
								required: [],
							},
						},
						required: [
							'id',
							'name',
							'status',
							'targeting',
							'bid_strategy',
							'start_time',
						],
					},
				},
				targeting_v2: {
					type: 'string',
					description:
						'Set to `ENABLED` to return `targeting` in the compact style. Affects the response only.',
					default: '',
					enum: ['', 'ENABLED'],
				},
			},
			required: ['campaign_id', 'adsquads'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.',
				},
				request_id: { type: 'string', description: 'Snapchat ID of the request.' },
				adsquads: {
					type: 'array',
					description: 'Ad squad results, one item per ad squad.',
					items: {
						type: 'object',
						description: 'Result for one ad squad.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'Status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'Why this item failed, as `Error code: <code>, message: <message>`. Present only when `sub_request_status` is `ERROR`.',
							},
							adsquad: {
								type: 'object',
								description: 'The ad squad.',
								properties: {
									id: {
										type: 'string',
										description: 'The Snapchat ID of the ad squad.',
									},
									updated_at: {
										type: 'string',
										description: 'When the ad squad was last updated.',
									},
									created_at: {
										type: 'string',
										description: 'When the ad squad was created.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the ad squad. The docs show it only in a response example.',
									},
									created_by_user: {
										type: 'string',
										description:
											'ID of the user who created the ad squad. The docs show it only in a response example.',
									},
									name: { type: 'string', description: 'Ad squad name.' },
									status: {
										type: 'string',
										description:
											'Configured ad squad status. Values: `ACTIVE`, `PAUSED`.',
									},
									effective_status: {
										type: 'string',
										description:
											'Effective status, taking the parent entities into account. Values seen in the docs: `ACTIVE`, `PAUSED`.',
									},
									campaign_id: {
										type: 'string',
										description: 'The Snapchat ID of the parent campaign.',
									},
									type: {
										type: 'string',
										description:
											'Ad squad type. Values: `SNAP_ADS`, `LENS`, `FILTER`.',
									},
									targeting: {
										type: 'object',
										description:
											'Targeting spec of the ad squad. Requests with `targeting_v2=ENABLED` return it in the compact style. When the ad squad has more than 500 targeting criteria, the moved criteria are missing and `separated_types` lists their types. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec).',
										properties: {
											geos: {
												type: 'array',
												description:
													'Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.',
												items: {
													type: 'object',
													description:
														'One geo target. The fields inside one entry are combined with AND.',
													properties: {
														country_code: {
															type: 'string',
															description:
																'ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).',
														},
														region_id: {
															type: 'array',
															description:
																'Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat region or state ID.',
															},
														},
														metro_id: {
															type: 'array',
															description:
																'Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.',
															items: {
																type: 'string',
																description:
																	'A Snapchat metro (DMA) ID.',
															},
														},
														postal_code: {
															type: 'array',
															description:
																'Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.',
															items: {
																type: 'string',
																description:
																	'A postal or zip code.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude this geo target. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											demographics: {
												type: 'array',
												description:
													'Demographic targets (include only). Required when you target more than one country.',
												items: {
													type: 'object',
													description:
														'One demographic target. The fields inside one entry are combined with AND.',
													properties: {
														gender: {
															type: 'string',
															description:
																'Gender to target. Leave it out to target all genders. Values: `MALE`, `FEMALE`, `OTHER`.',
														},
														age_groups: {
															type: 'array',
															description:
																'Predefined age groups to target. Use either age groups or `min_age`/`max_age`. Values: `13-17`, `18-20`, `21-24`, `25-34`, `35+`.',
															items: {
																type: 'string',
																description:
																	'One value from the list above.',
															},
														},
														min_age: {
															type: 'string',
															description:
																'Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads. Returned as a string, for example "18".',
														},
														max_age: {
															type: 'string',
															description:
																'Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string. Returned as a string, for example "18".',
														},
														languages: {
															type: 'array',
															description:
																'Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.',
															items: {
																type: 'string',
																description:
																	'A language ID such as `en` or `es`.',
															},
														},
														advanced_demographics: {
															type: 'array',
															description:
																'Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An advanced demographics ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Demographic targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											devices: {
												type: 'array',
												description:
													'Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.',
												items: {
													type: 'object',
													description:
														'One device target. The fields inside one entry are combined with AND.',
													properties: {
														os_type: {
															type: 'string',
															description:
																'Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`. Values: `iOS`, `ANDROID`, `WEB`.',
														},
														os_version_min: {
															type: 'string',
															description:
																'Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														os_version_max: {
															type: 'string',
															description:
																'Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).',
														},
														connection_type: {
															type: 'string',
															description:
																'Network connection type to target. Values: `WIFI`, `CELL`.',
														},
														carrier_id: {
															type: 'array',
															description:
																'Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.',
															items: {
																type: 'string',
																description: 'A mobile carrier ID.',
															},
														},
														marketing_name: {
															type: 'array',
															description:
																'Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.',
															items: {
																type: 'string',
																description: 'A device make ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Device targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											interests: {
												type: 'array',
												description:
													'Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.',
												items: {
													type: 'object',
													description: 'One interest target.',
													properties: {
														category_id: {
															type: 'array',
															description:
																'Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.',
															items: {
																type: 'string',
																description:
																	'An interest category ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											locations: {
												type: 'array',
												description:
													'Location targets (include only): location categories or point-radius circles.',
												items: {
													type: 'object',
													description: 'One location target.',
													properties: {
														circles: {
															type: 'array',
															description:
																'Point-radius circles to target. Up to 500 circles.',
															items: {
																type: 'object',
																description:
																	'One circle around a point.',
																properties: {
																	latitude: {
																		type: 'number',
																		description:
																			'Latitude in decimal degrees. Required in each circle.',
																	},
																	longitude: {
																		type: 'number',
																		description:
																			'Longitude in decimal degrees. Required in each circle.',
																	},
																	radius: {
																		type: 'number',
																		description:
																			'Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.',
																	},
																	unit: {
																		type: 'string',
																		description:
																			'Unit of `radius`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
																	},
																},
																required: [],
															},
														},
														location_type: {
															type: 'array',
															description:
																'Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.',
															items: {
																type: 'string',
																description:
																	'A location category ID.',
															},
														},
														proximity: {
															type: 'number',
															description:
																'Distance around the selected location categories. Required when you use `location_type`.',
														},
														proximity_unit: {
															type: 'string',
															description:
																'Unit of `proximity`. Required when you use `location_type`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.',
														},
														operation: {
															type: 'string',
															description:
																'Location targets support `INCLUDE` only. Values: `INCLUDE`.',
														},
													},
													required: [],
												},
											},
											segments: {
												type: 'array',
												description:
													'Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.',
												items: {
													type: 'object',
													description: 'One audience segment target.',
													properties: {
														segment_id: {
															type: 'array',
															description:
																'Audience segment IDs of the ad account.',
															items: {
																type: 'string',
																description:
																	'An audience segment ID.',
															},
														},
														operation: {
															type: 'string',
															description:
																'Whether to include or exclude these segments. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											app_install_states: {
												type: 'array',
												description:
													'Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.',
												items: {
													type: 'object',
													description: 'One app install state target.',
													properties: {
														state: {
															type: 'string',
															description:
																'Install state to target. Values: `INSTALLED`, `NOT_INSTALLED`, `ALL`.',
														},
														snap_app_ids: {
															type: 'array',
															description:
																'Snap App IDs the install state applies to.',
															items: {
																type: 'string',
																description: 'A Snap App ID.',
															},
														},
													},
													required: [],
												},
											},
											regulated_content: {
												type: 'boolean',
												description:
													'Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.',
											},
											auto_expansion_options: {
												type: 'object',
												description:
													'Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.',
												properties: {
													interest_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether interest expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													custom_audience_expansion_option: {
														type: 'object',
														description:
															'Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.',
														properties: {
															enabled: {
																type: 'boolean',
																description:
																	'Whether custom audience expansion is on. Default: `true`.',
															},
														},
														required: [],
													},
													demographic_expansion_option: {
														type: 'object',
														description:
															'Demographic expansion settings for Smart targeting.',
														properties: {
															suggested_min_age: {
																type: 'string',
																description:
																	'Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string. Returned as a string, for example "18".',
															},
														},
														required: [],
													},
													auto_expansion_type: {
														type: 'string',
														description:
															'`SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`. Values: `SMART_TARGETING`.',
													},
												},
												required: [],
											},
											enable_targeting_expansion: {
												type: 'boolean',
												description:
													'Deprecated. Replaced by `auto_expansion_options`. Still returned by the API.',
											},
											product_audiences: {
												type: 'array',
												description:
													'Product audiences for Dynamic Product Ads. Responses usually return an empty list. The docs show this key only in examples, with no attribute table.',
												items: {
													type: 'object',
													description:
														'One product audience, as shown in the docs examples.',
													properties: {
														product_set: {
															type: 'string',
															description: 'ID of the product set.',
														},
														event_type: {
															type: 'string',
															description:
																'Event type. Values seen in the docs examples: `PAGE_VIEW`, `ADD_CART`, `PURCHASE`, `VIEW_CONTENT`.',
														},
														retention_seconds: {
															type: 'number',
															description:
																'Look-back window in seconds.',
														},
														operation: {
															type: 'string',
															description:
																'Whether the audience is included or excluded. Values: `INCLUDE`, `EXCLUDE`.',
														},
													},
													required: [],
												},
											},
											separated_types: {
												type: 'array',
												description:
													'Targeting types moved to the separate targeting spec resource because the ad squad has more than 500 targeting criteria, for example `GEO`. When this is set, the moved criteria are not returned here.',
												items: {
													type: 'string',
													description:
														'A targeting type, for example `GEO`.',
												},
											},
										},
										required: [],
									},
									targeting_reach_status: {
										type: 'string',
										description:
											'Whether the targeting reaches enough users. Value seen in the docs: `VALID`.',
									},
									placement: {
										type: 'string',
										description:
											'Deprecated. Legacy placement, replaced by `placement_v2`. Values: `SNAP_ADS`, `USER_STORIES`, `CONTENT`, `DISCOVER_FEED`, `CAMERA`.',
									},
									placement_v2: {
										type: 'object',
										description:
											'Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2).',
										properties: {
											config: {
												type: 'string',
												description:
													'Placement configuration. Required when you send `placement_v2`. Values: `AUTOMATIC`, `CUSTOM`.',
											},
											platforms: {
												type: 'array',
												description:
													'Platforms to place the ads on. Required with `CUSTOM`. Values: `SNAPCHAT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											snapchat_positions: {
												type: 'array',
												description:
													'Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads. Values: `INTERSTITIAL_USER`, `INTERSTITIAL_CONTENT`, `INTERSTITIAL_SPOTLIGHT`, `INSTREAM`, `PUBLIC_STORIES_INSTREAM`, `CHAT_FEED`, `FEED`, `CAMERA`, `POST_CAPTURE_CAROUSEL`, `INSTREAM_SPOTLIGHT`.',
												items: {
													type: 'string',
													description: 'One value from the list above.',
												},
											},
											inclusion: {
												type: 'object',
												description:
													'Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to include. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
													premium_content_bundle_ids: {
														type: 'array',
														description:
															'Premium content bundle IDs for commercials. The docs show this key only in a placement example.',
														items: {
															type: 'string',
															description:
																'A premium content bundle ID.',
														},
													},
												},
												required: [],
											},
											exclusion: {
												type: 'object',
												description:
													'Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.',
												properties: {
													content_types: {
														type: 'array',
														description:
															'Content types to exclude. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.',
														items: {
															type: 'string',
															description:
																'One value from the list above.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									billing_event: {
										type: 'string',
										description: 'Billing event. Values: `IMPRESSION`.',
									},
									bid_micro: {
										type: 'number',
										description:
											'Max bid or target cost in micro-currency (1.00 = 1000000).',
									},
									auto_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									target_bid: {
										type: 'boolean',
										description:
											'Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.',
									},
									bid_strategy: {
										type: 'string',
										description:
											'Bidding strategy. `MIN_ROAS` is deprecated (10 February 2025) and may appear on old ad squads. Values: `AUTO_BID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`, `MIN_ROAS`.',
									},
									roas_value_micro: {
										type: 'number',
										description:
											'Deprecated (10 February 2025, with `MIN_ROAS`). Minimum ROAS in micro-currency.',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'Daily budget in micro-currency (1.00 = 1000000).',
									},
									lifetime_budget_micro: {
										type: 'number',
										description:
											'Lifetime budget in micro-currency (1.00 = 1000000).',
									},
									start_time: {
										type: 'string',
										description: 'When the ad squad starts delivering.',
									},
									end_time: {
										type: 'string',
										description: 'When the ad squad stops delivering.',
									},
									optimization_goal: {
										type: 'string',
										description:
											'Optimization goal. Values: `IMPRESSIONS`, `SWIPES`, `APP_INSTALLS`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `USES`, `STORY_OPENS`, `PIXEL_PAGE_VIEW`, `PIXEL_ADD_TO_CART`, `LANDING_PAGE_VIEW`, `LEAD_FORM_SUBMISSIONS`, `PIXEL_PURCHASE`, `PIXEL_SIGNUP`, `APP_ADD_TO_CART`, `APP_PURCHASE`, `APP_SIGNUP`, `APP_REENGAGE_OPEN`, `APP_REENGAGE_PURCHASE`, `PIXEL_PURCHASE_VO`, `APP_PURCHASE_VO`, `APP_REENGAGE_ADD_TO_CART`, `APP_LEVEL_COMPLETE`, `APP_ACHIEVEMENT_UNLOCKED`, `APP_AD_VIEW`.',
									},
									conversion_window: {
										type: 'string',
										description:
											'Delivery optimization window. Values: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
									},
									pixel_id: {
										type: 'string',
										description: 'The Snapchat ID of the linked Snap Pixel.',
									},
									event_sources: {
										type: 'object',
										description:
											'Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).',
										properties: {
											MOBILE_APP: {
												type: 'array',
												description: 'A list with a single Snap App ID.',
												items: {
													type: 'string',
													description: 'A Snap App ID.',
												},
											},
										},
										required: [],
									},
									delivery_constraint: {
										type: 'string',
										description:
											'Type of delivery. Values: `DAILY_BUDGET`, `LIFETIME_BUDGET`, `REACH_AND_FREQUENCY`.',
									},
									pacing_type: {
										type: 'string',
										description: 'Pacing. Values: `STANDARD`, `ACCELERATED`.',
									},
									creation_state: {
										type: 'string',
										description:
											'Creation state. Value seen in the docs: `PUBLISHED`.',
									},
									delivery_status: {
										type: 'array',
										description:
											'Reasons that affect delivery. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `INVALID_TARGETING_REACH_STATUS`, `INVALID_PENDING_TARGETING_REACH_STATUS`, `INVALID_AD_SQUAD_HAS_NO_ACTIVE_ADS`, `INVALID_AD_SQUAD_WIREOBJECT`, `INVALID_INTERNAL_PLACEMENT`, `INVALID_AD_SQUAD_HAS_UNSUPPORTED_AD_TYPE`, `INVALID_UNSUPPORTED_AD_SQUAD_TYPE`, `INVALID_AD_SQUAD_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_SQUAD_REALTIME_LIFETIME_SPEND`, `INVALID_AD_SQUAD_DAILY_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_DAILY_SPEND`, `INVALID_AD_SQUAD_RESERVED_STATUS_NOT_ACTIVE`, `NOT_DELIVERING_AD_CONTAINS_INVALID_AUDIENCE`, `LEARNING PHASE`.',
										items: {
											type: 'string',
											description: 'One delivery status value.',
										},
									},
									skadnetwork_properties: {
										type: 'object',
										description: 'SKAdNetwork enrollment of the ad squad.',
										properties: {
											status: {
												type: 'string',
												description:
													'SKAdNetwork enrollment status. Values: `ENROLLED`, `NEVER_ENROLLED`, `WITHDRAWN`.',
											},
											enable_skoverlay: {
												type: 'boolean',
												description:
													'Whether the Apple SKOverlay is enabled.',
											},
											ecid_enrollment_status: {
												type: 'string',
												description:
													'Whether an Apple Campaign ID is attached. Values: `ATTACHED`, `DETACHED`.',
											},
										},
										required: [],
									},
									brand_safety_config: {
										type: 'object',
										description:
											'Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.',
										properties: {
											inventory_option: {
												type: 'string',
												description:
													'`LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`. Values: `FULL_INVENTORY`, `LIMITED_INVENTORY`.',
											},
										},
										required: [],
									},
									child_ad_type: {
										type: 'string',
										description:
											'Ad type used in the ad squad. Values: `SNAP_AD`, `LONGFORM_VIDEO`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `LENS_LONGFORM_VIDEO`, `COLLECTION`.',
									},
									forced_view_setting: {
										type: 'string',
										description:
											'Whether the ad squad contains creatives that can serve as a Commercial. Values: `FULL_DURATION`, `SIX_SECONDS`, `NONE`.',
									},
									story_ad_creative_type: {
										type: 'string',
										description:
											'Creative type used in Dynamic Story Ads. Values: `APP_INSTALL`, `WEB_VIEW`, `DEEP_LINK`.',
									},
									measurement_provider_names: {
										type: 'array',
										description:
											'Third-party measurement providers. Values: `DOUBLEVERIFY`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									cap_and_exclusion_config: {
										type: 'object',
										description:
											'Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).',
										properties: {
											frequency_cap_config: {
												type: 'array',
												description: 'Frequency cap rules.',
												items: {
													type: 'object',
													description: 'One frequency cap rule.',
													properties: {
														frequency_cap_count: {
															type: 'number',
															description:
																'Number of times an ad is shown to a user in the interval.',
														},
														frequency_cap_type: {
															type: 'string',
															description:
																'What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`. Values: `IMPRESSIONS`.',
														},
														time_interval: {
															type: 'number',
															description:
																'Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.',
														},
														frequency_cap_interval: {
															type: 'string',
															description:
																'Unit of `time_interval`. Values: `HOURS`, `DAYS`.',
														},
													},
													required: [],
												},
											},
											is_industry_exclusive: {
												type: 'boolean',
												description:
													'Industry exclusivity flag. The docs show it only in a Reach and Frequency response example.',
											},
											is_industry_competitively_separated: {
												type: 'boolean',
												description:
													'Competitive separation flag. The docs show it only in a Reach and Frequency response example.',
											},
										},
										required: [],
									},
									ad_scheduling_config: {
										type: 'object',
										description:
											"Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.",
										properties: {
											monday: {
												type: 'object',
												description: 'Hours to run ads on Monday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											tuesday: {
												type: 'object',
												description: 'Hours to run ads on Tuesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											wednesday: {
												type: 'object',
												description: 'Hours to run ads on Wednesday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											thursday: {
												type: 'object',
												description: 'Hours to run ads on Thursday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											friday: {
												type: 'object',
												description: 'Hours to run ads on Friday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											saturday: {
												type: 'object',
												description: 'Hours to run ads on Saturday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
											sunday: {
												type: 'object',
												description: 'Hours to run ads on Sunday.',
												properties: {
													hour_of_day: {
														type: 'array',
														description:
															"Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.",
														items: {
															type: 'number',
															description:
																'An hour of the day from 0 to 23.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									campaign_budget_optimization_properties: {
										type: 'object',
										description:
											'Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).',
										properties: {
											daily_min_spend_micro: {
												type: 'number',
												description:
													'Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).',
											},
											daily_max_spend_micro: {
												type: 'number',
												description:
													'Maximum daily spend. In micro-currency (1.00 = 1000000).',
											},
											lifetime_min_spend_micro: {
												type: 'number',
												description:
													'Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).',
											},
											lifetime_max_spend_micro: {
												type: 'number',
												description:
													'Maximum lifetime spend. In micro-currency (1.00 = 1000000).',
											},
										},
										required: [],
									},
									included_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.inclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									excluded_content_types: {
										type: 'array',
										description:
											'Deprecated. Replaced by `placement_v2.exclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.',
										items: {
											type: 'string',
											description: 'One value from the list above.',
										},
									},
									reach_and_frequency_status: {
										type: 'string',
										description:
											'Reach and Frequency booking status (beta, allowlisted ad accounts only). Values: `PENDING`, `ACTIVE`, `FAILED`.',
									},
									reach_goal: {
										type: 'number',
										description:
											'Reach goal of a Reach and Frequency booking (beta).',
									},
									impression_goal: {
										type: 'number',
										description:
											'Impression goal of a Reach and Frequency booking (beta).',
									},
									reach_and_frequency_rate_micro: {
										type: 'number',
										description:
											'Reach and Frequency rate in micro-currency (beta). The docs show it only in a response example.',
									},
									delivery_properties_version: {
										type: 'number',
										description:
											'Version number of the delivery properties. The docs show it only in a response example, with no description.',
									},
									deleted: {
										type: 'boolean',
										description:
											'Whether the ad squad is deleted. Returned only when you request `read_deleted_entities`.',
									},
									separated_types: {
										type: 'array',
										description:
											'Targeting types moved to the separate targeting spec resource (more than 500 criteria). The attribute table lists it on the ad squad; the response examples show it inside `targeting`.',
										items: {
											type: 'string',
											description: 'A targeting type, for example `GEO`.',
										},
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-campaign-management',
		appVersion: 1,
		endpointName: 'updateCampaign',
		label: 'Update campaigns',
		description:
			'Replaces one or more campaigns in a Snapchat ad account with the values sent.',
		context:
			'---\nname: updateCampaign\ndescription: Replaces one or more campaigns in a Snapchat ad account with the values sent.\n---\n\n# Update campaigns\n\nCalls `PUT /adaccounts/{ad_account_id}/campaigns` with the body `{"campaigns": [...]}`. Each item is a full campaign object with its `id`.\n\n## Full replace: read first\n\nPUT replaces the whole object. Omitted fields are reset to their defaults. Call getCampaign first and send every current value back with your changes.\n\n- Copy each value from `campaigns[0].campaign` of the getCampaign response into the item, then change only what you need.\n- Leave out the read-only fields (`created_at`, `updated_at`, `delivery_status`, `deleted`, `auto_bid_max_bid_micro`, `creation_state`, `pacing_properties_version`, `objective_v2_properties.is_auto_generated`). This endpoint has no inputs for them.\n\n## Required IDs\n\n- `ad_account_id`: the ad account of the campaigns. Get it from the listAdAccounts endpoint or from the campaign itself.\n- Each item: `id` (from the listCampaigns or getCampaign endpoint) and `ad_account_id` (same value as the path input).\n\n## Batch\n\n- Up to 30 campaigns per request, all in the same ad account.\n- Snapchat returns one `campaigns` item per campaign, with `sub_request_status`, the updated `campaign` and, when that item failed, `sub_request_error_reason`.\n\n## Field rules\n\n- Always required: `id`, `ad_account_id`, `name`, `status`, `start_time`.\n- `pacing_level`, `objective_v2_properties` and `shared_properties` cannot be removed once set: resend them.\n- `shared_properties` is partially mutable: only `target_cost_in_micro` is listed as changeable. Resend the other values unchanged.\n- `daily_budget_micro` and `lifetime_spend_cap_micro`: minimum 20,000,000 (20.00). A lower lifetime cap must be at least 1.1 times the amount already spent.\n- Campaigns with `buy_model` `RESERVED` (Reach & Frequency) generally cannot be modified through the API. Booked Reach & Frequency campaigns cannot be edited.\n\n## Fields this endpoint cannot send\n\nThe docs list these campaign fields, but not as accepted by PUT: `regulations`, `mobile_app_properties`, `product_properties`, `reserved_type`. `objective` is deprecated and `creation_state` is undocumented, so they are not inputs either. The docs do not say whether a PUT without them keeps or resets them. If the campaign has any of them, call getCampaign after the update and check them.\n\n## Transformations\n\nThe `campaigns` list goes through the app\'s `stripEmpty` function. It removes empty values (`null`, empty text, empty lists and objects) inside the items and keeps `false`, `0` and every filled value. One runtime fills omitted inputs with empty values. So you cannot send an explicit empty value. To remove an optional field such as `end_time`, leave it out: the docs say PUT resets omitted fields to their defaults.\n\n## Annotations\n\nDestructive and idempotent: the call overwrites the whole stored campaign, and repeating it with the same values changes nothing more.\n\nDocs: https://developers.snap.com/marketing-api/Ads-API/campaigns#update-a-campaign-put, https://developers.snap.com/marketing-api/Ads-API/campaigns#campaign---editable-attributes, https://developers.snap.com/marketing-api/Ads-API/api-patterns#update-one-or-more-entities\n',
		accounts: { 'snapchat-campaign-management': { scope: ['snapchat-marketing-api'] } },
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
				ad_account_id: {
					type: 'string',
					description:
						'The Snapchat ID of the ad account that owns the campaigns. Get it from the listAdAccounts endpoint.',
				},
				campaigns: {
					type: 'array',
					description:
						'PUT replaces the whole object. Omitted fields are reset to their defaults. Call getCampaign first and send every current value back with your changes. Up to 30 campaigns per request, all in the ad account `ad_account_id`. Snapchat returns one result item per campaign.',
					items: {
						type: 'object',
						description: 'The full campaign object to store.',
						properties: {
							id: {
								type: 'string',
								description:
									'The Snapchat ID of the campaign to update. Get it from the listCampaigns or getCampaign endpoint.',
							},
							ad_account_id: {
								type: 'string',
								description:
									'The Snapchat ID of the ad account. Use the same value as the `ad_account_id` path input.',
							},
							name: {
								type: 'string',
								description: 'The campaign name. Maximum 375 characters.',
								maximum: 375,
							},
							status: {
								type: 'string',
								description: 'The campaign status.',
								enum: ['ACTIVE', 'PAUSED'],
							},
							start_time: {
								type: 'string',
								description: 'When the campaign starts (ISO 8601 date and time).',
							},
							end_time: {
								type: 'string',
								description:
									'When the campaign ends (ISO 8601 date and time). Must be after `start_time`. Send the current value to keep it.',
							},
							daily_budget_micro: {
								type: 'number',
								description:
									'The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000 (see [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values)). The campaign daily budget must be at least 0.25 times the sum of its ad squad budgets. With `pacing_level` `CAMPAIGN`, at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required. Minimum 20,000,000 (20.00) per the editable attributes table. Send the current value to keep it.',
								minimum: 20_000_000,
							},
							lifetime_spend_cap_micro: {
								type: 'number',
								description:
									'The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000. It can be increased or removed; a lower cap must be at least 1.1 times the amount already spent. With `pacing_level` `CAMPAIGN`, at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required. Minimum 20,000,000 (20.00) per the editable attributes table. Send the current value to keep it.',
								minimum: 20_000_000,
							},
							pacing_level: {
								type: 'string',
								description:
									'Where pacing is set. `CAMPAIGN` turns on Smart Budgets: then `shared_properties` is required, `buy_model` must be `AUCTION`, and at least one of `daily_budget_micro` and `lifetime_spend_cap_micro` is required. Cannot be removed once set. Send the current value to keep it.',
								default: '',
								enum: ['', 'AD_SQUAD', 'CAMPAIGN'],
							},
							measurement_spec: {
								type: 'object',
								description:
									'The apps to track for app install and post-install attribution. Needed for campaigns with `APP_INSTALL`, `DEEP_LINK`, `LENS_APP_INSTALL` or `LENS_DEEP_LINK` ads, and `STORY` ads that swipe up to an app install or deep link. Send the current value to keep it.',
								properties: {
									ios_app_id: {
										type: 'string',
										description:
											'The App Store ID of the iOS app, for example `1234`.',
									},
									android_app_url: {
										type: 'string',
										description:
											'The package name of the Android app, for example `com.snapchat.android`. It is a package name, not a web URL.',
									},
								},
								required: [],
							},
							objective_v2_properties: {
								type: 'object',
								description:
									'The campaign objective. It replaces the deprecated `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals the ad squads can use. Cannot be removed once set. Send the current value to keep it.',
								properties: {
									objective_v2_type: {
										type: 'string',
										description: 'The objective type.',
										default: '',
										enum: [
											'',
											'AWARENESS_AND_ENGAGEMENT',
											'SALES',
											'TRAFFIC',
											'APP_PROMOTION',
											'LEADS',
										],
									},
									promotion_type: {
										type: 'string',
										description:
											'The promotion type. `PROMOTE_PLACES` is generally not available to create through the API. The business logic table also names `PROMOTE_STORIES`, which is not an accepted value here.',
										default: '',
										enum: [
											'',
											'PROMOTE_PLACES',
											'PROMOTE_SHOWS',
											'APP_INSTALL',
											'APP_REENGAGEMENT',
										],
									},
								},
								required: [],
							},
							shared_properties: {
								type: 'object',
								description:
									'The Smart Budgets rules that every ad squad in the campaign must mirror. Partially mutable: the editable attributes table lists only `target_cost_in_micro` as changeable, so send the other values unchanged. Cannot be removed once set. Send the current value to keep it.',
								properties: {
									shared_conversion_location: {
										type: 'string',
										description: 'The conversion location.',
										default: '',
										enum: ['', 'APP', 'WEB', 'CALL', 'TEXT', 'LEAD_FORM'],
									},
									shared_conversion_window: {
										type: 'string',
										description:
											'The conversion window every ad squad must use, with `shared_optimization_goal` `PIXEL_PURCHASE`. Valid windows depend on the Pixel.',
										default: '',
										enum: ['', 'SWIPE_28DAY_VIEW_1DAY', 'SWIPE_7DAY'],
									},
									shared_optimization_goal: {
										type: 'string',
										description:
											'The optimization goal every ad squad must use. Required when `shared_properties` is sent.',
										default: '',
										enum: ['', 'IMPRESSIONS', 'PIXEL_PURCHASE'],
									},
									shared_ad_squad_bid_strategy: {
										type: 'string',
										description:
											'The bid strategy every ad squad must use. Required when `shared_properties` is sent. The shared properties table spells the automatic option `AUTOBID`, while the examples and the ad squad `bid_strategy` use `AUTO_BID`; both values are offered. Check `TARGET_COST` eligibility first with the Target Cost check described in the [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#target-cost-check) docs.',
										default: '',
										enum: [
											'',
											'AUTO_BID',
											'AUTOBID',
											'LOWEST_COST_WITH_MAX_BID',
											'TARGET_COST',
										],
									},
									target_cost_in_micro: {
										type: 'number',
										description:
											'The target cost bid shared by all ad squads, in micro-currency.',
									},
									shared_pixel_id: {
										type: 'string',
										description:
											'The Snapchat ID of the Pixel every ad squad must use. The Pixel must be accessible to the ad account. Required when `shared_optimization_goal` is `PIXEL_PURCHASE`.',
									},
								},
								required: [],
							},
							buy_model: {
								type: 'string',
								description:
									'The buy model. Default `AUCTION`. `RESERVED` is for Reach & Frequency campaigns, a beta feature available only to whitelisted ad accounts (see [Reach & Frequency](https://developers.snap.com/marketing-api/Ads-API/reach-and-frequency)). Smart Budgets (`pacing_level` `CAMPAIGN`) need `AUCTION`. Campaigns with `RESERVED` generally cannot be modified through the API. Send the current value to keep it.',
								default: '',
								enum: ['', 'AUCTION', 'RESERVED'],
							},
						},
						required: ['id', 'ad_account_id', 'name', 'status', 'start_time'],
					},
				},
			},
			required: ['ad_account_id', 'campaigns'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				request_status: {
					type: 'string',
					description:
						'The status of the whole request, for example `SUCCESS`. The docs show both `SUCCESS` and `success`, and `ERROR` on failure.',
				},
				request_id: { type: 'string', description: 'The Snapchat ID of this request.' },
				campaigns: {
					type: 'array',
					description: 'One item per campaign.',
					items: {
						type: 'object',
						description: 'The result for one campaign.',
						properties: {
							sub_request_status: {
								type: 'string',
								description:
									'The status of this item, for example `SUCCESS` or `ERROR`.',
							},
							sub_request_error_reason: {
								type: 'string',
								description:
									'The error of this item, in the form `Error code: <code>, message: <message> : [<context>]`. Present only when the item failed.',
							},
							campaign: {
								type: 'object',
								description: 'The campaign.',
								properties: {
									id: {
										type: 'string',
										description:
											'The Snapchat ID of the campaign. Shown in the response examples; the attribute table does not list it.',
									},
									created_at: {
										type: 'string',
										description:
											'When the campaign was created (ISO 8601). Shown in the response examples.',
									},
									updated_at: {
										type: 'string',
										description:
											'When the campaign was last updated (ISO 8601). Shown in the response examples.',
									},
									name: {
										type: 'string',
										description: 'The campaign name. Maximum 375 characters.',
									},
									ad_account_id: {
										type: 'string',
										description:
											'The Snapchat ID of the ad account that owns the campaign.',
									},
									status: {
										type: 'string',
										description:
											'The campaign status. Values: `ACTIVE`, `PAUSED`.',
									},
									start_time: {
										type: 'string',
										description: 'When the campaign starts (ISO 8601).',
									},
									end_time: {
										type: 'string',
										description: 'When the campaign ends (ISO 8601).',
									},
									daily_budget_micro: {
										type: 'number',
										description:
											'The daily spend cap in micro-currency: 1.00 of the ad account currency is 1,000,000. See [Monetary values](https://developers.snap.com/marketing-api/Ads-API/monetary-values).',
									},
									lifetime_spend_cap_micro: {
										type: 'number',
										description:
											'The lifetime spend cap of the campaign in micro-currency: 1.00 of the ad account currency is 1,000,000.',
									},
									measurement_spec: {
										type: 'object',
										description:
											'The apps tracked for app install and post-install attribution on the ads of this campaign.',
										properties: {
											ios_app_id: {
												type: 'string',
												description:
													'The App Store ID of the iOS app, for example `1234`.',
											},
											android_app_url: {
												type: 'string',
												description:
													'The package name of the Android app, for example `com.snapchat.android`.',
											},
										},
										required: [],
									},
									objective: {
										type: 'string',
										description:
											'Deprecated. Replaced by `objective_v2_properties`; Snapchat still returns it and fills it in automatically. Documented values: `BRAND_AWARENESS` (default), `APP_CONVERSION`, `APP_INSTALL`, `CATALOG_SALES`, `ENGAGEMENT`, `LEAD_GENERATION`, `VIDEO_VIEW`, `WEB_CONVERSION`, `PROMOTE_STORIES`, `PROMOTE_PLACES`. Responses can also hold values outside this list, for example `APP_PROMOTION` or `SALES`.',
									},
									objective_v2_properties: {
										type: 'object',
										description:
											'The campaign objective. It replaces `objective` and is used only for the Snap Ads Manager business logic, which decides the optimization goals offered to the ad squads.',
										properties: {
											objective_v2_type: {
												type: 'string',
												description:
													'The objective type. Values: `AWARENESS_AND_ENGAGEMENT`, `SALES`, `TRAFFIC`, `APP_PROMOTION`, `LEADS`.',
											},
											promotion_type: {
												type: 'string',
												description:
													'The promotion type. Values: `PROMOTE_PLACES`, `PROMOTE_SHOWS`, `APP_INSTALL`, `APP_REENGAGEMENT`.',
											},
											is_auto_generated: {
												type: 'boolean',
												description:
													'Whether Snapchat filled in `objective_v2_properties` automatically from the old `objective` value. Shown only in the response examples; the docs do not describe it.',
											},
										},
										required: [],
									},
									buy_model: {
										type: 'string',
										description:
											'The buy model. Values: `AUCTION` (default), `RESERVED` (Reach & Frequency campaigns).',
									},
									reserved_type: {
										type: 'string',
										description:
											'The reserved buy type, used only for Reach & Frequency campaigns. Value: `REACH_AND_FREQUENCY`.',
									},
									regulations: {
										type: 'object',
										description: 'The regulation settings of the campaign.',
										properties: {
											restricted_delivery_signals: {
												type: 'boolean',
												description:
													'Whether the campaign runs housing, credit or employment (HCE) ads.',
											},
											candidate_ballot_information: {
												type: 'string',
												description:
													'Candidate or ballot information for political ads.',
											},
										},
										required: [],
									},
									delivery_status: {
										type: 'array',
										description:
											'The delivery status codes of the campaign. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Common codes: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`. Campaign codes: `INVALID_CAMPAIGN_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_CAMPAIGN_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_REALTIME_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_CAMPAIGN_DAILY_SPEND`, `NO_VALID_AD_SQUAD`, `INVALID_RF_FOR_RESERVED_BUY`, `INVALID_UNKNOWN_FORECAST_ERROR`, `INVALID_CAMPAIGN_HAS_NO_ACTIVE_AD_SQUAD`, `INVALID_TEST_ACCOUNT`. The response examples also show `DELIVERING` and `INVALID_UNKNOWN`, so the list is not closed.',
										items: {
											type: 'string',
											description: 'A delivery status code.',
										},
									},
									mobile_app_properties: {
										type: 'object',
										description:
											'The app install configuration that applies to every ad squad in the campaign, including SKAdNetwork enrollment.',
										properties: {
											app_optimization_type: {
												type: 'string',
												description:
													'The attribution and optimization logic. Values: `SKAN`, `UNIFIED`, `UNIFIED_WITH_SKAN_MEASURE`.',
											},
											skad_network_status: {
												type: 'string',
												description:
													'The SKAdNetwork enrollment. Values: `ENROLLED`, `NOT_ENROLLED`.',
											},
											mobile_app_id: {
												type: 'string',
												description: 'The Snap App ID of the mobile app.',
											},
										},
										required: [],
									},
									shared_properties: {
										type: 'object',
										description:
											'The Smart Budgets rules that every ad squad in the campaign must mirror.',
										properties: {
											shared_conversion_location: {
												type: 'string',
												description:
													'The conversion location. Values: `APP`, `WEB`, `CALL`, `TEXT`, `LEAD_FORM`.',
											},
											shared_conversion_window: {
												type: 'string',
												description:
													'The conversion window every ad squad must use. Values in the docs: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.',
											},
											shared_optimization_goal: {
												type: 'string',
												description:
													'The optimization goal every ad squad must use. Values in the docs: `IMPRESSIONS`, `PIXEL_PURCHASE`.',
											},
											shared_ad_squad_bid_strategy: {
												type: 'string',
												description:
													'The bid strategy every ad squad must use. The shared properties table lists `AUTOBID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`; the response examples return `AUTO_BID`.',
											},
											target_cost_in_micro: {
												type: 'number',
												description:
													'The target cost bid shared by all ad squads, in micro-currency.',
											},
											shared_pixel_id: {
												type: 'string',
												description:
													'The Snapchat ID of the Pixel every ad squad must use.',
											},
										},
										required: [],
									},
									deleted: {
										type: 'boolean',
										description:
											'`true` when the campaign is deleted. Returned only when the request sets `read_deleted_entities`.',
									},
									product_properties: {
										type: 'object',
										description:
											'The Dynamic Product Ads settings of the campaign. See [Dynamic Product Ads](https://developers.snap.com/marketing-api/Ads-API/dynamic-product-ads#create-the-campaign).',
										properties: {
											catalog_id: {
												type: 'string',
												description:
													'The Snapchat ID of the product catalog attached to the campaign.',
											},
										},
										required: [],
									},
									pacing_level: {
										type: 'string',
										description:
											'Where pacing is set. Values: `AD_SQUAD`, `CAMPAIGN` (Smart Budgets).',
									},
									auto_bid_max_bid_micro: {
										type: 'number',
										description:
											'Read-only. Set automatically with Smart Budgets: the highest bid of the ad squads in the campaign, in micro-currency.',
									},
									creation_state: {
										type: 'string',
										description:
											'The creation state of the campaign, for example `PUBLISHED`. Shown only in the examples; the docs give no description or value list.',
									},
									pacing_properties_version: {
										type: 'number',
										description:
											'The version number of the pacing properties, for example `0`. Shown only in the examples; the docs give no description.',
									},
									created_by_app_id: {
										type: 'string',
										description:
											'ID of the app that created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									created_by_user: {
										type: 'string',
										description:
											'The user who created the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_app_id: {
										type: 'string',
										description:
											'ID of the app that last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
									last_updated_by_user: {
										type: 'string',
										description:
											'The user who last updated the campaign. Not listed in the Snapchat docs; returned by the API in update responses.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
	},
];
