// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateAdSquadInput = {
	/**
	 * The Snapchat ID of the campaign that owns the ad squads. Get it from the listCampaigns endpoint or from the ad squad itself.
	 */
	campaign_id: string;
	/**
	 * PUT replaces the whole object. Omitted fields are reset to their defaults. Call getAdSquad first and send every current value back with your changes. Up to 30 ad squads per request, all in the campaign `campaign_id`. Snapchat returns one result item per ad squad. Read each ad squad with `return_placement_v2` set to `true` and send `placement_v2` back, or Snapchat returns error `E2025`.
	 *
	 * Items: The full ad squad object to store.
	 */
	adsquads: {
		/**
		 * The Snapchat ID of the ad squad to replace.
		 */
		id: string;
		/**
		 * The Snapchat ID of the parent campaign. Must be the same as the `campaign_id` path input. Immutable after creation: send the current value.
		 */
		campaign_id?: string;
		/**
		 * Ad squad name. Maximum 375 characters.
		 */
		name: string;
		/**
		 * Ad squad type. Immutable after creation: send the current value.
		 */
		type?: '' | 'SNAP_ADS' | 'LENS' | 'FILTER';
		/**
		 * Ad squad status.
		 */
		status: 'ACTIVE' | 'PAUSED';
		/**
		 * Targeting spec of the ad squad. `geos` is required. Fields inside one object are combined with AND, objects in the same list with OR; `EXCLUDE` entries always apply last. Snapchat accepts the expanded style (one criterion per entry), the compact style (several IDs in one list per operation) or a mix. An ad squad with more than 500 targeting criteria keeps them in a separate targeting spec resource; its targeting cannot be changed through the ad squad. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec) and [Example targeting specs](https://developers.snap.com/marketing-api/Ads-API/example-targeting-specs).
		 */
		targeting: {
			/**
			 * Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.
			 *
			 * Items: One geo target. The fields inside one entry are combined with AND.
			 */
			geos: {
				/**
				 * ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).
				 */
				country_code?: string;
				/**
				 * Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.
				 *
				 * Items: A Snapchat region or state ID.
				 */
				region_id?: string[];
				/**
				 * Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.
				 *
				 * Items: A Snapchat metro (DMA) ID.
				 */
				metro_id?: string[];
				/**
				 * Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.
				 *
				 * Items: A postal or zip code.
				 */
				postal_code?: string[];
				/**
				 * Whether to include or exclude this geo target.
				 */
				operation?: '' | 'INCLUDE' | 'EXCLUDE';
			}[];
			/**
			 * Demographic targets (include only). Required when you target more than one country.
			 *
			 * Items: One demographic target. The fields inside one entry are combined with AND.
			 */
			demographics?: {
				/**
				 * Gender to target. Leave it out to target all genders.
				 */
				gender?: '' | 'MALE' | 'FEMALE' | 'OTHER';
				/**
				 * Predefined age groups to target. Use either age groups or `min_age`/`max_age`.
				 */
				age_groups?: '' | '13-17' | '18-20' | '21-24' | '25-34' | '35+';
				/**
				 * Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads.
				 */
				min_age?: number;
				/**
				 * Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string.
				 */
				max_age?: number;
				/**
				 * Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.
				 *
				 * Items: A language ID such as `en` or `es`.
				 */
				languages?: string[];
				/**
				 * Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.
				 *
				 * Items: An advanced demographics ID.
				 */
				advanced_demographics?: string[];
				/**
				 * Demographic targets support `INCLUDE` only.
				 */
				operation?: '' | 'INCLUDE';
			}[];
			/**
			 * Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.
			 *
			 * Items: One device target. The fields inside one entry are combined with AND.
			 */
			devices?: {
				/**
				 * Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`.
				 */
				os_type?: '' | 'iOS' | 'ANDROID' | 'WEB';
				/**
				 * Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).
				 */
				os_version_min?: string;
				/**
				 * Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).
				 */
				os_version_max?: string;
				/**
				 * Network connection type to target.
				 */
				connection_type?: '' | 'WIFI' | 'CELL';
				/**
				 * Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.
				 *
				 * Items: A mobile carrier ID.
				 */
				carrier_id?: string[];
				/**
				 * Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.
				 *
				 * Items: A device make ID.
				 */
				marketing_name?: string[];
				/**
				 * Device targets support `INCLUDE` only.
				 */
				operation?: '' | 'INCLUDE';
			}[];
			/**
			 * Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.
			 *
			 * Items: One interest target.
			 */
			interests?: {
				/**
				 * Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.
				 *
				 * Items: An interest category ID.
				 */
				category_id?: string[];
				/**
				 * Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only.
				 */
				operation?: '' | 'INCLUDE' | 'EXCLUDE';
			}[];
			/**
			 * Location targets (include only): location categories or point-radius circles.
			 *
			 * Items: One location target.
			 */
			locations?: {
				/**
				 * Point-radius circles to target. Up to 500 circles.
				 *
				 * Items: One circle around a point.
				 */
				circles?: {
					/**
					 * Latitude in decimal degrees. Required in each circle.
					 */
					latitude?: number;
					/**
					 * Longitude in decimal degrees. Required in each circle.
					 */
					longitude?: number;
					/**
					 * Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.
					 */
					radius?: number;
					/**
					 * Unit of `radius`. Default: `METERS`.
					 */
					unit?: '' | 'METERS' | 'KILOMETERS' | 'FEET' | 'MILES';
				}[];
				/**
				 * Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.
				 *
				 * Items: A location category ID.
				 */
				location_type?: string[];
				/**
				 * Distance around the selected location categories. Required when you use `location_type`.
				 */
				proximity?: number;
				/**
				 * Unit of `proximity`. Required when you use `location_type`. Default: `METERS`.
				 */
				proximity_unit?: '' | 'METERS' | 'KILOMETERS' | 'FEET' | 'MILES';
				/**
				 * Location targets support `INCLUDE` only.
				 */
				operation?: '' | 'INCLUDE';
			}[];
			/**
			 * Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.
			 *
			 * Items: One audience segment target.
			 */
			segments?: {
				/**
				 * Audience segment IDs of the ad account.
				 *
				 * Items: An audience segment ID.
				 */
				segment_id?: string[];
				/**
				 * Whether to include or exclude these segments.
				 */
				operation?: '' | 'INCLUDE' | 'EXCLUDE';
			}[];
			/**
			 * Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.
			 *
			 * Items: One app install state target.
			 */
			app_install_states?: {
				/**
				 * Install state to target.
				 */
				state?: '' | 'INSTALLED' | 'NOT_INSTALLED' | 'ALL';
				/**
				 * Snap App IDs the install state applies to.
				 *
				 * Items: A Snap App ID.
				 */
				snap_app_ids?: string[];
			}[];
			/**
			 * Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.
			 */
			regulated_content?: boolean;
			/**
			 * Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.
			 */
			auto_expansion_options?: {
				/**
				 * Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.
				 */
				interest_expansion_option?: {
					/**
					 * Whether interest expansion is on. Default: `true`.
					 */
					enabled?: boolean;
				};
				/**
				 * Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.
				 */
				custom_audience_expansion_option?: {
					/**
					 * Whether custom audience expansion is on. Default: `true`.
					 */
					enabled?: boolean;
				};
				/**
				 * Demographic expansion settings for Smart targeting.
				 */
				demographic_expansion_option?: {
					/**
					 * Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string.
					 */
					suggested_min_age?: number;
				};
				/**
				 * `SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`.
				 */
				auto_expansion_type?: '' | 'SMART_TARGETING';
			};
		};
		/**
		 * Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2). Read the ad squad with the getAdSquad endpoint with `return_placement_v2` set to `true` and send its `placement_v2` back (changed or not). Without it, Snapchat rejects the update with error `E2025` ("AdSquad was created with placement v2").
		 */
		placement_v2?: {
			/**
			 * Placement configuration. Required when you send `placement_v2`.
			 */
			config?: '' | 'AUTOMATIC' | 'CUSTOM';
			/**
			 * Platforms to place the ads on. Required with `CUSTOM`.
			 */
			platforms?: '' | 'SNAPCHAT';
			/**
			 * Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads.
			 */
			snapchat_positions?:
				| ''
				| 'INTERSTITIAL_USER'
				| 'INTERSTITIAL_CONTENT'
				| 'INTERSTITIAL_SPOTLIGHT'
				| 'INSTREAM'
				| 'PUBLIC_STORIES_INSTREAM'
				| 'CHAT_FEED'
				| 'FEED'
				| 'CAMERA'
				| 'POST_CAPTURE_CAROUSEL'
				| 'INSTREAM_SPOTLIGHT';
			/**
			 * Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.
			 */
			inclusion?: {
				/**
				 * Content types to include.
				 */
				content_types?:
					| ''
					| 'NEWS'
					| 'ENTERTAINMENT'
					| 'SCIENCE_TECHNOLOGY'
					| 'BEAUTY_FASHION'
					| 'MENS_LIFESTYLE'
					| 'WOMENS_LIFESTYLE'
					| 'GAMING'
					| 'GENERAL_LIFESTYLE'
					| 'FOOD'
					| 'SPORTS'
					| 'YOUNG_BOLD';
			};
			/**
			 * Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.
			 */
			exclusion?: {
				/**
				 * Content types to exclude.
				 */
				content_types?:
					| ''
					| 'NEWS'
					| 'ENTERTAINMENT'
					| 'SCIENCE_TECHNOLOGY'
					| 'BEAUTY_FASHION'
					| 'MENS_LIFESTYLE'
					| 'WOMENS_LIFESTYLE'
					| 'GAMING'
					| 'GENERAL_LIFESTYLE'
					| 'FOOD'
					| 'SPORTS'
					| 'YOUNG_BOLD';
			};
		};
		/**
		 * Billing event. Always `IMPRESSION`, whatever the optimization goal. Immutable after creation for auction ad squads.
		 */
		billing_event?: '' | 'IMPRESSION';
		/**
		 * Bidding strategy. `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST` need `bid_micro`. `TARGET_COST` is not available with SKAdNetwork. The deprecated `MIN_ROAS` strategy is not offered. See [Bid strategy](https://developers.snap.com/marketing-api/Ads-API/ad-squads#bid-strategy).
		 */
		bid_strategy: 'AUTO_BID' | 'LOWEST_COST_WITH_MAX_BID' | 'TARGET_COST';
		/**
		 * Max bid or target cost in micro-currency (1.00 = 1000000). Required for `LOWEST_COST_WITH_MAX_BID` and `TARGET_COST`, optional for `AUTO_BID`. Minimum 10000; the maximum depends on the ad account currency (for example 5000000000 for USD and EUR). For `IMPRESSIONS` it is a CPM cap; for other goals it is a target that can be exceeded.
		 */
		bid_micro?: number;
		/**
		 * Daily budget in micro-currency (1.00 = 1000000). Minimum 5000000. Send exactly one of `daily_budget_micro` and `lifetime_budget_micro`.
		 */
		daily_budget_micro?: number;
		/**
		 * Lifetime budget in micro-currency (1.00 = 1000000). Send exactly one of `daily_budget_micro` and `lifetime_budget_micro`. Required instead of the daily budget when you use `ad_scheduling_config`.
		 */
		lifetime_budget_micro?: number;
		/**
		 * Type of delivery. Use `DAILY_BUDGET` with `daily_budget_micro` and `LIFETIME_BUDGET` with `lifetime_budget_micro`. The Reach and Frequency value (beta, allowlisted) is not offered.
		 */
		delivery_constraint?: '' | 'DAILY_BUDGET' | 'LIFETIME_BUDGET';
		/**
		 * When the ad squad starts delivering. A new value must be the current time or later.
		 */
		start_time: string;
		/**
		 * When the ad squad stops delivering. Must be after `start_time`.
		 */
		end_time?: string;
		/**
		 * Goal the delivery optimizes for. It also changes how `bid_micro` is read. `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE` need `app_install_states` targeting. Not every goal is available for every campaign objective, ad type or pixel/app; check the eligibility endpoints. The attribute table lists 16 values; the other 8 come from the optimization goal, campaign objective and Smart Audience tables. See [Squad optimization goals](https://developers.snap.com/marketing-api/Ads-API/ad-squads#squad-optimization-goals). Immutable after creation: send the current value.
		 */
		optimization_goal?:
			| ''
			| 'IMPRESSIONS'
			| 'SWIPES'
			| 'APP_INSTALLS'
			| 'VIDEO_VIEWS'
			| 'VIDEO_VIEWS_15_SEC'
			| 'USES'
			| 'STORY_OPENS'
			| 'PIXEL_PAGE_VIEW'
			| 'PIXEL_ADD_TO_CART'
			| 'LANDING_PAGE_VIEW'
			| 'LEAD_FORM_SUBMISSIONS'
			| 'PIXEL_PURCHASE'
			| 'PIXEL_SIGNUP'
			| 'APP_ADD_TO_CART'
			| 'APP_PURCHASE'
			| 'APP_SIGNUP'
			| 'APP_REENGAGE_OPEN'
			| 'APP_REENGAGE_PURCHASE'
			| 'PIXEL_PURCHASE_VO'
			| 'APP_PURCHASE_VO'
			| 'APP_REENGAGE_ADD_TO_CART'
			| 'APP_LEVEL_COMPLETE'
			| 'APP_ACHIEVEMENT_UNLOCKED'
			| 'APP_AD_VIEW';
		/**
		 * Delivery optimization window. If it is left out on creation, it is set to `SWIPE_28DAY_VIEW_1DAY` and the response has the warning `CONVERSION_WINDOW_NULL_AUTO_SET`.
		 */
		conversion_window?: '' | 'SWIPE_28DAY_VIEW_1DAY' | 'SWIPE_7DAY';
		/**
		 * The Snapchat ID of the Snap Pixel linked to the ad squad.
		 */
		pixel_id?: string;
		/**
		 * Ad type used in the ad squad. If not set, it is set when the first ad is added; after that it cannot be changed.
		 */
		child_ad_type?:
			| ''
			| 'SNAP_AD'
			| 'LONGFORM_VIDEO'
			| 'APP_INSTALL'
			| 'REMOTE_WEBPAGE'
			| 'DEEP_LINK'
			| 'STORY'
			| 'AD_TO_LENS'
			| 'AD_TO_CALL'
			| 'AD_TO_MESSAGE'
			| 'FILTER'
			| 'LENS'
			| 'LENS_WEB_VIEW'
			| 'LENS_APP_INSTALL'
			| 'LENS_DEEP_LINK'
			| 'LENS_LONGFORM_VIDEO'
			| 'COLLECTION';
		/**
		 * Whether the ad squad contains creatives that can serve as a Commercial.
		 */
		forced_view_setting?: '' | 'FULL_DURATION' | 'SIX_SECONDS' | 'NONE';
		/**
		 * Creative type used in Dynamic Story Ads. Required when you use Dynamic Story Ads.
		 */
		story_ad_creative_type?: '' | 'APP_INSTALL' | 'WEB_VIEW' | 'DEEP_LINK';
		/**
		 * Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.
		 */
		brand_safety_config?: {
			/**
			 * `LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`.
			 */
			inventory_option?: '' | 'FULL_INVENTORY' | 'LIMITED_INVENTORY';
		};
		/**
		 * Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).
		 */
		cap_and_exclusion_config?: {
			/**
			 * Frequency cap rules.
			 *
			 * Items: One frequency cap rule.
			 */
			frequency_cap_config?: {
				/**
				 * Number of times an ad is shown to a user in the interval.
				 */
				frequency_cap_count?: number;
				/**
				 * What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`.
				 */
				frequency_cap_type?: '' | 'IMPRESSIONS';
				/**
				 * Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.
				 */
				time_interval?: number;
				/**
				 * Unit of `time_interval`.
				 */
				frequency_cap_interval?: '' | 'HOURS' | 'DAYS';
			}[];
		};
		/**
		 * Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.
		 */
		ad_scheduling_config?: {
			/**
			 * Hours to run ads on Monday.
			 */
			monday?: {
				/**
				 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
				 *
				 * Items: An hour of the day from 0 to 23.
				 */
				hour_of_day?: number[];
			};
			/**
			 * Hours to run ads on Tuesday.
			 */
			tuesday?: {
				/**
				 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
				 *
				 * Items: An hour of the day from 0 to 23.
				 */
				hour_of_day?: number[];
			};
			/**
			 * Hours to run ads on Wednesday.
			 */
			wednesday?: {
				/**
				 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
				 *
				 * Items: An hour of the day from 0 to 23.
				 */
				hour_of_day?: number[];
			};
			/**
			 * Hours to run ads on Thursday.
			 */
			thursday?: {
				/**
				 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
				 *
				 * Items: An hour of the day from 0 to 23.
				 */
				hour_of_day?: number[];
			};
			/**
			 * Hours to run ads on Friday.
			 */
			friday?: {
				/**
				 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
				 *
				 * Items: An hour of the day from 0 to 23.
				 */
				hour_of_day?: number[];
			};
			/**
			 * Hours to run ads on Saturday.
			 */
			saturday?: {
				/**
				 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
				 *
				 * Items: An hour of the day from 0 to 23.
				 */
				hour_of_day?: number[];
			};
			/**
			 * Hours to run ads on Sunday.
			 */
			sunday?: {
				/**
				 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
				 *
				 * Items: An hour of the day from 0 to 23.
				 */
				hour_of_day?: number[];
			};
		};
		/**
		 * Pacing. Default: `STANDARD`. `ACCELERATED` needs `bid_strategy` `LOWEST_COST_WITH_MAX_BID`, a `bid_micro`, and one of the goals `IMPRESSIONS`, `USES`, `SWIPES`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `STORY_OPENS`.
		 */
		pacing_type?: '' | 'STANDARD' | 'ACCELERATED';
		/**
		 * Approved third-party measurement providers. Auto-tags all ads in the ad squad.
		 */
		measurement_provider_names?: '' | 'DOUBLEVERIFY';
		/**
		 * Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).
		 */
		event_sources?: {
			/**
			 * A list with a single Snap App ID.
			 *
			 * Items: A Snap App ID.
			 */
			MOBILE_APP?: string[];
		};
		/**
		 * SKAdNetwork settings. See [SKAdNetwork tracking](https://developers.snap.com/marketing-api/Ads-API/ad-squads#skadnetwork-tracking).
		 */
		skadnetwork_properties?: {
			/**
			 * Whether the Apple SKOverlay is enabled. Needed for App Install creatives in an ad squad enrolled in SKAdNetwork.
			 */
			enable_skoverlay?: boolean;
			/**
			 * `DETACH` frees the Apple Campaign ID (pause the ad squad in the same request to withdraw it from SKAdNetwork tracking). `ATTACH` attaches a free Apple Campaign ID again.
			 */
			ecid_enroll_action?: '' | 'ATTACH' | 'DETACH';
			/**
			 * SKAdNetwork enrollment status. The ad squad attribute table marks it read-only, but when the campaign enforces SKAdNetwork through `mobile_app_properties`, the docs require `ENROLLED` here (error `E2941` otherwise).
			 */
			status?: '' | 'ENROLLED' | 'NEVER_ENROLLED' | 'WITHDRAWN';
			/**
			 * Apple Campaign ID status. When the campaign enforces SKAdNetwork through `mobile_app_properties`, the docs require `ATTACHED` here.
			 */
			ecid_enrollment_status?: '' | 'ATTACHED' | 'DETACHED';
		};
		/**
		 * Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).
		 */
		campaign_budget_optimization_properties?: {
			/**
			 * Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).
			 */
			daily_min_spend_micro?: number;
			/**
			 * Maximum daily spend. In micro-currency (1.00 = 1000000).
			 */
			daily_max_spend_micro?: number;
			/**
			 * Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).
			 */
			lifetime_min_spend_micro?: number;
			/**
			 * Maximum lifetime spend. In micro-currency (1.00 = 1000000).
			 */
			lifetime_max_spend_micro?: number;
		};
	}[];
	/**
	 * Set to `ENABLED` to return `targeting` in the compact style. Affects the response only.
	 */
	targeting_v2?: '' | 'ENABLED';
};

export type UpdateAdSquadOutput = {
	/**
	 * Status of the whole request, for example `SUCCESS` or `ERROR`. The docs examples also use lowercase values.
	 */
	request_status?: string;
	/**
	 * Snapchat ID of the request.
	 */
	request_id?: string;
	/**
	 * Ad squad results, one item per ad squad.
	 *
	 * Items: Result for one ad squad.
	 */
	adsquads?: {
		/**
		 * Status of this item, for example `SUCCESS` or `ERROR`.
		 */
		sub_request_status?: string;
		/**
		 * Why this item failed, as `Error code: <code>, message: <message>`. Present only when `sub_request_status` is `ERROR`.
		 */
		sub_request_error_reason?: string;
		/**
		 * The ad squad.
		 */
		adsquad?: {
			/**
			 * The Snapchat ID of the ad squad.
			 */
			id?: string;
			/**
			 * When the ad squad was last updated.
			 */
			updated_at?: string;
			/**
			 * When the ad squad was created.
			 */
			created_at?: string;
			/**
			 * ID of the app that created the ad squad. The docs show it only in a response example.
			 */
			created_by_app_id?: string;
			/**
			 * ID of the user who created the ad squad. The docs show it only in a response example.
			 */
			created_by_user?: string;
			/**
			 * Ad squad name.
			 */
			name?: string;
			/**
			 * Configured ad squad status. Values: `ACTIVE`, `PAUSED`.
			 */
			status?: string;
			/**
			 * Effective status, taking the parent entities into account. Values seen in the docs: `ACTIVE`, `PAUSED`.
			 */
			effective_status?: string;
			/**
			 * The Snapchat ID of the parent campaign.
			 */
			campaign_id?: string;
			/**
			 * Ad squad type. Values: `SNAP_ADS`, `LENS`, `FILTER`.
			 */
			type?: string;
			/**
			 * Targeting spec of the ad squad. Requests with `targeting_v2=ENABLED` return it in the compact style. When the ad squad has more than 500 targeting criteria, the moved criteria are missing and `separated_types` lists their types. See [Targeting](https://developers.snap.com/marketing-api/Ads-API/targeting#targeting-spec).
			 */
			targeting?: {
				/**
				 * Geo targets, required in requests. Each country needs its own entry; targeting more than one country also needs a `demographics` entry with a single `languages` value. Entries in this list are combined with OR, except `EXCLUDE` entries, which always apply last.
				 *
				 * Items: One geo target. The fields inside one entry are combined with AND.
				 */
				geos?: {
					/**
					 * ISO 3166-1 alpha-2 country code in lowercase, for example `us`. Required in each entry. Snapchat uses `uk` for the United Kingdom. Get the codes from the country targeting options (`GET /targeting/geo/country`).
					 */
					country_code?: string;
					/**
					 * Region or state IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/region`.
					 *
					 * Items: A Snapchat region or state ID.
					 */
					region_id?: string[];
					/**
					 * Metro (DMA) IDs to target in this country. Get them from `GET /targeting/geo/{country_code}/metro`.
					 *
					 * Items: A Snapchat metro (DMA) ID.
					 */
					metro_id?: string[];
					/**
					 * Postal or zip codes to target in this country. Get them from `GET /targeting/geo/{country_code}/postal_code`.
					 *
					 * Items: A postal or zip code.
					 */
					postal_code?: string[];
					/**
					 * Whether to include or exclude this geo target. Values: `INCLUDE`, `EXCLUDE`.
					 */
					operation?: string;
				}[];
				/**
				 * Demographic targets (include only). Required when you target more than one country.
				 *
				 * Items: One demographic target. The fields inside one entry are combined with AND.
				 */
				demographics?: {
					/**
					 * Gender to target. Leave it out to target all genders. Values: `MALE`, `FEMALE`, `OTHER`.
					 */
					gender?: string;
					/**
					 * Predefined age groups to target. Use either age groups or `min_age`/`max_age`. Values: `13-17`, `18-20`, `21-24`, `25-34`, `35+`.
					 *
					 * Items: One value from the list above.
					 */
					age_groups?: string[];
					/**
					 * Minimum age targeted, an integer from 13 to 35. If you leave it out, the minimum age is 13. The docs examples also send it as a string (for example `"18"`), and responses return it as a string. The value `35+` is deprecated but may appear on existing ad squads. Returned as a string, for example "18".
					 */
					min_age?: string;
					/**
					 * Maximum age targeted, an integer from 13 to 55. Leave it out for no maximum. Responses may return it as a string. Returned as a string, for example "18".
					 */
					max_age?: string;
					/**
					 * Language IDs to target, for example `en`. Get them from `GET /targeting/demographics/languages`.
					 *
					 * Items: A language ID such as `en` or `es`.
					 */
					languages?: string[];
					/**
					 * Advanced demographics IDs, for example `DMG_4`. Get them from `GET /targeting/demographics/advanced_demographics`. Deprecated: Oracle Datalogix (`DLXD_*`) IDs were removed on 27 September 2024.
					 *
					 * Items: An advanced demographics ID.
					 */
					advanced_demographics?: string[];
					/**
					 * Demographic targets support `INCLUDE` only. Values: `INCLUDE`.
					 */
					operation?: string;
				}[];
				/**
				 * Device targets (include only). With no device targeting, ads can also serve on Snapchat for web when the other conditions are met.
				 *
				 * Items: One device target. The fields inside one entry are combined with AND.
				 */
				devices?: {
					/**
					 * Operating system to target. `WEB` must be combined with `iOS` or `ANDROID`. Values: `iOS`, `ANDROID`, `WEB`.
					 */
					os_type?: string;
					/**
					 * Minimum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).
					 */
					os_version_min?: string;
					/**
					 * Maximum OS version name, for example `10.3.2`. Get the names from `GET /targeting/device/{os_type}/os_version` (`iOS` or `ANDROID`).
					 */
					os_version_max?: string;
					/**
					 * Network connection type to target. Values: `WIFI`, `CELL`.
					 */
					connection_type?: string;
					/**
					 * Mobile carrier IDs, for example `US_ATT`. Get them from `GET /targeting/device/carrier`.
					 *
					 * Items: A mobile carrier ID.
					 */
					carrier_id?: string[];
					/**
					 * Device make IDs, for example `Apple/iPhone 7 Plus/`. A parent value such as `Apple/` includes all its devices. Get them from `GET /targeting/device/marketing_name`.
					 *
					 * Items: A device make ID.
					 */
					marketing_name?: string[];
					/**
					 * Device targets support `INCLUDE` only. Values: `INCLUDE`.
					 */
					operation?: string;
				}[];
				/**
				 * Interest targets: Snap Lifestyle Categories (`SLC_*`), Snap visitation (`VAC_*`), shopper (`SHP_*`), Nielsen (`NLN_*`) and Placed visitation (`PLC_*`) segments.
				 *
				 * Items: One interest target.
				 */
				interests?: {
					/**
					 * Interest category IDs, for example `SLC_1`. Get them from the interest targeting options endpoints. Deprecated: Oracle Datalogix IDs (`DLXS_*`, `DLXC_*`, `DLXP_*`) stopped working on 27 September 2024.
					 *
					 * Items: An interest category ID.
					 */
					category_id?: string[];
					/**
					 * Whether to include or exclude these categories. `EXCLUDE` works for Snap Lifestyle Categories only; the other interest types support `INCLUDE` only. Values: `INCLUDE`, `EXCLUDE`.
					 */
					operation?: string;
				}[];
				/**
				 * Location targets (include only): location categories or point-radius circles.
				 *
				 * Items: One location target.
				 */
				locations?: {
					/**
					 * Point-radius circles to target. Up to 500 circles.
					 *
					 * Items: One circle around a point.
					 */
					circles?: {
						/**
						 * Latitude in decimal degrees. Required in each circle.
						 */
						latitude?: number;
						/**
						 * Longitude in decimal degrees. Required in each circle.
						 */
						longitude?: number;
						/**
						 * Radius of the circle, in the unit given by `unit`. Required in each circle. In meters it must be from 96 to 100000.
						 */
						radius?: number;
						/**
						 * Unit of `radius`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.
						 */
						unit?: string;
					}[];
					/**
					 * Location category IDs, for example `LOI_15004`. Get them from `GET /targeting/location/categories_loi`. When you use categories, `proximity` and `proximity_unit` are required.
					 *
					 * Items: A location category ID.
					 */
					location_type?: string[];
					/**
					 * Distance around the selected location categories. Required when you use `location_type`.
					 */
					proximity?: number;
					/**
					 * Unit of `proximity`. Required when you use `location_type`. Default: `METERS`. Values: `METERS`, `KILOMETERS`, `FEET`, `MILES`.
					 */
					proximity_unit?: string;
					/**
					 * Location targets support `INCLUDE` only. Values: `INCLUDE`.
					 */
					operation?: string;
				}[];
				/**
				 * Audience segment targets: Customer List, Pixel custom audiences, mobile audiences, engagement and lookalike audiences.
				 *
				 * Items: One audience segment target.
				 */
				segments?: {
					/**
					 * Audience segment IDs of the ad account.
					 *
					 * Items: An audience segment ID.
					 */
					segment_id?: string[];
					/**
					 * Whether to include or exclude these segments. Values: `INCLUDE`, `EXCLUDE`.
					 */
					operation?: string;
				}[];
				/**
				 * Targets users by whether they have your app installed. Requires `event_sources` with the same Snap App ID. Required for the optimization goals `APP_REENGAGE_OPEN` and `APP_REENGAGE_PURCHASE`.
				 *
				 * Items: One app install state target.
				 */
				app_install_states?: {
					/**
					 * Install state to target. Values: `INSTALLED`, `NOT_INSTALLED`, `ALL`.
					 */
					state?: string;
					/**
					 * Snap App IDs the install state applies to.
					 *
					 * Items: A Snap App ID.
					 */
					snap_app_ids?: string[];
				}[];
				/**
				 * Set to `true` for regulated content such as alcohol or red band movie trailers. Default: `false`. Some docs examples send it as the string `"false"`.
				 */
				regulated_content?: boolean;
				/**
				 * Lets Snapchat expand the targeting. Interest and custom audience expansion are on by default when an ad squad is created. Campaigns for housing, credit or employment must have auto-expansion turned off.
				 */
				auto_expansion_options?: {
					/**
					 * Expands targeting based on interest targeting. Required when you send `auto_expansion_options`.
					 */
					interest_expansion_option?: {
						/**
						 * Whether interest expansion is on. Default: `true`.
						 */
						enabled?: boolean;
					};
					/**
					 * Expands targeting based on the selected custom audiences. Required when you send `auto_expansion_options`.
					 */
					custom_audience_expansion_option?: {
						/**
						 * Whether custom audience expansion is on. Default: `true`.
						 */
						enabled?: boolean;
					};
					/**
					 * Demographic expansion settings for Smart targeting.
					 */
					demographic_expansion_option?: {
						/**
						 * Suggested minimum age, an integer from 13 to 55. Expansion may go below this age but never below `min_age`. The docs example sends it as a string. Returned as a string, for example "18".
						 */
						suggested_min_age?: string;
					};
					/**
					 * `SMART_TARGETING` expands on gender and beyond `max_age`. It needs both interest and custom audience expansion turned on. Not available for the optimization goals `IMPRESSIONS`, `STORY_OPENS`, `SWIPES`, `USES`, `VIDEO_VIEWS` and `VIDEO_VIEWS_15_SEC`. Values: `SMART_TARGETING`.
					 */
					auto_expansion_type?: string;
				};
				/**
				 * Deprecated. Replaced by `auto_expansion_options`. Still returned by the API.
				 */
				enable_targeting_expansion?: boolean;
				/**
				 * Product audiences for Dynamic Product Ads. Responses usually return an empty list. The docs show this key only in examples, with no attribute table.
				 *
				 * Items: One product audience, as shown in the docs examples.
				 */
				product_audiences?: {
					/**
					 * ID of the product set.
					 */
					product_set?: string;
					/**
					 * Event type. Values seen in the docs examples: `PAGE_VIEW`, `ADD_CART`, `PURCHASE`, `VIEW_CONTENT`.
					 */
					event_type?: string;
					/**
					 * Look-back window in seconds.
					 */
					retention_seconds?: number;
					/**
					 * Whether the audience is included or excluded. Values: `INCLUDE`, `EXCLUDE`.
					 */
					operation?: string;
				}[];
				/**
				 * Targeting types moved to the separate targeting spec resource because the ad squad has more than 500 targeting criteria, for example `GEO`. When this is set, the moved criteria are not returned here.
				 *
				 * Items: A targeting type, for example `GEO`.
				 */
				separated_types?: string[];
			};
			/**
			 * Whether the targeting reaches enough users. Value seen in the docs: `VALID`.
			 */
			targeting_reach_status?: string;
			/**
			 * Deprecated. Legacy placement, replaced by `placement_v2`. Values: `SNAP_ADS`, `USER_STORIES`, `CONTENT`, `DISCOVER_FEED`, `CAMERA`.
			 */
			placement?: string;
			/**
			 * Where the ads run. With `AUTOMATIC`, send no other placement fields. With `CUSTOM`, `platforms` must have a value and `snapchat_positions` must not be empty. See [Placement V2](https://developers.snap.com/marketing-api/Ads-API/ad-squads#placement-v2).
			 */
			placement_v2?: {
				/**
				 * Placement configuration. Required when you send `placement_v2`. Values: `AUTOMATIC`, `CUSTOM`.
				 */
				config?: string;
				/**
				 * Platforms to place the ads on. Required with `CUSTOM`. Values: `SNAPCHAT`.
				 *
				 * Items: One value from the list above.
				 */
				platforms?: string[];
				/**
				 * Positions where the ads run. Required with `CUSTOM`. `CHAT_FEED` and `INTERSTITIAL_SPOTLIGHT` cannot be the only position. `INTERSTITIAL_SPOTLIGHT` will be merged into `INTERSTITIAL_CONTENT` on 15 February 2027: from then on new ad squads that send it are mapped to `INTERSTITIAL_CONTENT` with a deprecation warning. `CAMERA` and `POST_CAPTURE_CAROUSEL` are for `LENS` ad squads; the other positions are for `SNAP_ADS` ad squads. Values: `INTERSTITIAL_USER`, `INTERSTITIAL_CONTENT`, `INTERSTITIAL_SPOTLIGHT`, `INSTREAM`, `PUBLIC_STORIES_INSTREAM`, `CHAT_FEED`, `FEED`, `CAMERA`, `POST_CAPTURE_CAROUSEL`, `INSTREAM_SPOTLIGHT`.
				 *
				 * Items: One value from the list above.
				 */
				snapchat_positions?: string[];
				/**
				 * Content types to include. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `exclusion`.
				 */
				inclusion?: {
					/**
					 * Content types to include. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.
					 *
					 * Items: One value from the list above.
					 */
					content_types?: string[];
					/**
					 * Premium content bundle IDs for commercials. The docs show this key only in a placement example.
					 *
					 * Items: A premium content bundle ID.
					 */
					premium_content_bundle_ids?: string[];
				};
				/**
				 * Content types to exclude. Only for `SNAP_ADS` ad squads whose positions include `INSTREAM`. Cannot overlap with `inclusion`.
				 */
				exclusion?: {
					/**
					 * Content types to exclude. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`.
					 *
					 * Items: One value from the list above.
					 */
					content_types?: string[];
				};
			};
			/**
			 * Billing event. Values: `IMPRESSION`.
			 */
			billing_event?: string;
			/**
			 * Max bid or target cost in micro-currency (1.00 = 1000000).
			 */
			bid_micro?: number;
			/**
			 * Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.
			 */
			auto_bid?: boolean;
			/**
			 * Deprecated. Replaced by `bid_strategy`. Still returned; do not send it back in an update.
			 */
			target_bid?: boolean;
			/**
			 * Bidding strategy. `MIN_ROAS` is deprecated (10 February 2025) and may appear on old ad squads. Values: `AUTO_BID`, `LOWEST_COST_WITH_MAX_BID`, `TARGET_COST`, `MIN_ROAS`.
			 */
			bid_strategy?: string;
			/**
			 * Deprecated (10 February 2025, with `MIN_ROAS`). Minimum ROAS in micro-currency.
			 */
			roas_value_micro?: number;
			/**
			 * Daily budget in micro-currency (1.00 = 1000000).
			 */
			daily_budget_micro?: number;
			/**
			 * Lifetime budget in micro-currency (1.00 = 1000000).
			 */
			lifetime_budget_micro?: number;
			/**
			 * When the ad squad starts delivering.
			 */
			start_time?: string;
			/**
			 * When the ad squad stops delivering.
			 */
			end_time?: string;
			/**
			 * Optimization goal. Values: `IMPRESSIONS`, `SWIPES`, `APP_INSTALLS`, `VIDEO_VIEWS`, `VIDEO_VIEWS_15_SEC`, `USES`, `STORY_OPENS`, `PIXEL_PAGE_VIEW`, `PIXEL_ADD_TO_CART`, `LANDING_PAGE_VIEW`, `LEAD_FORM_SUBMISSIONS`, `PIXEL_PURCHASE`, `PIXEL_SIGNUP`, `APP_ADD_TO_CART`, `APP_PURCHASE`, `APP_SIGNUP`, `APP_REENGAGE_OPEN`, `APP_REENGAGE_PURCHASE`, `PIXEL_PURCHASE_VO`, `APP_PURCHASE_VO`, `APP_REENGAGE_ADD_TO_CART`, `APP_LEVEL_COMPLETE`, `APP_ACHIEVEMENT_UNLOCKED`, `APP_AD_VIEW`.
			 */
			optimization_goal?: string;
			/**
			 * Delivery optimization window. Values: `SWIPE_28DAY_VIEW_1DAY`, `SWIPE_7DAY`.
			 */
			conversion_window?: string;
			/**
			 * The Snapchat ID of the linked Snap Pixel.
			 */
			pixel_id?: string;
			/**
			 * Snap App ID linked to the ad squad, as an object with the key `MOBILE_APP`. Required for SKAdNetwork enrollment and for app install state targeting. Used with the optimization goals `APP_REENGAGE_OPEN` / `APP_REENGAGE_PURCHASE` and with Dynamic Product Ads (`APP_INSTALL` / `DEEP_LINK`). See [Event sources](https://developers.snap.com/marketing-api/Ads-API/ad-squads#event-sources).
			 */
			event_sources?: {
				/**
				 * A list with a single Snap App ID.
				 *
				 * Items: A Snap App ID.
				 */
				MOBILE_APP?: string[];
			};
			/**
			 * Type of delivery. Values: `DAILY_BUDGET`, `LIFETIME_BUDGET`, `REACH_AND_FREQUENCY`.
			 */
			delivery_constraint?: string;
			/**
			 * Pacing. Values: `STANDARD`, `ACCELERATED`.
			 */
			pacing_type?: string;
			/**
			 * Creation state. Value seen in the docs: `PUBLISHED`.
			 */
			creation_state?: string;
			/**
			 * Reasons that affect delivery. See [Delivery status](https://developers.snap.com/marketing-api/Ads-API/delivery-status). Values: `PENDING`, `VALID`, `INVALID_NOT_ACTIVE`, `INVALID_NOT_EFFECTIVE_ACTIVE`, `INVALID_START_TIME`, `INVALID_END_TIME`, `INVALID_EFFECTIVE_START_TIME`, `INVALID_EFFECTIVE_END_TIME`, `INVALID_EFFECTIVE_DELETED`, `INVALID_EFFECTIVE_INVALID`, `INVALID_START_TIME_AFTER_END_TIME`, `INVALID_TARGETING_REACH_STATUS`, `INVALID_PENDING_TARGETING_REACH_STATUS`, `INVALID_AD_SQUAD_HAS_NO_ACTIVE_ADS`, `INVALID_AD_SQUAD_WIREOBJECT`, `INVALID_INTERNAL_PLACEMENT`, `INVALID_AD_SQUAD_HAS_UNSUPPORTED_AD_TYPE`, `INVALID_UNSUPPORTED_AD_SQUAD_TYPE`, `INVALID_AD_SQUAD_LIFETIME_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_FINALIZED_LIFETIME_SPEND`, `INVALID_OVER_BUDGET_AD_SQUAD_REALTIME_LIFETIME_SPEND`, `INVALID_AD_SQUAD_DAILY_SPEND_CAP`, `INVALID_OVER_BUDGET_AD_SQUAD_DAILY_SPEND`, `INVALID_AD_SQUAD_RESERVED_STATUS_NOT_ACTIVE`, `NOT_DELIVERING_AD_CONTAINS_INVALID_AUDIENCE`, `LEARNING PHASE`.
			 *
			 * Items: One delivery status value.
			 */
			delivery_status?: string[];
			/**
			 * SKAdNetwork enrollment of the ad squad.
			 */
			skadnetwork_properties?: {
				/**
				 * SKAdNetwork enrollment status. Values: `ENROLLED`, `NEVER_ENROLLED`, `WITHDRAWN`.
				 */
				status?: string;
				/**
				 * Whether the Apple SKOverlay is enabled.
				 */
				enable_skoverlay?: boolean;
				/**
				 * Whether an Apple Campaign ID is attached. Values: `ATTACHED`, `DETACHED`.
				 */
				ecid_enrollment_status?: string;
			};
			/**
			 * Brand safety inventory filter. If it is not set at creation, the ad squad behaves as `FULL_INVENTORY`.
			 */
			brand_safety_config?: {
				/**
				 * `LIMITED_INVENTORY` shows ads only near content that passed extra moderation. It works only with automatic placement or the positions `PUBLIC_STORIES_INSTREAM`, `INTERSTITIAL_CONTENT` and `INTERSTITIAL_SPOTLIGHT`. Values: `FULL_INVENTORY`, `LIMITED_INVENTORY`.
				 */
				inventory_option?: string;
			};
			/**
			 * Ad type used in the ad squad. Values: `SNAP_AD`, `LONGFORM_VIDEO`, `APP_INSTALL`, `REMOTE_WEBPAGE`, `DEEP_LINK`, `STORY`, `AD_TO_LENS`, `AD_TO_CALL`, `AD_TO_MESSAGE`, `FILTER`, `LENS`, `LENS_WEB_VIEW`, `LENS_APP_INSTALL`, `LENS_DEEP_LINK`, `LENS_LONGFORM_VIDEO`, `COLLECTION`.
			 */
			child_ad_type?: string;
			/**
			 * Whether the ad squad contains creatives that can serve as a Commercial. Values: `FULL_DURATION`, `SIX_SECONDS`, `NONE`.
			 */
			forced_view_setting?: string;
			/**
			 * Creative type used in Dynamic Story Ads. Values: `APP_INSTALL`, `WEB_VIEW`, `DEEP_LINK`.
			 */
			story_ad_creative_type?: string;
			/**
			 * Third-party measurement providers. Values: `DOUBLEVERIFY`.
			 *
			 * Items: One value from the list above.
			 */
			measurement_provider_names?: string[];
			/**
			 * Frequency cap spec. In an auction campaign, an ad squad with this set cannot use multi-format delivery: all its ads must have the same ad type. See [Frequency cap spec](https://developers.snap.com/marketing-api/Ads-API/ad-squads#frequency-cap-spec).
			 */
			cap_and_exclusion_config?: {
				/**
				 * Frequency cap rules.
				 *
				 * Items: One frequency cap rule.
				 */
				frequency_cap_config?: {
					/**
					 * Number of times an ad is shown to a user in the interval.
					 */
					frequency_cap_count?: number;
					/**
					 * What the cap counts. The docs also say that frequency capping is allowed for the optimization goals `IMPRESSIONS`, `SWIPES`, `VIDEO_VIEWS_15_SEC`, `VIDEO_VIEWS`, `STORY_OPENS` and `USES`. Values: `IMPRESSIONS`.
					 */
					frequency_cap_type?: string;
					/**
					 * Interval in which the cap applies; the count resets at the end of it. Maximum 30 days or 720 hours.
					 */
					time_interval?: number;
					/**
					 * Unit of `time_interval`. Values: `HOURS`, `DAYS`.
					 */
					frequency_cap_interval?: string;
				}[];
				/**
				 * Industry exclusivity flag. The docs show it only in a Reach and Frequency response example.
				 */
				is_industry_exclusive?: boolean;
				/**
				 * Competitive separation flag. The docs show it only in a Reach and Frequency response example.
				 */
				is_industry_competitively_separated?: boolean;
			};
			/**
			 * Days of the week and hours when the ads run. Requires `lifetime_budget_micro` instead of `daily_budget_micro`, must not conflict with the flight dates, and needs at least 1 hour on each selected day. Hours use the user's time zone. Days you leave out get no delivery.
			 */
			ad_scheduling_config?: {
				/**
				 * Hours to run ads on Monday.
				 */
				monday?: {
					/**
					 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
					 *
					 * Items: An hour of the day from 0 to 23.
					 */
					hour_of_day?: number[];
				};
				/**
				 * Hours to run ads on Tuesday.
				 */
				tuesday?: {
					/**
					 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
					 *
					 * Items: An hour of the day from 0 to 23.
					 */
					hour_of_day?: number[];
				};
				/**
				 * Hours to run ads on Wednesday.
				 */
				wednesday?: {
					/**
					 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
					 *
					 * Items: An hour of the day from 0 to 23.
					 */
					hour_of_day?: number[];
				};
				/**
				 * Hours to run ads on Thursday.
				 */
				thursday?: {
					/**
					 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
					 *
					 * Items: An hour of the day from 0 to 23.
					 */
					hour_of_day?: number[];
				};
				/**
				 * Hours to run ads on Friday.
				 */
				friday?: {
					/**
					 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
					 *
					 * Items: An hour of the day from 0 to 23.
					 */
					hour_of_day?: number[];
				};
				/**
				 * Hours to run ads on Saturday.
				 */
				saturday?: {
					/**
					 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
					 *
					 * Items: An hour of the day from 0 to 23.
					 */
					hour_of_day?: number[];
				};
				/**
				 * Hours to run ads on Sunday.
				 */
				sunday?: {
					/**
					 * Hours of the day (0 to 23) when ads run, in the user's time zone. Several ranges per day are allowed.
					 *
					 * Items: An hour of the day from 0 to 23.
					 */
					hour_of_day?: number[];
				};
			};
			/**
			 * Spend limits for this ad squad. Only for campaigns that use Smart Budgets. Do not mix daily and lifetime values. See [Smart Budgets](https://developers.snap.com/marketing-api/Ads-API/campaigns#smart-budgets).
			 */
			campaign_budget_optimization_properties?: {
				/**
				 * Minimum daily spend. Must not exceed 90% of the campaign daily budget. In micro-currency (1.00 = 1000000).
				 */
				daily_min_spend_micro?: number;
				/**
				 * Maximum daily spend. In micro-currency (1.00 = 1000000).
				 */
				daily_max_spend_micro?: number;
				/**
				 * Minimum lifetime spend. Must not exceed 90% of the campaign lifetime spend cap. In micro-currency (1.00 = 1000000).
				 */
				lifetime_min_spend_micro?: number;
				/**
				 * Maximum lifetime spend. In micro-currency (1.00 = 1000000).
				 */
				lifetime_max_spend_micro?: number;
			};
			/**
			 * Deprecated. Replaced by `placement_v2.inclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.
			 *
			 * Items: One value from the list above.
			 */
			included_content_types?: string[];
			/**
			 * Deprecated. Replaced by `placement_v2.exclusion`. Values: `NEWS`, `ENTERTAINMENT`, `SCIENCE_TECHNOLOGY`, `BEAUTY_FASHION`, `MENS_LIFESTYLE`, `WOMENS_LIFESTYLE`, `GAMING`, `GENERAL_LIFESTYLE`, `FOOD`, `SPORTS`, `YOUNG_BOLD`, `OFFICIAL_STORIES`.
			 *
			 * Items: One value from the list above.
			 */
			excluded_content_types?: string[];
			/**
			 * Reach and Frequency booking status (beta, allowlisted ad accounts only). Values: `PENDING`, `ACTIVE`, `FAILED`.
			 */
			reach_and_frequency_status?: string;
			/**
			 * Reach goal of a Reach and Frequency booking (beta).
			 */
			reach_goal?: number;
			/**
			 * Impression goal of a Reach and Frequency booking (beta).
			 */
			impression_goal?: number;
			/**
			 * Reach and Frequency rate in micro-currency (beta). The docs show it only in a response example.
			 */
			reach_and_frequency_rate_micro?: number;
			/**
			 * Version number of the delivery properties. The docs show it only in a response example, with no description.
			 */
			delivery_properties_version?: number;
			/**
			 * Whether the ad squad is deleted. Returned only when you request `read_deleted_entities`.
			 */
			deleted?: boolean;
			/**
			 * Targeting types moved to the separate targeting spec resource (more than 500 criteria). The attribute table lists it on the ad squad; the response examples show it inside `targeting`.
			 *
			 * Items: A targeting type, for example `GEO`.
			 */
			separated_types?: string[];
			/**
			 * ID of the app that last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			last_updated_by_app_id?: string;
			/**
			 * The user who last updated the ad squad. Not listed in the Snapchat docs; returned by the API in update responses.
			 */
			last_updated_by_user?: string;
		};
	}[];
};

/**
 * Update ad squads
 * Replaces one or more ad squads in a Snapchat campaign with the values sent.
 */
export async function updateAdSquad(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateAdSquadInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateAdSquadOutput>> {
	const response = await this.endpointCaller<UpdateAdSquadOutput>(
		{
			appName: 'snapchat-campaign-management',
			appVersion: 1,
			endpointName: 'updateAdSquad',
		},
		payload,
	);
	return response;
}
