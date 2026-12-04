// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateCampaignsInput = {
	/**
	 * Required. The ID of the customer whose campaigns are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on individual campaigns. Each operation sets exactly one of `create`, `update`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.
	 */
	operations: {
		/**
		 * Create operation: a new campaign without `resourceName`. Union field `operation`: set only one of `create`, `update`, `remove`.
		 */
		create?: {
			/**
			 * Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customerId}/campaigns/{campaignId}`.
			 */
			resourceName?: string;
			/**
			 * The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.
			 */
			name?: string;
			/**
			 * The status of the campaign. When a new campaign is added, the status defaults to ENABLED.
			 */
			status?: '' | 'ENABLED' | 'PAUSED' | 'REMOVED';
			/**
			 * The ad serving optimization status of the campaign.
			 */
			adServingOptimizationStatus?:
				| ''
				| 'OPTIMIZE'
				| 'CONVERSION_OPTIMIZE'
				| 'ROTATE'
				| 'ROTATE_INDEFINITELY'
				| 'UNAVAILABLE';
			/**
			 * Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.
			 */
			advertisingChannelType?:
				| ''
				| 'SEARCH'
				| 'DISPLAY'
				| 'SHOPPING'
				| 'HOTEL'
				| 'VIDEO'
				| 'MULTI_CHANNEL'
				| 'LOCAL'
				| 'SMART'
				| 'PERFORMANCE_MAX'
				| 'LOCAL_SERVICES'
				| 'TRAVEL'
				| 'DEMAND_GEN';
			/**
			 * Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.
			 */
			advertisingChannelSubType?:
				| ''
				| 'SEARCH_MOBILE_APP'
				| 'DISPLAY_MOBILE_APP'
				| 'SEARCH_EXPRESS'
				| 'DISPLAY_EXPRESS'
				| 'SHOPPING_SMART_ADS'
				| 'DISPLAY_GMAIL_AD'
				| 'DISPLAY_SMART_CAMPAIGN'
				| 'VIDEO_ACTION'
				| 'VIDEO_NON_SKIPPABLE'
				| 'APP_CAMPAIGN'
				| 'APP_CAMPAIGN_FOR_ENGAGEMENT'
				| 'LOCAL_CAMPAIGN'
				| 'SHOPPING_COMPARISON_LISTING_ADS'
				| 'SMART_CAMPAIGN'
				| 'VIDEO_SEQUENCE'
				| 'APP_CAMPAIGN_FOR_PRE_REGISTRATION'
				| 'VIDEO_REACH_TARGET_FREQUENCY'
				| 'TRAVEL_ACTIVITIES'
				| 'YOUTUBE_AUDIO';
			/**
			 * The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.
			 */
			trackingUrlTemplate?: string;
			/**
			 * The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.
			 */
			urlCustomParameters?: {
				/**
				 * The key matching the parameter tag name.
				 */
				key?: string;
				/**
				 * The value to be substituted.
				 */
				value?: string;
			}[];
			/**
			 * The Local Services Campaign related settings.
			 */
			localServicesCampaignSettings?: {
				/**
				 * Categorical level bids associated with MANUAL_CPA bidding strategy.
				 */
				categoryBids?: {
					/**
					 * Category for which the bid will be associated with. For example, xcat:serviceAreaBusinessPlumber.
					 */
					categoryId?: string;
					/**
					 * Manual CPA bid for the category. Bid must be greater than the reserve price associated for that category. Value is in micros and in the advertiser's currency.
					 */
					manualCpaBidMicros?: number;
					/**
					 * Target CPA bid for the category. Value is in micros and in the advertiser's currency.
					 */
					targetCpaBidMicros?: number;
				}[];
			};
			/**
			 * Settings for Travel campaign.
			 */
			travelCampaignSettings?: {
				/**
				 * Immutable. The Travel account ID associated with the Travel campaign.
				 */
				travelAccountId?: number;
			};
			/**
			 * Settings for Demand Gen campaign.
			 */
			demandGenCampaignSettings?: {
				/**
				 * Immutable. Specifies whether this campaign uses upgraded targeting options. When this field is set to `true`, you can use location and language targeting at the ad group level as opposed to the standard campaign-level targeting. This field defaults to `true`, and can only be set when creating a campaign.
				 */
				upgradedTargeting?: boolean;
			};
			/**
			 * Settings for Video campaign.
			 */
			videoCampaignSettings?: {
				/**
				 * Container for video ads sequencing definition.
				 */
				videoAdSequence?: {
					/**
					 * The list of sequence steps and data associated with them.
					 */
					steps?: {
						/**
						 * The ID of this sequence step.
						 */
						videoAdSequenceStepId?: number;
						/**
						 * The ID of the Asset for this step. The asset must be type YOUTUBE_VIDEO.
						 */
						assetId?: number;
						/**
						 * The ad group type for this step (denoting the video format).
						 */
						adGroupType?:
							| ''
							| 'SEARCH_STANDARD'
							| 'DISPLAY_STANDARD'
							| 'SHOPPING_PRODUCT_ADS'
							| 'HOTEL_ADS'
							| 'SHOPPING_SMART_ADS'
							| 'VIDEO_BUMPER'
							| 'VIDEO_TRUE_VIEW_IN_STREAM'
							| 'VIDEO_TRUE_VIEW_IN_DISPLAY'
							| 'VIDEO_NON_SKIPPABLE_IN_STREAM'
							| 'SEARCH_DYNAMIC_ADS'
							| 'SHOPPING_COMPARISON_LISTING_ADS'
							| 'PROMOTED_HOTEL_ADS'
							| 'VIDEO_RESPONSIVE'
							| 'VIDEO_EFFICIENT_REACH'
							| 'SMART_CAMPAIGN_ADS'
							| 'TRAVEL_ADS'
							| 'YOUTUBE_AUDIO';
						/**
						 * The ID of the previous step. This field is required for all steps except the first one. It must point to a step that appears in the step definition list before this step.
						 */
						previousStepId?: number;
						/**
						 * Type of interaction *on the previous step* required in order for the user to advance to this step. As with the previous step ID, it's required for every step except for the first one.
						 */
						previousStepInteractionType?:
							| ''
							| 'PAID_VIEW'
							| 'SKIP'
							| 'IMPRESSION'
							| 'ENGAGED_IMPRESSION';
					}[];
					/**
					 * Users are eligible to repeat sequence after this period. Defaults to WEEK if not specified.
					 */
					minimumDuration?: '' | 'WEEK' | 'MONTH';
				};
				/**
				 * Ad category self-disclosure for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.
				 */
				reservationAdCategorySelfDisclosure?: {
					/**
					 * The campaign is expected to contain gambling-related ads.
					 */
					gambling?: boolean;
					/**
					 * The campaign is expected to contain alcohol-related ads.
					 */
					alcohol?: boolean;
					/**
					 * The campaign is expected to contain politics-related ads.
					 */
					politics?: boolean;
				};
				/**
				 * Inventory control for video responsive ads in reach campaigns. Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.
				 */
				videoAdInventoryControl?: {
					/**
					 * Determine if video responsive ads can be used for in-stream video ads.
					 */
					allowInStream?: boolean;
					/**
					 * Determine if video responsive ads can be used for in-feed video ads.
					 */
					allowInFeed?: boolean;
					/**
					 * Determine if video responsive ads can be used as shorts format.
					 */
					allowShorts?: boolean;
					/**
					 * Determine if video responsive ads can be used for non-skippable in-stream ads. This is only available for campaigns that allow mixing of non-skippable with other formats (Video reach campaign with Target Frequency bidding strategy goal).
					 */
					allowNonSkippableInStream?: boolean;
				};
				/**
				 * Format-restricting control enabling usage of video responsive ads in format defined Video campaigns (for example, non-skippable). Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.
				 */
				videoAdFormatControl?: {
					/**
					 * All contained responsive ads are expected to respect this restriction.
					 */
					formatRestriction?: '' | 'NON_SKIPPABLE_IN_STREAM';
					/**
					 * Restrictions for non-skippable format.
					 */
					nonSkippableInStreamRestrictions?: {
						/**
						 * The minimum allowed duration for non-skippable ads.
						 */
						minDuration?:
							| ''
							| 'MIN_DURATION_FIVE_SECONDS'
							| 'MIN_DURATION_SEVEN_SECONDS'
							| 'MIN_DURATION_SIXTEEN_SECONDS'
							| 'MIN_DURATION_THIRTY_ONE_SECONDS';
						/**
						 * The maximum allowed duration for non-skippable ads.
						 */
						maxDuration?:
							| ''
							| 'MAX_DURATION_FIFTEEN_SECONDS'
							| 'MAX_DURATION_THIRTY_SECONDS'
							| 'MAX_DURATION_SIXTY_SECONDS';
					};
				};
			};
			/**
			 * Settings for Performance Max campaign.
			 */
			pmaxCampaignSettings?: {
				/**
				 * Overrides of brand targeting for various ad types.
				 */
				brandTargetingOverrides?: {
					/**
					 * If true, brand exclusions are ignored for Shopping ads.
					 */
					ignoreExclusionsForShoppingAds?: boolean;
				};
				/**
				 * The Local Services Campaign related settings. Only updates are available for existing Local Services Pmax campaigns.
				 */
				localServicesPmaxCampaignSettings?: {
					/**
					 * Whether to use navigational query filter.
					 */
					navigationalQueryLeadsEnabled?: boolean;
					/**
					 * Founding year of the business.
					 */
					foundingYear?: number;
					/**
					 * Immutable. Country code of the Local Services Ad. Set once during Ad Creation and used to determine verification requirements and validate location criterion selection; upper-case, two-letter codes as defined by ISO-3166.
					 */
					countryCode?: string;
					/**
					 * List of phone numbers associated with the provider.
					 */
					phoneNumbers?: {
						/**
						 * The phone number.
						 */
						phoneNumber?: string;
						/**
						 * Upper-case, two-letter codes as defined by ISO-3166.
						 */
						countryCode?: string;
						/**
						 * The type of the phone number.
						 */
						phoneNumberType?:
							| ''
							| 'DESTINATION_PHONE_NUMBER_FOR_ADS'
							| 'DESTINATION_PHONE_NUMBER_FOR_SMS_ONLY'
							| 'DESTINATION_PHONE_NUMBER_FOR_WHATSAPP_ONLY';
					}[];
				};
			};
			/**
			 * Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.
			 */
			realTimeBiddingSetting?: {
				/**
				 * Whether the campaign is opted in to real-time bidding.
				 */
				optIn?: boolean;
			};
			/**
			 * The network settings for the campaign.
			 */
			networkSettings?: {
				/**
				 * Whether ads will be served with google.com search results.
				 */
				targetGoogleSearch?: boolean;
				/**
				 * Whether ads will be served on sites in the Google Search Partners Network (requires `targetGoogleSearch` to also be `true`).
				 */
				targetSearchNetwork?: boolean;
				/**
				 * Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.
				 */
				targetContentNetwork?: boolean;
				/**
				 * Whether ads will be served on the partner network. This is available only to some select partner accounts. Unless you have been instructed to use this field, it likely does not apply to your account. This does not control whether ads will be served on Google Search Partners Network; use `targetSearchNetwork` for that instead.
				 */
				targetPartnerSearchNetwork?: boolean;
				/**
				 * Whether ads will be served on YouTube.
				 */
				targetYoutube?: boolean;
				/**
				 * Whether ads will be served on the Google TV network.
				 */
				targetGoogleTvNetwork?: boolean;
			};
			/**
			 * The hotel setting for the campaign.
			 */
			hotelSetting?: {
				/**
				 * The linked Hotel Center account.
				 */
				hotelCenterId?: number;
				/**
				 * Disable the optional hotel setting. This field is currently supported only for Demand Gen campaigns.
				 */
				disableHotelSetting?: boolean;
			};
			/**
			 * The setting for controlling Dynamic Search Ads (DSA).
			 */
			dynamicSearchAdsSetting?: {
				/**
				 * Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".
				 */
				domainName?: string;
				/**
				 * Required. The language code specifying the language of the domain, for example, "en".
				 */
				languageCode?: string;
				/**
				 * Whether the campaign uses advertiser supplied URLs exclusively.
				 */
				useSuppliedUrlsOnly?: boolean;
			};
			/**
			 * The setting for controlling Shopping campaigns.
			 */
			shoppingSetting?: {
				/**
				 * ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.
				 */
				merchantId?: number;
				/**
				 * Feed label of products to include in the campaign. Valid feed labels may contain a maximum of 20 characters including uppercase letters, numbers, hyphens, and underscores. If you previously used the deprecated `salesCountry` in the two-letter country code (`XX`) format, the `feedLabel` field should be used instead. For more information see the [feed label](https://support.google.com/merchants/answer/12453549) support article.
				 */
				feedLabel?: string;
				/**
				 * Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive.
				 */
				campaignPriority?: number;
				/**
				 * Whether to include local products.
				 */
				enableLocal?: boolean;
				/**
				 * Immutable. Whether to target Vehicle Listing inventory. This field is no longer supported. Use Performance Max or Shopping campaigns with `listingType` to target Vehicle Listing inventory.
				 */
				useVehicleInventory?: boolean;
				/**
				 * The list of Google Ads accounts IDs of advertising partners cooperating within the campaign. This feature is currently available only for accounts having an advertising partner link. Once set, the field is immutable. This feature is currently supported only for Performance Max, Shopping, Search and Demand Gen campaign types.
				 *
				 * Items: A single advertising partner id.
				 */
				advertisingPartnerIds?: number[];
				/**
				 * Disable the optional product feed. This field is currently supported only for Demand Gen campaigns. See https://support.google.com/google-ads/answer/13721750 to learn more about this feature.
				 */
				disableProductFeed?: boolean;
				/**
				 * If true, brand exclusions are ignored for Shopping ads. Only supported for Shopping campaigns.
				 */
				ignoreBrandExclusionInShoppingAds?: boolean;
			};
			/**
			 * Setting for targeting related features.
			 */
			targetingSetting?: {
				/**
				 * The per-targeting-dimension setting to restrict the reach of your campaign or ad group.
				 */
				targetRestrictions?: {
					/**
					 * The targeting dimension that these settings apply to.
					 */
					targetingDimension?:
						| ''
						| 'KEYWORD'
						| 'AUDIENCE'
						| 'TOPIC'
						| 'GENDER'
						| 'AGE_RANGE'
						| 'PLACEMENT'
						| 'PARENTAL_STATUS'
						| 'INCOME_RANGE';
					/**
					 * Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.
					 */
					bidOnly?: boolean;
				}[];
				/**
				 * The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.
				 */
				targetRestrictionOperations?: {
					/**
					 * Type of list operation to perform.
					 */
					operator?: '' | 'ADD' | 'REMOVE';
					/**
					 * The target restriction being added to or removed from the list.
					 */
					value?: {
						/**
						 * The targeting dimension that these settings apply to.
						 */
						targetingDimension?:
							| ''
							| 'KEYWORD'
							| 'AUDIENCE'
							| 'TOPIC'
							| 'GENDER'
							| 'AGE_RANGE'
							| 'PLACEMENT'
							| 'PARENTAL_STATUS'
							| 'INCOME_RANGE';
						/**
						 * Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.
						 */
						bidOnly?: boolean;
					};
				}[];
			};
			/**
			 * Immutable. Setting for audience related features.
			 */
			audienceSetting?: {
				/**
				 * Immutable. If true, this campaign uses an Audience resource for audience targeting. If false, this campaign may use audience segment criteria instead.
				 */
				useAudienceGrouped?: boolean;
			};
			/**
			 * The setting for ads geotargeting.
			 */
			geoTargetTypeSetting?: {
				/**
				 * The setting used for positive geotargeting in this particular campaign.
				 */
				positiveGeoTargetType?:
					| ''
					| 'PRESENCE_OR_INTEREST'
					| 'SEARCH_INTEREST'
					| 'PRESENCE';
				/**
				 * The setting used for negative geotargeting in this particular campaign.
				 */
				negativeGeoTargetType?: '' | 'PRESENCE_OR_INTEREST' | 'PRESENCE';
			};
			/**
			 * The setting for local campaign.
			 */
			localCampaignSetting?: {
				/**
				 * The location source type for this local campaign.
				 */
				locationSourceType?: '' | 'GOOGLE_MY_BUSINESS' | 'AFFILIATE';
			};
			/**
			 * The setting related to App Campaign.
			 */
			appCampaignSetting?: {
				/**
				 * Represents the goal which the bidding strategy of this app campaign should optimize towards.
				 */
				biddingStrategyGoalType?:
					| ''
					| 'OPTIMIZE_INSTALLS_TARGET_INSTALL_COST'
					| 'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_INSTALL_COST'
					| 'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_CONVERSION_COST'
					| 'OPTIMIZE_RETURN_ON_ADVERTISING_SPEND'
					| 'OPTIMIZE_PRE_REGISTRATION_CONVERSION_VOLUME'
					| 'OPTIMIZE_INSTALLS_WITHOUT_TARGET_INSTALL_COST'
					| 'OPTIMIZE_IN_APP_CONVERSIONS_WITHOUT_TARGET_CPA'
					| 'OPTIMIZE_TOTAL_VALUE_WITHOUT_TARGET_ROAS';
				/**
				 * Immutable. A string that uniquely identifies a mobile application.
				 */
				appId?: string;
				/**
				 * Immutable. The application store that distributes this specific app.
				 */
				appStore?: '' | 'APPLE_APP_STORE' | 'GOOGLE_APP_STORE';
			};
			/**
			 * The resource name of the campaign budget of the campaign.
			 */
			campaignBudget?: string;
			/**
			 * The resource name of the campaign group that this campaign belongs to.
			 */
			campaignGroup?: string;
			/**
			 * The date and time when campaign started in serving. The timestamp is in the customer's time zone and in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 00:00:00 for daily granularity, time granularity is only supported for some campaign types.
			 */
			startDateTime?: string;
			/**
			 * The last day and time of the campaign in serving customer's timezone in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 23:59:59 for daily granularity, time granularity is only supported for some campaign types. On create, defaults to running indefinitely. To set an existing campaign to run indefinitely, clear this field.
			 */
			endDateTime?: string;
			/**
			 * Suffix used to append query parameters to landing pages that are served with parallel tracking. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
			/**
			 * A list that limits how often each user will see this campaign's ads.
			 */
			frequencyCaps?: {
				/**
				 * The key of a particular frequency cap. There can be no more than one frequency cap with the same key.
				 */
				key?: {
					/**
					 * The level on which the cap is to be applied (for example, ad group ad, ad group). The cap is applied to all the entities of this level.
					 */
					level?: '' | 'AD_GROUP_AD' | 'AD_GROUP' | 'CAMPAIGN';
					/**
					 * The type of event that the cap applies to (for example, impression).
					 */
					eventType?: '' | 'IMPRESSION' | 'VIDEO_VIEW';
					/**
					 * Unit of time the cap is defined at (for example, day, week).
					 */
					timeUnit?: '' | 'DAY' | 'WEEK' | 'MONTH';
					/**
					 * Number of time units the cap lasts.
					 */
					timeLength?: number;
				};
				/**
				 * Maximum number of events allowed during the time range by this cap.
				 */
				cap?: number;
			}[];
			/**
			 * Describes how unbranded pharma ads will be displayed.
			 */
			vanityPharma?: {
				/**
				 * The display mode for vanity pharma URLs.
				 */
				vanityPharmaDisplayUrlMode?:
					| ''
					| 'MANUFACTURER_WEBSITE_URL'
					| 'WEBSITE_DESCRIPTION';
				/**
				 * The text that will be displayed in display URL of the text ad when website description is the selected display mode for vanity pharma URLs.
				 */
				vanityPharmaText?:
					| ''
					| 'PRESCRIPTION_TREATMENT_WEBSITE_EN'
					| 'PRESCRIPTION_TREATMENT_WEBSITE_ES'
					| 'PRESCRIPTION_DEVICE_WEBSITE_EN'
					| 'PRESCRIPTION_DEVICE_WEBSITE_ES'
					| 'MEDICAL_DEVICE_WEBSITE_EN'
					| 'MEDICAL_DEVICE_WEBSITE_ES'
					| 'PREVENTATIVE_TREATMENT_WEBSITE_EN'
					| 'PREVENTATIVE_TREATMENT_WEBSITE_ES'
					| 'PRESCRIPTION_CONTRACEPTION_WEBSITE_EN'
					| 'PRESCRIPTION_CONTRACEPTION_WEBSITE_ES'
					| 'PRESCRIPTION_VACCINE_WEBSITE_EN'
					| 'PRESCRIPTION_VACCINE_WEBSITE_ES';
			};
			/**
			 * Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards. This feature only applies to app campaigns that use MULTI_CHANNEL as AdvertisingChannelType and APP_CAMPAIGN or APP_CAMPAIGN_FOR_ENGAGEMENT as AdvertisingChannelSubType.
			 */
			selectiveOptimization?: {
				/**
				 * The selected set of resource names for conversion actions for optimizing this campaign.
				 *
				 * Items: A single conversion action.
				 */
				conversionActions?: string[];
			};
			/**
			 * Optimization goal setting for this campaign, which includes a set of optimization goal types.
			 */
			optimizationGoalSetting?: {
				/**
				 * The list of optimization goal types.
				 */
				optimizationGoalTypes?:
					| ''
					| 'CALL_CLICKS'
					| 'DRIVING_DIRECTIONS'
					| 'APP_PRE_REGISTRATION';
			};
			/**
			 * Payment mode for the campaign.
			 */
			paymentMode?: '' | 'CLICKS' | 'CONVERSION_VALUE' | 'CONVERSIONS' | 'GUEST_STAY';
			/**
			 * The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.
			 */
			excludedParentAssetFieldTypes?:
				| ''
				| 'HEADLINE'
				| 'DESCRIPTION'
				| 'MANDATORY_AD_TEXT'
				| 'MARKETING_IMAGE'
				| 'MEDIA_BUNDLE'
				| 'YOUTUBE_VIDEO'
				| 'BOOK_ON_GOOGLE'
				| 'LEAD_FORM'
				| 'PROMOTION'
				| 'CALLOUT'
				| 'STRUCTURED_SNIPPET'
				| 'SITELINK'
				| 'MOBILE_APP'
				| 'HOTEL_CALLOUT'
				| 'CALL'
				| 'PRICE'
				| 'LONG_HEADLINE'
				| 'BUSINESS_NAME'
				| 'SQUARE_MARKETING_IMAGE'
				| 'PORTRAIT_MARKETING_IMAGE'
				| 'LOGO'
				| 'LANDSCAPE_LOGO'
				| 'VIDEO'
				| 'CALL_TO_ACTION_SELECTION'
				| 'AD_IMAGE'
				| 'BUSINESS_LOGO'
				| 'HOTEL_PROPERTY'
				| 'DEMAND_GEN_CAROUSEL_CARD'
				| 'BUSINESS_MESSAGE'
				| 'TALL_PORTRAIT_MARKETING_IMAGE'
				| 'RELATED_YOUTUBE_VIDEOS'
				| 'LANDING_PAGE_PREVIEW'
				| 'LONG_DESCRIPTION'
				| 'CALL_TO_ACTION'
				| 'CLASSIC_DISPLAY_IMAGE'
				| 'TEXT_DISCLAIMER';
			/**
			 * The asset set types that should be excluded from this campaign. Asset set links with these types will not be inherited by this campaign from the upper level. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this campaign, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this campaign. Only LOCATION_SYNC is currently supported.
			 */
			excludedParentAssetSetTypes?:
				| ''
				| 'PAGE_FEED'
				| 'DYNAMIC_EDUCATION'
				| 'MERCHANT_CENTER_FEED'
				| 'DYNAMIC_REAL_ESTATE'
				| 'DYNAMIC_CUSTOM'
				| 'DYNAMIC_HOTELS_AND_RENTALS'
				| 'DYNAMIC_FLIGHTS'
				| 'DYNAMIC_TRAVEL'
				| 'DYNAMIC_LOCAL'
				| 'DYNAMIC_JOBS'
				| 'LOCATION_SYNC'
				| 'BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP'
				| 'CHAIN_DYNAMIC_LOCATION_GROUP'
				| 'STATIC_LOCATION_GROUP'
				| 'HOTEL_PROPERTY'
				| 'TRAVEL_FEED';
			/**
			 * Immutable. The resource name for a set of hotel properties for Performance Max for travel goals campaigns.
			 */
			hotelPropertyAssetSet?: string;
			/**
			 * Immutable. Listing type of ads served for this campaign. Field is restricted for usage with Performance Max and Shopping campaigns.
			 */
			listingType?: '' | 'VEHICLES';
			/**
			 * Contains the opt-in/out status of each AssetAutomationType. See documentation of each asset automation type enum for default opt in/out behavior.
			 */
			assetAutomationSettings?: {
				/**
				 * The asset automation type advertiser would like to opt-in/out.
				 */
				assetAutomationType?:
					| ''
					| 'TEXT_ASSET_AUTOMATION'
					| 'GENERATE_VERTICAL_YOUTUBE_VIDEOS'
					| 'GENERATE_SHORTER_YOUTUBE_VIDEOS'
					| 'GENERATE_LANDING_PAGE_PREVIEW'
					| 'GENERATE_LANDING_PAGE_TEXT'
					| 'GENERATE_ENHANCED_YOUTUBE_VIDEOS'
					| 'GENERATE_IMAGE_ENHANCEMENT'
					| 'GENERATE_IMAGE_EXTRACTION'
					| 'GENERATE_DESIGN_VERSIONS_FOR_IMAGES'
					| 'FINAL_URL_EXPANSION_TEXT_ASSET_AUTOMATION'
					| 'GENERATE_VIDEOS_FROM_OTHER_ASSETS'
					| 'GENERATE_ANIMATED_IMAGES_FROM_OTHER_ASSETS'
					| 'AUTOMATED_VIDEO_CRAWL';
				/**
				 * The opt-in/out status of asset automation type.
				 */
				assetAutomationStatus?: '' | 'OPTED_IN' | 'OPTED_OUT';
				/**
				 * Settings for automated video crawling.
				 */
				automatedVideoCrawlSetting?: {
					/**
					 * The list of info to be included for crawling.
					 */
					automatedVideoCrawlInfos?: {
						/**
						 * The URL to be included for crawling.
						 */
						url?: string;
						/**
						 * The type of source this info block represents.
						 */
						sourcePlatform?: '' | 'LANDING_PAGE' | 'SOCIAL' | 'YOUTUBE';
						/**
						 * Whether the user has checked this source and opted in for automated video crawling.
						 */
						enabled?: boolean;
					}[];
				};
			}[];
			/**
			 * Keyword match type of Campaign. Set to BROAD to set broad matching for all keywords in a campaign.
			 */
			keywordMatchType?: '' | 'BROAD';
			/**
			 * Immutable. Whether Brand Guidelines are enabled for this Campaign. Only applicable to Performance Max campaigns. If enabled, business name and logo assets must be linked as CampaignAssets instead of AssetGroupAssets. Writable only at campaign creation. Set to true to enable Brand Guidelines when creating a new Performance Max campaign. Immutable after creation. This field cannot be modified using standard update operations after the campaign has been created. For existing campaigns: To enable Brand Guidelines on a campaign after it has been created, use the CampaignService.EnablePMaxBrandGuidelines method, which is a separate operation. It is not possible to disable Brand Guidelines for an existing campaign. Incompatible with Travel Goals: This feature is not supported for Performance Max campaigns with Travel Goals. Attempting to set this field to true for a Travel Goals campaign will result in an error.
			 */
			brandGuidelinesEnabled?: boolean;
			/**
			 * These settings control how your brand appears in automatically generated assets and formats within this campaign. Note: These settings can only be used for Performance Max campaigns that have Brand Guidelines enabled.
			 */
			brandGuidelines?: {
				/**
				 * The main brand color, entered as a hex code (e.g., #00ff00). You must provide the mainColor if you provide an accentColor.
				 */
				mainColor?: string;
				/**
				 * The accent brand color, entered as a hex code (e.g., #00ff00). You must provide the accentColor if you provide a mainColor.
				 */
				accentColor?: string;
				/**
				 * The brand's font family, one of the supported Google Fonts. The value is case sensitive.
				 */
				predefinedFontFamily?:
					| ''
					| 'Open Sans'
					| 'Roboto'
					| 'Montserrat'
					| 'Poppins'
					| 'Lato'
					| 'Oswald'
					| 'Playfair Display'
					| 'Roboto Slab';
			};
			/**
			 * Settings to control automatically generated text assets. Only available in Performance Max and Search campaigns (Brand Guidelines does not need to be enabled).
			 */
			textGuidelines?: {
				/**
				 * Exact words or phrases that will be excluded from generated text assets. At most 25 exclusions may be provided. Valid exclusions may contain a maximum of 30 characters.
				 *
				 * Items: A single term exclusion.
				 */
				termExclusions?: string[];
				/**
				 * Freeform instructions that will be used to guide text asset generation using LLM inference. At most 40 restrictions may be provided.
				 */
				messagingRestrictions?: {
					/**
					 * Freeform instructions to guide text asset generation using LLM inference. Valid instructions may contain a maximum of 300 characters.
					 */
					restrictionText?: string;
					/**
					 * Determines how the guideline is applied. Only `RESTRICTION_BASED_EXCLUSION` is currently supported.
					 */
					restrictionType?: '' | 'RESTRICTION_BASED_EXCLUSION';
				}[];
			};
			/**
			 * Third-Party integration partners.
			 */
			thirdPartyIntegrationPartners?: {
				/**
				 * Third party integration partners for YouTube viewability verification for this Campaign.
				 */
				viewabilityIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for YouTube viewability verification.
					 */
					viewabilityIntegrationPartner?:
						| ''
						| 'DOUBLE_VERIFY'
						| 'INTEGRAL_AD_SCIENCE'
						| 'ZEFR';
					/**
					 * Third party partner data for YouTube viewability verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					viewabilityIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for Brand Lift verification for this Campaign.
				 */
				brandLiftIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for Brand Lift verification.
					 */
					brandLiftIntegrationPartner?:
						| ''
						| 'KANTAR_MILLWARD_BROWN'
						| 'DYNATA'
						| 'INTAGE'
						| 'MACROMILL';
					/**
					 * Third party partner data for YouTube Brand Lift verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					brandLiftIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for brand safety verification for this Campaign.
				 */
				brandSafetyIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for brand safety verification.
					 */
					brandSafetyIntegrationPartner?:
						| ''
						| 'DOUBLE_VERIFY'
						| 'INTEGRAL_AD_SCIENCE'
						| 'ZEFR';
					/**
					 * Third party partner data for YouTube brand safety verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					brandSafetyIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
				}[];
				/**
				 * Third party integration partners for reach verification for this Campaign.
				 */
				reachIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for reach verification.
					 */
					reachIntegrationPartner?:
						| ''
						| 'NIELSEN'
						| 'COMSCORE'
						| 'KANTAR_MILLWARD_BROWN'
						| 'VIDEO_RESEARCH'
						| 'GEMIUS'
						| 'MEDIA_SCOPE'
						| 'AUDIENCE_PROJECT'
						| 'VIDEO_AMP'
						| 'ISPOT_TV';
					/**
					 * Third party partner data for YouTube Reach verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					reachIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for YouTube conversion attribution verification for this Campaign.
				 */
				conversionAttributionIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for YouTube conversion attribution verification.
					 */
					conversionAttributionIntegrationPartner?: '' | 'TRANSUNION';
					/**
					 * Third party partner data for YouTube conversion attribution verification.
					 */
					conversionAttributionIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
				}[];
			};
			/**
			 * Settings for AI Max in Search and Shopping campaigns.
			 */
			aiMaxSetting?: {
				/**
				 * Controls whether or not AI Max features are served for this campaign. Individual AI Max features are enabled or disabled by their respective settings. But if enableAiMax is set to false or cleared, then no AI Max features will serve for this campaign, regardless of the other settings. Supported in Search and Shopping campaigns. For Search campaigns, Search Term Matching is enabled by default when AI Max is enabled, and can be disabled at the ad group level. For Shopping campaigns, Text customization is always enabled when AI Max is enabled.
				 */
				enableAiMax?: boolean;
			};
			/**
			 * The advertiser should self-declare whether this campaign contains political advertising content targeted towards the European Union. Required when creating a campaign: Google rejects a create without it ("The required field was not present").
			 */
			containsEuPoliticalAdvertising?:
				| ''
				| 'CONTAINS_EU_POLITICAL_ADVERTISING'
				| 'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING';
			/**
			 * Whether VTC (View-through Conversion) optimization is enabled for this campaign. Only allowed for certain Demand Gen and App Campaigns.
			 */
			viewThroughConversionOptimizationEnabled?: boolean;
			/**
			 * The resource name of the portfolio bidding strategy used by the campaign. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			biddingStrategy?: string;
			/**
			 * Commission is an automatic bidding strategy in which the advertiser pays a certain portion of the conversion value. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			commission?: {
				/**
				 * Commission rate defines the portion of the conversion value that the advertiser will be billed. A commission rate of x should be passed into this field as (x * 1,000,000). For example, 106,000 represents a commission rate of 0.106 (10.6%).
				 */
				commissionRateMicros?: number;
			};
			/**
			 * Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpa?: Record<string, JSONValue>;
			/**
			 * Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpc?: {
				/**
				 * Whether bids are to be enhanced based on conversion optimizer data.
				 */
				enhancedCpcEnabled?: boolean;
			};
			/**
			 * Manual impression-based bidding where user pays per thousand impressions. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpm?: Record<string, JSONValue>;
			/**
			 * View based bidding where user pays per video view. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpv?: Record<string, JSONValue>;
			/**
			 * The maximize conversions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			maximizeConversions?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidFloorMicros?: number;
				/**
				 * The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.
				 */
				targetCpaMicros?: number;
			};
			/**
			 * Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			maximizeConversionValue?: {
				/**
				 * The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.
				 */
				targetRoas?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidFloorMicros?: number;
				/**
				 * The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS.
				 */
				targetRoasTolerancePercentMillis?: number;
			};
			/**
			 * Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpa?: {
				/**
				 * Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.
				 */
				targetCpaMicros?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidFloorMicros?: number;
			};
			/**
			 * Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetImpressionShare?: {
				/**
				 * The targeted location on the search results page.
				 */
				location?: '' | 'ANYWHERE_ON_PAGE' | 'TOP_OF_PAGE' | 'ABSOLUTE_TOP_OF_PAGE';
				/**
				 * The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.
				 */
				locationFractionMicros?: number;
				/**
				 * The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.
				 */
				cpcBidCeilingMicros?: number;
			};
			/**
			 * Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS). Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetRoas?: {
				/**
				 * Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.
				 */
				targetRoas?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidFloorMicros?: number;
				/**
				 * The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. This field is only mutable for portfolio bidding strategies.
				 */
				targetRoasTolerancePercentMillis?: number;
			};
			/**
			 * Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetSpend?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.
				 */
				cpcBidCeilingMicros?: number;
			};
			/**
			 * Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			percentCpc?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bidCeiling undefined.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpcBidCeilingMicros, but the average bid amount for a campaign should not.
				 */
				enhancedCpcEnabled?: boolean;
			};
			/**
			 * A bidding strategy that automatically optimizes cost per thousand impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpm?: {
				/**
				 * Target Frequency bidding goal details.
				 */
				targetFrequencyGoal?: {
					/**
					 * Target Frequency count representing how many times you want to reach a single user.
					 */
					targetCount?: number;
					/**
					 * Time window expressing the period over which you want to reach the specified target_count.
					 */
					timeUnit?: '' | 'WEEKLY' | 'MONTHLY';
				};
			};
			/**
			 * A manual bidding strategy with a fixed CPM. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			fixedCpm?: {
				/**
				 * Fixed CPM bidding goal. Determines the exact bidding optimization parameters.
				 */
				goal?: '' | 'REACH' | 'TARGET_FREQUENCY';
				/**
				 * Target frequency bidding goal details.
				 */
				targetFrequencyInfo?: {
					/**
					 * Target frequency count represents the number of times an advertiser wants to show the ad to target a single user.
					 */
					targetCount?: number;
					/**
					 * Time window expressing the period over which you want to reach the specified target_count.
					 */
					timeUnit?: '' | 'MONTHLY';
				};
			};
			/**
			 * Target CPV (cost per view) bidding strategy. An automated bidding strategy that sets bids to optimize performance given the target CPV you set. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpv?: Record<string, JSONValue>;
			/**
			 * An automated bidding strategy that sets bids to help get as many clicks as possible at the target cost-per-click (CPC) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpc?: {
				/**
				 * Average CPC target. This target should be greater than or equal to minimum billable unit based on the currency for the account.
				 */
				targetCpcMicros?: number;
			};
		};
		/**
		 * Update operation: The campaign is expected to have a valid resource name. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.
		 */
		update?: {
			/**
			 * Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customerId}/campaigns/{campaignId}`.
			 */
			resourceName?: string;
			/**
			 * The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.
			 */
			name?: string;
			/**
			 * The status of the campaign. When a new campaign is added, the status defaults to ENABLED.
			 */
			status?: '' | 'ENABLED' | 'PAUSED' | 'REMOVED';
			/**
			 * The ad serving optimization status of the campaign.
			 */
			adServingOptimizationStatus?:
				| ''
				| 'OPTIMIZE'
				| 'CONVERSION_OPTIMIZE'
				| 'ROTATE'
				| 'ROTATE_INDEFINITELY'
				| 'UNAVAILABLE';
			/**
			 * Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.
			 */
			advertisingChannelType?:
				| ''
				| 'SEARCH'
				| 'DISPLAY'
				| 'SHOPPING'
				| 'HOTEL'
				| 'VIDEO'
				| 'MULTI_CHANNEL'
				| 'LOCAL'
				| 'SMART'
				| 'PERFORMANCE_MAX'
				| 'LOCAL_SERVICES'
				| 'TRAVEL'
				| 'DEMAND_GEN';
			/**
			 * Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.
			 */
			advertisingChannelSubType?:
				| ''
				| 'SEARCH_MOBILE_APP'
				| 'DISPLAY_MOBILE_APP'
				| 'SEARCH_EXPRESS'
				| 'DISPLAY_EXPRESS'
				| 'SHOPPING_SMART_ADS'
				| 'DISPLAY_GMAIL_AD'
				| 'DISPLAY_SMART_CAMPAIGN'
				| 'VIDEO_ACTION'
				| 'VIDEO_NON_SKIPPABLE'
				| 'APP_CAMPAIGN'
				| 'APP_CAMPAIGN_FOR_ENGAGEMENT'
				| 'LOCAL_CAMPAIGN'
				| 'SHOPPING_COMPARISON_LISTING_ADS'
				| 'SMART_CAMPAIGN'
				| 'VIDEO_SEQUENCE'
				| 'APP_CAMPAIGN_FOR_PRE_REGISTRATION'
				| 'VIDEO_REACH_TARGET_FREQUENCY'
				| 'TRAVEL_ACTIVITIES'
				| 'YOUTUBE_AUDIO';
			/**
			 * The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.
			 */
			trackingUrlTemplate?: string;
			/**
			 * The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.
			 */
			urlCustomParameters?: {
				/**
				 * The key matching the parameter tag name.
				 */
				key?: string;
				/**
				 * The value to be substituted.
				 */
				value?: string;
			}[];
			/**
			 * The Local Services Campaign related settings.
			 */
			localServicesCampaignSettings?: {
				/**
				 * Categorical level bids associated with MANUAL_CPA bidding strategy.
				 */
				categoryBids?: {
					/**
					 * Category for which the bid will be associated with. For example, xcat:serviceAreaBusinessPlumber.
					 */
					categoryId?: string;
					/**
					 * Manual CPA bid for the category. Bid must be greater than the reserve price associated for that category. Value is in micros and in the advertiser's currency.
					 */
					manualCpaBidMicros?: number;
					/**
					 * Target CPA bid for the category. Value is in micros and in the advertiser's currency.
					 */
					targetCpaBidMicros?: number;
				}[];
			};
			/**
			 * Settings for Travel campaign.
			 */
			travelCampaignSettings?: {
				/**
				 * Immutable. The Travel account ID associated with the Travel campaign.
				 */
				travelAccountId?: number;
			};
			/**
			 * Settings for Demand Gen campaign.
			 */
			demandGenCampaignSettings?: {
				/**
				 * Immutable. Specifies whether this campaign uses upgraded targeting options. When this field is set to `true`, you can use location and language targeting at the ad group level as opposed to the standard campaign-level targeting. This field defaults to `true`, and can only be set when creating a campaign.
				 */
				upgradedTargeting?: boolean;
			};
			/**
			 * Settings for Video campaign.
			 */
			videoCampaignSettings?: {
				/**
				 * Container for video ads sequencing definition.
				 */
				videoAdSequence?: {
					/**
					 * The list of sequence steps and data associated with them.
					 */
					steps?: {
						/**
						 * The ID of this sequence step.
						 */
						videoAdSequenceStepId?: number;
						/**
						 * The ID of the Asset for this step. The asset must be type YOUTUBE_VIDEO.
						 */
						assetId?: number;
						/**
						 * The ad group type for this step (denoting the video format).
						 */
						adGroupType?:
							| ''
							| 'SEARCH_STANDARD'
							| 'DISPLAY_STANDARD'
							| 'SHOPPING_PRODUCT_ADS'
							| 'HOTEL_ADS'
							| 'SHOPPING_SMART_ADS'
							| 'VIDEO_BUMPER'
							| 'VIDEO_TRUE_VIEW_IN_STREAM'
							| 'VIDEO_TRUE_VIEW_IN_DISPLAY'
							| 'VIDEO_NON_SKIPPABLE_IN_STREAM'
							| 'SEARCH_DYNAMIC_ADS'
							| 'SHOPPING_COMPARISON_LISTING_ADS'
							| 'PROMOTED_HOTEL_ADS'
							| 'VIDEO_RESPONSIVE'
							| 'VIDEO_EFFICIENT_REACH'
							| 'SMART_CAMPAIGN_ADS'
							| 'TRAVEL_ADS'
							| 'YOUTUBE_AUDIO';
						/**
						 * The ID of the previous step. This field is required for all steps except the first one. It must point to a step that appears in the step definition list before this step.
						 */
						previousStepId?: number;
						/**
						 * Type of interaction *on the previous step* required in order for the user to advance to this step. As with the previous step ID, it's required for every step except for the first one.
						 */
						previousStepInteractionType?:
							| ''
							| 'PAID_VIEW'
							| 'SKIP'
							| 'IMPRESSION'
							| 'ENGAGED_IMPRESSION';
					}[];
					/**
					 * Users are eligible to repeat sequence after this period. Defaults to WEEK if not specified.
					 */
					minimumDuration?: '' | 'WEEK' | 'MONTH';
				};
				/**
				 * Ad category self-disclosure for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.
				 */
				reservationAdCategorySelfDisclosure?: {
					/**
					 * The campaign is expected to contain gambling-related ads.
					 */
					gambling?: boolean;
					/**
					 * The campaign is expected to contain alcohol-related ads.
					 */
					alcohol?: boolean;
					/**
					 * The campaign is expected to contain politics-related ads.
					 */
					politics?: boolean;
				};
				/**
				 * Inventory control for video responsive ads in reach campaigns. Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.
				 */
				videoAdInventoryControl?: {
					/**
					 * Determine if video responsive ads can be used for in-stream video ads.
					 */
					allowInStream?: boolean;
					/**
					 * Determine if video responsive ads can be used for in-feed video ads.
					 */
					allowInFeed?: boolean;
					/**
					 * Determine if video responsive ads can be used as shorts format.
					 */
					allowShorts?: boolean;
					/**
					 * Determine if video responsive ads can be used for non-skippable in-stream ads. This is only available for campaigns that allow mixing of non-skippable with other formats (Video reach campaign with Target Frequency bidding strategy goal).
					 */
					allowNonSkippableInStream?: boolean;
				};
				/**
				 * Format-restricting control enabling usage of video responsive ads in format defined Video campaigns (for example, non-skippable). Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.
				 */
				videoAdFormatControl?: {
					/**
					 * All contained responsive ads are expected to respect this restriction.
					 */
					formatRestriction?: '' | 'NON_SKIPPABLE_IN_STREAM';
					/**
					 * Restrictions for non-skippable format.
					 */
					nonSkippableInStreamRestrictions?: {
						/**
						 * The minimum allowed duration for non-skippable ads.
						 */
						minDuration?:
							| ''
							| 'MIN_DURATION_FIVE_SECONDS'
							| 'MIN_DURATION_SEVEN_SECONDS'
							| 'MIN_DURATION_SIXTEEN_SECONDS'
							| 'MIN_DURATION_THIRTY_ONE_SECONDS';
						/**
						 * The maximum allowed duration for non-skippable ads.
						 */
						maxDuration?:
							| ''
							| 'MAX_DURATION_FIFTEEN_SECONDS'
							| 'MAX_DURATION_THIRTY_SECONDS'
							| 'MAX_DURATION_SIXTY_SECONDS';
					};
				};
			};
			/**
			 * Settings for Performance Max campaign.
			 */
			pmaxCampaignSettings?: {
				/**
				 * Overrides of brand targeting for various ad types.
				 */
				brandTargetingOverrides?: {
					/**
					 * If true, brand exclusions are ignored for Shopping ads.
					 */
					ignoreExclusionsForShoppingAds?: boolean;
				};
				/**
				 * The Local Services Campaign related settings. Only updates are available for existing Local Services Pmax campaigns.
				 */
				localServicesPmaxCampaignSettings?: {
					/**
					 * Whether to use navigational query filter.
					 */
					navigationalQueryLeadsEnabled?: boolean;
					/**
					 * Founding year of the business.
					 */
					foundingYear?: number;
					/**
					 * Immutable. Country code of the Local Services Ad. Set once during Ad Creation and used to determine verification requirements and validate location criterion selection; upper-case, two-letter codes as defined by ISO-3166.
					 */
					countryCode?: string;
					/**
					 * List of phone numbers associated with the provider.
					 */
					phoneNumbers?: {
						/**
						 * The phone number.
						 */
						phoneNumber?: string;
						/**
						 * Upper-case, two-letter codes as defined by ISO-3166.
						 */
						countryCode?: string;
						/**
						 * The type of the phone number.
						 */
						phoneNumberType?:
							| ''
							| 'DESTINATION_PHONE_NUMBER_FOR_ADS'
							| 'DESTINATION_PHONE_NUMBER_FOR_SMS_ONLY'
							| 'DESTINATION_PHONE_NUMBER_FOR_WHATSAPP_ONLY';
					}[];
				};
			};
			/**
			 * Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.
			 */
			realTimeBiddingSetting?: {
				/**
				 * Whether the campaign is opted in to real-time bidding.
				 */
				optIn?: boolean;
			};
			/**
			 * The network settings for the campaign.
			 */
			networkSettings?: {
				/**
				 * Whether ads will be served with google.com search results.
				 */
				targetGoogleSearch?: boolean;
				/**
				 * Whether ads will be served on sites in the Google Search Partners Network (requires `targetGoogleSearch` to also be `true`).
				 */
				targetSearchNetwork?: boolean;
				/**
				 * Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.
				 */
				targetContentNetwork?: boolean;
				/**
				 * Whether ads will be served on the partner network. This is available only to some select partner accounts. Unless you have been instructed to use this field, it likely does not apply to your account. This does not control whether ads will be served on Google Search Partners Network; use `targetSearchNetwork` for that instead.
				 */
				targetPartnerSearchNetwork?: boolean;
				/**
				 * Whether ads will be served on YouTube.
				 */
				targetYoutube?: boolean;
				/**
				 * Whether ads will be served on the Google TV network.
				 */
				targetGoogleTvNetwork?: boolean;
			};
			/**
			 * The hotel setting for the campaign.
			 */
			hotelSetting?: {
				/**
				 * The linked Hotel Center account.
				 */
				hotelCenterId?: number;
				/**
				 * Disable the optional hotel setting. This field is currently supported only for Demand Gen campaigns.
				 */
				disableHotelSetting?: boolean;
			};
			/**
			 * The setting for controlling Dynamic Search Ads (DSA).
			 */
			dynamicSearchAdsSetting?: {
				/**
				 * Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".
				 */
				domainName?: string;
				/**
				 * Required. The language code specifying the language of the domain, for example, "en".
				 */
				languageCode?: string;
				/**
				 * Whether the campaign uses advertiser supplied URLs exclusively.
				 */
				useSuppliedUrlsOnly?: boolean;
			};
			/**
			 * The setting for controlling Shopping campaigns.
			 */
			shoppingSetting?: {
				/**
				 * ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.
				 */
				merchantId?: number;
				/**
				 * Feed label of products to include in the campaign. Valid feed labels may contain a maximum of 20 characters including uppercase letters, numbers, hyphens, and underscores. If you previously used the deprecated `salesCountry` in the two-letter country code (`XX`) format, the `feedLabel` field should be used instead. For more information see the [feed label](https://support.google.com/merchants/answer/12453549) support article.
				 */
				feedLabel?: string;
				/**
				 * Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive.
				 */
				campaignPriority?: number;
				/**
				 * Whether to include local products.
				 */
				enableLocal?: boolean;
				/**
				 * Immutable. Whether to target Vehicle Listing inventory. This field is no longer supported. Use Performance Max or Shopping campaigns with `listingType` to target Vehicle Listing inventory.
				 */
				useVehicleInventory?: boolean;
				/**
				 * The list of Google Ads accounts IDs of advertising partners cooperating within the campaign. This feature is currently available only for accounts having an advertising partner link. Once set, the field is immutable. This feature is currently supported only for Performance Max, Shopping, Search and Demand Gen campaign types.
				 *
				 * Items: A single advertising partner id.
				 */
				advertisingPartnerIds?: number[];
				/**
				 * Disable the optional product feed. This field is currently supported only for Demand Gen campaigns. See https://support.google.com/google-ads/answer/13721750 to learn more about this feature.
				 */
				disableProductFeed?: boolean;
				/**
				 * If true, brand exclusions are ignored for Shopping ads. Only supported for Shopping campaigns.
				 */
				ignoreBrandExclusionInShoppingAds?: boolean;
			};
			/**
			 * Setting for targeting related features.
			 */
			targetingSetting?: {
				/**
				 * The per-targeting-dimension setting to restrict the reach of your campaign or ad group.
				 */
				targetRestrictions?: {
					/**
					 * The targeting dimension that these settings apply to.
					 */
					targetingDimension?:
						| ''
						| 'KEYWORD'
						| 'AUDIENCE'
						| 'TOPIC'
						| 'GENDER'
						| 'AGE_RANGE'
						| 'PLACEMENT'
						| 'PARENTAL_STATUS'
						| 'INCOME_RANGE';
					/**
					 * Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.
					 */
					bidOnly?: boolean;
				}[];
				/**
				 * The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.
				 */
				targetRestrictionOperations?: {
					/**
					 * Type of list operation to perform.
					 */
					operator?: '' | 'ADD' | 'REMOVE';
					/**
					 * The target restriction being added to or removed from the list.
					 */
					value?: {
						/**
						 * The targeting dimension that these settings apply to.
						 */
						targetingDimension?:
							| ''
							| 'KEYWORD'
							| 'AUDIENCE'
							| 'TOPIC'
							| 'GENDER'
							| 'AGE_RANGE'
							| 'PLACEMENT'
							| 'PARENTAL_STATUS'
							| 'INCOME_RANGE';
						/**
						 * Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.
						 */
						bidOnly?: boolean;
					};
				}[];
			};
			/**
			 * Immutable. Setting for audience related features.
			 */
			audienceSetting?: {
				/**
				 * Immutable. If true, this campaign uses an Audience resource for audience targeting. If false, this campaign may use audience segment criteria instead.
				 */
				useAudienceGrouped?: boolean;
			};
			/**
			 * The setting for ads geotargeting.
			 */
			geoTargetTypeSetting?: {
				/**
				 * The setting used for positive geotargeting in this particular campaign.
				 */
				positiveGeoTargetType?:
					| ''
					| 'PRESENCE_OR_INTEREST'
					| 'SEARCH_INTEREST'
					| 'PRESENCE';
				/**
				 * The setting used for negative geotargeting in this particular campaign.
				 */
				negativeGeoTargetType?: '' | 'PRESENCE_OR_INTEREST' | 'PRESENCE';
			};
			/**
			 * The setting for local campaign.
			 */
			localCampaignSetting?: {
				/**
				 * The location source type for this local campaign.
				 */
				locationSourceType?: '' | 'GOOGLE_MY_BUSINESS' | 'AFFILIATE';
			};
			/**
			 * The setting related to App Campaign.
			 */
			appCampaignSetting?: {
				/**
				 * Represents the goal which the bidding strategy of this app campaign should optimize towards.
				 */
				biddingStrategyGoalType?:
					| ''
					| 'OPTIMIZE_INSTALLS_TARGET_INSTALL_COST'
					| 'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_INSTALL_COST'
					| 'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_CONVERSION_COST'
					| 'OPTIMIZE_RETURN_ON_ADVERTISING_SPEND'
					| 'OPTIMIZE_PRE_REGISTRATION_CONVERSION_VOLUME'
					| 'OPTIMIZE_INSTALLS_WITHOUT_TARGET_INSTALL_COST'
					| 'OPTIMIZE_IN_APP_CONVERSIONS_WITHOUT_TARGET_CPA'
					| 'OPTIMIZE_TOTAL_VALUE_WITHOUT_TARGET_ROAS';
				/**
				 * Immutable. A string that uniquely identifies a mobile application.
				 */
				appId?: string;
				/**
				 * Immutable. The application store that distributes this specific app.
				 */
				appStore?: '' | 'APPLE_APP_STORE' | 'GOOGLE_APP_STORE';
			};
			/**
			 * The resource name of the campaign budget of the campaign.
			 */
			campaignBudget?: string;
			/**
			 * The resource name of the campaign group that this campaign belongs to.
			 */
			campaignGroup?: string;
			/**
			 * The date and time when campaign started in serving. The timestamp is in the customer's time zone and in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 00:00:00 for daily granularity, time granularity is only supported for some campaign types.
			 */
			startDateTime?: string;
			/**
			 * The last day and time of the campaign in serving customer's timezone in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 23:59:59 for daily granularity, time granularity is only supported for some campaign types. On create, defaults to running indefinitely. To set an existing campaign to run indefinitely, clear this field.
			 */
			endDateTime?: string;
			/**
			 * Suffix used to append query parameters to landing pages that are served with parallel tracking. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
			/**
			 * A list that limits how often each user will see this campaign's ads.
			 */
			frequencyCaps?: {
				/**
				 * The key of a particular frequency cap. There can be no more than one frequency cap with the same key.
				 */
				key?: {
					/**
					 * The level on which the cap is to be applied (for example, ad group ad, ad group). The cap is applied to all the entities of this level.
					 */
					level?: '' | 'AD_GROUP_AD' | 'AD_GROUP' | 'CAMPAIGN';
					/**
					 * The type of event that the cap applies to (for example, impression).
					 */
					eventType?: '' | 'IMPRESSION' | 'VIDEO_VIEW';
					/**
					 * Unit of time the cap is defined at (for example, day, week).
					 */
					timeUnit?: '' | 'DAY' | 'WEEK' | 'MONTH';
					/**
					 * Number of time units the cap lasts.
					 */
					timeLength?: number;
				};
				/**
				 * Maximum number of events allowed during the time range by this cap.
				 */
				cap?: number;
			}[];
			/**
			 * Describes how unbranded pharma ads will be displayed.
			 */
			vanityPharma?: {
				/**
				 * The display mode for vanity pharma URLs.
				 */
				vanityPharmaDisplayUrlMode?:
					| ''
					| 'MANUFACTURER_WEBSITE_URL'
					| 'WEBSITE_DESCRIPTION';
				/**
				 * The text that will be displayed in display URL of the text ad when website description is the selected display mode for vanity pharma URLs.
				 */
				vanityPharmaText?:
					| ''
					| 'PRESCRIPTION_TREATMENT_WEBSITE_EN'
					| 'PRESCRIPTION_TREATMENT_WEBSITE_ES'
					| 'PRESCRIPTION_DEVICE_WEBSITE_EN'
					| 'PRESCRIPTION_DEVICE_WEBSITE_ES'
					| 'MEDICAL_DEVICE_WEBSITE_EN'
					| 'MEDICAL_DEVICE_WEBSITE_ES'
					| 'PREVENTATIVE_TREATMENT_WEBSITE_EN'
					| 'PREVENTATIVE_TREATMENT_WEBSITE_ES'
					| 'PRESCRIPTION_CONTRACEPTION_WEBSITE_EN'
					| 'PRESCRIPTION_CONTRACEPTION_WEBSITE_ES'
					| 'PRESCRIPTION_VACCINE_WEBSITE_EN'
					| 'PRESCRIPTION_VACCINE_WEBSITE_ES';
			};
			/**
			 * Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards. This feature only applies to app campaigns that use MULTI_CHANNEL as AdvertisingChannelType and APP_CAMPAIGN or APP_CAMPAIGN_FOR_ENGAGEMENT as AdvertisingChannelSubType.
			 */
			selectiveOptimization?: {
				/**
				 * The selected set of resource names for conversion actions for optimizing this campaign.
				 *
				 * Items: A single conversion action.
				 */
				conversionActions?: string[];
			};
			/**
			 * Optimization goal setting for this campaign, which includes a set of optimization goal types.
			 */
			optimizationGoalSetting?: {
				/**
				 * The list of optimization goal types.
				 */
				optimizationGoalTypes?:
					| ''
					| 'CALL_CLICKS'
					| 'DRIVING_DIRECTIONS'
					| 'APP_PRE_REGISTRATION';
			};
			/**
			 * Payment mode for the campaign.
			 */
			paymentMode?: '' | 'CLICKS' | 'CONVERSION_VALUE' | 'CONVERSIONS' | 'GUEST_STAY';
			/**
			 * The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.
			 */
			excludedParentAssetFieldTypes?:
				| ''
				| 'HEADLINE'
				| 'DESCRIPTION'
				| 'MANDATORY_AD_TEXT'
				| 'MARKETING_IMAGE'
				| 'MEDIA_BUNDLE'
				| 'YOUTUBE_VIDEO'
				| 'BOOK_ON_GOOGLE'
				| 'LEAD_FORM'
				| 'PROMOTION'
				| 'CALLOUT'
				| 'STRUCTURED_SNIPPET'
				| 'SITELINK'
				| 'MOBILE_APP'
				| 'HOTEL_CALLOUT'
				| 'CALL'
				| 'PRICE'
				| 'LONG_HEADLINE'
				| 'BUSINESS_NAME'
				| 'SQUARE_MARKETING_IMAGE'
				| 'PORTRAIT_MARKETING_IMAGE'
				| 'LOGO'
				| 'LANDSCAPE_LOGO'
				| 'VIDEO'
				| 'CALL_TO_ACTION_SELECTION'
				| 'AD_IMAGE'
				| 'BUSINESS_LOGO'
				| 'HOTEL_PROPERTY'
				| 'DEMAND_GEN_CAROUSEL_CARD'
				| 'BUSINESS_MESSAGE'
				| 'TALL_PORTRAIT_MARKETING_IMAGE'
				| 'RELATED_YOUTUBE_VIDEOS'
				| 'LANDING_PAGE_PREVIEW'
				| 'LONG_DESCRIPTION'
				| 'CALL_TO_ACTION'
				| 'CLASSIC_DISPLAY_IMAGE'
				| 'TEXT_DISCLAIMER';
			/**
			 * The asset set types that should be excluded from this campaign. Asset set links with these types will not be inherited by this campaign from the upper level. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this campaign, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this campaign. Only LOCATION_SYNC is currently supported.
			 */
			excludedParentAssetSetTypes?:
				| ''
				| 'PAGE_FEED'
				| 'DYNAMIC_EDUCATION'
				| 'MERCHANT_CENTER_FEED'
				| 'DYNAMIC_REAL_ESTATE'
				| 'DYNAMIC_CUSTOM'
				| 'DYNAMIC_HOTELS_AND_RENTALS'
				| 'DYNAMIC_FLIGHTS'
				| 'DYNAMIC_TRAVEL'
				| 'DYNAMIC_LOCAL'
				| 'DYNAMIC_JOBS'
				| 'LOCATION_SYNC'
				| 'BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP'
				| 'CHAIN_DYNAMIC_LOCATION_GROUP'
				| 'STATIC_LOCATION_GROUP'
				| 'HOTEL_PROPERTY'
				| 'TRAVEL_FEED';
			/**
			 * Immutable. The resource name for a set of hotel properties for Performance Max for travel goals campaigns.
			 */
			hotelPropertyAssetSet?: string;
			/**
			 * Immutable. Listing type of ads served for this campaign. Field is restricted for usage with Performance Max and Shopping campaigns.
			 */
			listingType?: '' | 'VEHICLES';
			/**
			 * Contains the opt-in/out status of each AssetAutomationType. See documentation of each asset automation type enum for default opt in/out behavior.
			 */
			assetAutomationSettings?: {
				/**
				 * The asset automation type advertiser would like to opt-in/out.
				 */
				assetAutomationType?:
					| ''
					| 'TEXT_ASSET_AUTOMATION'
					| 'GENERATE_VERTICAL_YOUTUBE_VIDEOS'
					| 'GENERATE_SHORTER_YOUTUBE_VIDEOS'
					| 'GENERATE_LANDING_PAGE_PREVIEW'
					| 'GENERATE_LANDING_PAGE_TEXT'
					| 'GENERATE_ENHANCED_YOUTUBE_VIDEOS'
					| 'GENERATE_IMAGE_ENHANCEMENT'
					| 'GENERATE_IMAGE_EXTRACTION'
					| 'GENERATE_DESIGN_VERSIONS_FOR_IMAGES'
					| 'FINAL_URL_EXPANSION_TEXT_ASSET_AUTOMATION'
					| 'GENERATE_VIDEOS_FROM_OTHER_ASSETS'
					| 'GENERATE_ANIMATED_IMAGES_FROM_OTHER_ASSETS'
					| 'AUTOMATED_VIDEO_CRAWL';
				/**
				 * The opt-in/out status of asset automation type.
				 */
				assetAutomationStatus?: '' | 'OPTED_IN' | 'OPTED_OUT';
				/**
				 * Settings for automated video crawling.
				 */
				automatedVideoCrawlSetting?: {
					/**
					 * The list of info to be included for crawling.
					 */
					automatedVideoCrawlInfos?: {
						/**
						 * The URL to be included for crawling.
						 */
						url?: string;
						/**
						 * The type of source this info block represents.
						 */
						sourcePlatform?: '' | 'LANDING_PAGE' | 'SOCIAL' | 'YOUTUBE';
						/**
						 * Whether the user has checked this source and opted in for automated video crawling.
						 */
						enabled?: boolean;
					}[];
				};
			}[];
			/**
			 * Keyword match type of Campaign. Set to BROAD to set broad matching for all keywords in a campaign.
			 */
			keywordMatchType?: '' | 'BROAD';
			/**
			 * Immutable. Whether Brand Guidelines are enabled for this Campaign. Only applicable to Performance Max campaigns. If enabled, business name and logo assets must be linked as CampaignAssets instead of AssetGroupAssets. Writable only at campaign creation. Set to true to enable Brand Guidelines when creating a new Performance Max campaign. Immutable after creation. This field cannot be modified using standard update operations after the campaign has been created. For existing campaigns: To enable Brand Guidelines on a campaign after it has been created, use the CampaignService.EnablePMaxBrandGuidelines method, which is a separate operation. It is not possible to disable Brand Guidelines for an existing campaign. Incompatible with Travel Goals: This feature is not supported for Performance Max campaigns with Travel Goals. Attempting to set this field to true for a Travel Goals campaign will result in an error.
			 */
			brandGuidelinesEnabled?: boolean;
			/**
			 * These settings control how your brand appears in automatically generated assets and formats within this campaign. Note: These settings can only be used for Performance Max campaigns that have Brand Guidelines enabled.
			 */
			brandGuidelines?: {
				/**
				 * The main brand color, entered as a hex code (e.g., #00ff00). You must provide the mainColor if you provide an accentColor.
				 */
				mainColor?: string;
				/**
				 * The accent brand color, entered as a hex code (e.g., #00ff00). You must provide the accentColor if you provide a mainColor.
				 */
				accentColor?: string;
				/**
				 * The brand's font family, one of the supported Google Fonts. The value is case sensitive.
				 */
				predefinedFontFamily?:
					| ''
					| 'Open Sans'
					| 'Roboto'
					| 'Montserrat'
					| 'Poppins'
					| 'Lato'
					| 'Oswald'
					| 'Playfair Display'
					| 'Roboto Slab';
			};
			/**
			 * Settings to control automatically generated text assets. Only available in Performance Max and Search campaigns (Brand Guidelines does not need to be enabled).
			 */
			textGuidelines?: {
				/**
				 * Exact words or phrases that will be excluded from generated text assets. At most 25 exclusions may be provided. Valid exclusions may contain a maximum of 30 characters.
				 *
				 * Items: A single term exclusion.
				 */
				termExclusions?: string[];
				/**
				 * Freeform instructions that will be used to guide text asset generation using LLM inference. At most 40 restrictions may be provided.
				 */
				messagingRestrictions?: {
					/**
					 * Freeform instructions to guide text asset generation using LLM inference. Valid instructions may contain a maximum of 300 characters.
					 */
					restrictionText?: string;
					/**
					 * Determines how the guideline is applied. Only `RESTRICTION_BASED_EXCLUSION` is currently supported.
					 */
					restrictionType?: '' | 'RESTRICTION_BASED_EXCLUSION';
				}[];
			};
			/**
			 * Third-Party integration partners.
			 */
			thirdPartyIntegrationPartners?: {
				/**
				 * Third party integration partners for YouTube viewability verification for this Campaign.
				 */
				viewabilityIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for YouTube viewability verification.
					 */
					viewabilityIntegrationPartner?:
						| ''
						| 'DOUBLE_VERIFY'
						| 'INTEGRAL_AD_SCIENCE'
						| 'ZEFR';
					/**
					 * Third party partner data for YouTube viewability verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					viewabilityIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for Brand Lift verification for this Campaign.
				 */
				brandLiftIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for Brand Lift verification.
					 */
					brandLiftIntegrationPartner?:
						| ''
						| 'KANTAR_MILLWARD_BROWN'
						| 'DYNATA'
						| 'INTAGE'
						| 'MACROMILL';
					/**
					 * Third party partner data for YouTube Brand Lift verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					brandLiftIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for brand safety verification for this Campaign.
				 */
				brandSafetyIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for brand safety verification.
					 */
					brandSafetyIntegrationPartner?:
						| ''
						| 'DOUBLE_VERIFY'
						| 'INTEGRAL_AD_SCIENCE'
						| 'ZEFR';
					/**
					 * Third party partner data for YouTube brand safety verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					brandSafetyIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
				}[];
				/**
				 * Third party integration partners for reach verification for this Campaign.
				 */
				reachIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for reach verification.
					 */
					reachIntegrationPartner?:
						| ''
						| 'NIELSEN'
						| 'COMSCORE'
						| 'KANTAR_MILLWARD_BROWN'
						| 'VIDEO_RESEARCH'
						| 'GEMIUS'
						| 'MEDIA_SCOPE'
						| 'AUDIENCE_PROJECT'
						| 'VIDEO_AMP'
						| 'ISPOT_TV';
					/**
					 * Third party partner data for YouTube Reach verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					reachIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for YouTube conversion attribution verification for this Campaign.
				 */
				conversionAttributionIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for YouTube conversion attribution verification.
					 */
					conversionAttributionIntegrationPartner?: '' | 'TRANSUNION';
					/**
					 * Third party partner data for YouTube conversion attribution verification.
					 */
					conversionAttributionIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
				}[];
			};
			/**
			 * Settings for AI Max in Search and Shopping campaigns.
			 */
			aiMaxSetting?: {
				/**
				 * Controls whether or not AI Max features are served for this campaign. Individual AI Max features are enabled or disabled by their respective settings. But if enableAiMax is set to false or cleared, then no AI Max features will serve for this campaign, regardless of the other settings. Supported in Search and Shopping campaigns. For Search campaigns, Search Term Matching is enabled by default when AI Max is enabled, and can be disabled at the ad group level. For Shopping campaigns, Text customization is always enabled when AI Max is enabled.
				 */
				enableAiMax?: boolean;
			};
			/**
			 * The advertiser should self-declare whether this campaign contains political advertising content targeted towards the European Union.
			 */
			containsEuPoliticalAdvertising?:
				| ''
				| 'CONTAINS_EU_POLITICAL_ADVERTISING'
				| 'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING';
			/**
			 * Whether VTC (View-through Conversion) optimization is enabled for this campaign. Only allowed for certain Demand Gen and App Campaigns.
			 */
			viewThroughConversionOptimizationEnabled?: boolean;
			/**
			 * The resource name of the portfolio bidding strategy used by the campaign. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			biddingStrategy?: string;
			/**
			 * Commission is an automatic bidding strategy in which the advertiser pays a certain portion of the conversion value. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			commission?: {
				/**
				 * Commission rate defines the portion of the conversion value that the advertiser will be billed. A commission rate of x should be passed into this field as (x * 1,000,000). For example, 106,000 represents a commission rate of 0.106 (10.6%).
				 */
				commissionRateMicros?: number;
			};
			/**
			 * Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpa?: Record<string, JSONValue>;
			/**
			 * Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpc?: {
				/**
				 * Whether bids are to be enhanced based on conversion optimizer data.
				 */
				enhancedCpcEnabled?: boolean;
			};
			/**
			 * Manual impression-based bidding where user pays per thousand impressions. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpm?: Record<string, JSONValue>;
			/**
			 * View based bidding where user pays per video view. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpv?: Record<string, JSONValue>;
			/**
			 * The maximize conversions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			maximizeConversions?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidFloorMicros?: number;
				/**
				 * The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.
				 */
				targetCpaMicros?: number;
			};
			/**
			 * Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			maximizeConversionValue?: {
				/**
				 * The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.
				 */
				targetRoas?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.
				 */
				cpcBidFloorMicros?: number;
				/**
				 * The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS.
				 */
				targetRoasTolerancePercentMillis?: number;
			};
			/**
			 * Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpa?: {
				/**
				 * Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.
				 */
				targetCpaMicros?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidFloorMicros?: number;
			};
			/**
			 * Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetImpressionShare?: {
				/**
				 * The targeted location on the search results page.
				 */
				location?: '' | 'ANYWHERE_ON_PAGE' | 'TOP_OF_PAGE' | 'ABSOLUTE_TOP_OF_PAGE';
				/**
				 * The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.
				 */
				locationFractionMicros?: number;
				/**
				 * The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.
				 */
				cpcBidCeilingMicros?: number;
			};
			/**
			 * Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS). Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetRoas?: {
				/**
				 * Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.
				 */
				targetRoas?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.
				 */
				cpcBidFloorMicros?: number;
				/**
				 * The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. This field is only mutable for portfolio bidding strategies.
				 */
				targetRoasTolerancePercentMillis?: number;
			};
			/**
			 * Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetSpend?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.
				 */
				cpcBidCeilingMicros?: number;
			};
			/**
			 * Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			percentCpc?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bidCeiling undefined.
				 */
				cpcBidCeilingMicros?: number;
				/**
				 * Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpcBidCeilingMicros, but the average bid amount for a campaign should not.
				 */
				enhancedCpcEnabled?: boolean;
			};
			/**
			 * A bidding strategy that automatically optimizes cost per thousand impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpm?: {
				/**
				 * Target Frequency bidding goal details.
				 */
				targetFrequencyGoal?: {
					/**
					 * Target Frequency count representing how many times you want to reach a single user.
					 */
					targetCount?: number;
					/**
					 * Time window expressing the period over which you want to reach the specified target_count.
					 */
					timeUnit?: '' | 'WEEKLY' | 'MONTHLY';
				};
			};
			/**
			 * A manual bidding strategy with a fixed CPM. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			fixedCpm?: {
				/**
				 * Fixed CPM bidding goal. Determines the exact bidding optimization parameters.
				 */
				goal?: '' | 'REACH' | 'TARGET_FREQUENCY';
				/**
				 * Target frequency bidding goal details.
				 */
				targetFrequencyInfo?: {
					/**
					 * Target frequency count represents the number of times an advertiser wants to show the ad to target a single user.
					 */
					targetCount?: number;
					/**
					 * Time window expressing the period over which you want to reach the specified target_count.
					 */
					timeUnit?: '' | 'MONTHLY';
				};
			};
			/**
			 * Target CPV (cost per view) bidding strategy. An automated bidding strategy that sets bids to optimize performance given the target CPV you set. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpv?: Record<string, JSONValue>;
			/**
			 * An automated bidding strategy that sets bids to help get as many clicks as possible at the target cost-per-click (CPC) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpc?: {
				/**
				 * Average CPC target. This target should be greater than or equal to minimum billable unit based on the currency for the account.
				 */
				targetCpcMicros?: number;
			};
		};
		/**
		 * Remove operation: A resource name for the removed campaign is expected, in this format: `customers/{customerId}/campaigns/{campaignId}` Union field `operation`: set only one of `create`, `update`, `remove`.
		 */
		remove?: string;
		/**
		 * Fields of `update` to modify, as a comma-separated list of camelCase paths (for example `status,name`). Required with `update`; omit for `create` and `remove`. A field listed here and left empty in `update` is cleared.
		 */
		updateMask?: string;
	}[];
	/**
	 * If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.
	 */
	partialFailure?: boolean;
	/**
	 * If true, the request is validated but not executed. Only errors are returned, not results.
	 */
	validateOnly?: boolean;
	/**
	 * The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.
	 */
	responseContentType?: '' | 'RESOURCE_NAME_ONLY' | 'MUTABLE_RESOURCE';
};

export type MutateCampaignsOutput = {
	/**
	 * All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.
	 */
	results?: {
		/**
		 * Returned for successful operations.
		 */
		resourceName?: string;
		/**
		 * The mutated campaign with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".
		 */
		campaign?: {
			/**
			 * Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customerId}/campaigns/{campaignId}`.
			 */
			resourceName?: string;
			/**
			 * Output only. The ID of the campaign. Returned as a string.
			 */
			id?: string;
			/**
			 * The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.
			 */
			name?: string;
			/**
			 * Output only. The primary status of the campaign. Provides insight into why a campaign is not serving or not serving optimally. Modification to the campaign and its related entities might take a while to be reflected in this status. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, PAUSED, REMOVED, ENDED, PENDING, MISCONFIGURED, LIMITED, LEARNING, NOT_ELIGIBLE.
			 */
			primaryStatus?: string;
			/**
			 * Output only. The primary status reasons of the campaign. Provides insight into why a campaign is not serving or not serving optimally. These reasons are aggregated to determine an overall CampaignPrimaryStatus.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_REMOVED, CAMPAIGN_PAUSED, CAMPAIGN_PENDING, CAMPAIGN_ENDED, CAMPAIGN_DRAFT, BIDDING_STRATEGY_MISCONFIGURED, BIDDING_STRATEGY_LIMITED, BIDDING_STRATEGY_LEARNING, BIDDING_STRATEGY_CONSTRAINED, BUDGET_CONSTRAINED, BUDGET_MISCONFIGURED, SEARCH_VOLUME_LIMITED, AD_GROUPS_PAUSED, NO_AD_GROUPS, KEYWORDS_PAUSED, NO_KEYWORDS, AD_GROUP_ADS_PAUSED, NO_AD_GROUP_ADS, HAS_ADS_LIMITED_BY_POLICY, HAS_ADS_DISAPPROVED, MOST_ADS_UNDER_REVIEW, MISSING_LEAD_FORM_EXTENSION, MISSING_CALL_EXTENSION, LEAD_FORM_EXTENSION_UNDER_REVIEW, LEAD_FORM_EXTENSION_DISAPPROVED, CALL_EXTENSION_UNDER_REVIEW, CALL_EXTENSION_DISAPPROVED, NO_MOBILE_APPLICATION_AD_GROUP_CRITERIA, CAMPAIGN_GROUP_PAUSED, CAMPAIGN_GROUP_ALL_GROUP_BUDGETS_ENDED, APP_NOT_RELEASED, APP_PARTIALLY_RELEASED, HAS_ASSET_GROUPS_DISAPPROVED, HAS_ASSET_GROUPS_LIMITED_BY_POLICY, MOST_ASSET_GROUPS_UNDER_REVIEW, NO_ASSET_GROUPS, ASSET_GROUPS_PAUSED, MISSING_LOCATION_TARGETING, CAMPAIGN_NOT_BOOKED, BOOKING_HOLD_EXPIRING, BOOKING_HOLD_EXPIRED, BOOKING_CANCELLED.
			 */
			primaryStatusReasons?: string[];
			/**
			 * The status of the campaign. When a new campaign is added, the status defaults to ENABLED. One of UNSPECIFIED, UNKNOWN, ENABLED, PAUSED, REMOVED.
			 */
			status?: string;
			/**
			 * Output only. The ad serving status of the campaign. One of UNSPECIFIED, UNKNOWN, SERVING, NONE, ENDED, PENDING, SUSPENDED.
			 */
			servingStatus?: string;
			/**
			 * The bidding strategy system status. One of UNSPECIFIED, UNKNOWN, ENABLED, LEARNING_NEW, LEARNING_SETTING_CHANGE, LEARNING_BUDGET_CHANGE, LEARNING_COMPOSITION_CHANGE, LEARNING_CONVERSION_TYPE_CHANGE, LEARNING_CONVERSION_SETTING_CHANGE, LIMITED_BY_CPC_BID_CEILING, LIMITED_BY_CPC_BID_FLOOR, LIMITED_BY_DATA, LIMITED_BY_BUDGET, LIMITED_BY_LOW_PRIORITY_SPEND, LIMITED_BY_LOW_QUALITY, LIMITED_BY_INVENTORY, MISCONFIGURED_ZERO_ELIGIBILITY, MISCONFIGURED_CONVERSION_TYPES, MISCONFIGURED_CONVERSION_SETTINGS, MISCONFIGURED_SHARED_BUDGET, MISCONFIGURED_STRATEGY_TYPE, PAUSED, UNAVAILABLE, MULTIPLE_LEARNING, MULTIPLE_LIMITED, MULTIPLE_MISCONFIGURED, MULTIPLE.
			 */
			biddingStrategySystemStatus?: string;
			/**
			 * The ad serving optimization status. One of UNSPECIFIED, UNKNOWN, OPTIMIZE, CONVERSION_OPTIMIZE, ROTATE, ROTATE_INDEFINITELY, UNAVAILABLE.
			 */
			adServingOptimizationStatus?: string;
			/**
			 * The advertising channel type. One of UNSPECIFIED, UNKNOWN, SEARCH, DISPLAY, SHOPPING, HOTEL, VIDEO, MULTI_CHANNEL, LOCAL, SMART, PERFORMANCE_MAX, LOCAL_SERVICES, TRAVEL, DEMAND_GEN.
			 */
			advertisingChannelType?: string;
			/**
			 * The advertising channel sub type. One of UNSPECIFIED, UNKNOWN, SEARCH_MOBILE_APP, DISPLAY_MOBILE_APP, SEARCH_EXPRESS, DISPLAY_EXPRESS, SHOPPING_SMART_ADS, DISPLAY_GMAIL_AD, DISPLAY_SMART_CAMPAIGN, VIDEO_ACTION, VIDEO_NON_SKIPPABLE, APP_CAMPAIGN, APP_CAMPAIGN_FOR_ENGAGEMENT, LOCAL_CAMPAIGN, SHOPPING_COMPARISON_LISTING_ADS, SMART_CAMPAIGN, VIDEO_SEQUENCE, APP_CAMPAIGN_FOR_PRE_REGISTRATION, VIDEO_REACH_TARGET_FREQUENCY, TRAVEL_ACTIVITIES, YOUTUBE_AUDIO.
			 */
			advertisingChannelSubType?: string;
			/**
			 * The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.
			 */
			trackingUrlTemplate?: string;
			/**
			 * The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.
			 */
			urlCustomParameters?: {
				/**
				 * The key matching the parameter tag name.
				 */
				key?: string;
				/**
				 * The value to be substituted.
				 */
				value?: string;
			}[];
			/**
			 * The Local Services Campaign related settings.
			 */
			localServicesCampaignSettings?: {
				/**
				 * Categorical level bids associated with MANUAL_CPA bidding strategy.
				 */
				categoryBids?: {
					/**
					 * Category for which the bid will be associated with. For example, xcat:serviceAreaBusinessPlumber.
					 */
					categoryId?: string;
					/**
					 * Manual CPA bid for the category. Bid must be greater than the reserve price associated for that category. Value is in micros and in the advertiser's currency. Returned as a string.
					 */
					manualCpaBidMicros?: string;
					/**
					 * Target CPA bid for the category. Value is in micros and in the advertiser's currency. Returned as a string.
					 */
					targetCpaBidMicros?: string;
				}[];
			};
			/**
			 * Settings for Travel campaign.
			 */
			travelCampaignSettings?: {
				/**
				 * Immutable. The Travel account ID associated with the Travel campaign. Returned as a string.
				 */
				travelAccountId?: string;
			};
			/**
			 * Settings for Demand Gen campaign.
			 */
			demandGenCampaignSettings?: {
				/**
				 * Immutable. Specifies whether this campaign uses upgraded targeting options. When this field is set to `true`, you can use location and language targeting at the ad group level as opposed to the standard campaign-level targeting. This field defaults to `true`, and can only be set when creating a campaign.
				 */
				upgradedTargeting?: boolean;
			};
			/**
			 * Settings for Video campaign.
			 */
			videoCampaignSettings?: {
				/**
				 * Container for video ads sequencing definition.
				 */
				videoAdSequence?: {
					/**
					 * The list of sequence steps and data associated with them.
					 */
					steps?: {
						/**
						 * The ID of this sequence step. Returned as a string.
						 */
						videoAdSequenceStepId?: string;
						/**
						 * The ID of the Asset for this step. The asset must be type YOUTUBE_VIDEO. Returned as a string.
						 */
						assetId?: string;
						/**
						 * The ad group type. One of UNSPECIFIED, UNKNOWN, SEARCH_STANDARD, DISPLAY_STANDARD, SHOPPING_PRODUCT_ADS, HOTEL_ADS, SHOPPING_SMART_ADS, VIDEO_BUMPER, VIDEO_TRUE_VIEW_IN_STREAM, VIDEO_TRUE_VIEW_IN_DISPLAY, VIDEO_NON_SKIPPABLE_IN_STREAM, SEARCH_DYNAMIC_ADS, SHOPPING_COMPARISON_LISTING_ADS, PROMOTED_HOTEL_ADS, VIDEO_RESPONSIVE, VIDEO_EFFICIENT_REACH, SMART_CAMPAIGN_ADS, TRAVEL_ADS, YOUTUBE_AUDIO.
						 */
						adGroupType?: string;
						/**
						 * The ID of the previous step. This field is required for all steps except the first one. It must point to a step that appears in the step definition list before this step. Returned as a string.
						 */
						previousStepId?: string;
						/**
						 * The previous step interaction type. One of UNSPECIFIED, UNKNOWN, PAID_VIEW, SKIP, IMPRESSION, ENGAGED_IMPRESSION.
						 */
						previousStepInteractionType?: string;
					}[];
					/**
					 * The minimum duration. One of UNSPECIFIED, UNKNOWN, WEEK, MONTH.
					 */
					minimumDuration?: string;
				};
				/**
				 * Ad category self-disclosure for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.
				 */
				reservationAdCategorySelfDisclosure?: {
					/**
					 * The campaign is expected to contain gambling-related ads.
					 */
					gambling?: boolean;
					/**
					 * The campaign is expected to contain alcohol-related ads.
					 */
					alcohol?: boolean;
					/**
					 * The campaign is expected to contain politics-related ads.
					 */
					politics?: boolean;
				};
				/**
				 * Output only. Booking information for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.
				 */
				bookingDetails?: {
					/**
					 * Output only. The status of the booking. One of UNSPECIFIED, UNKNOWN, BOOKED, HELD, CAMPAIGN_ENDED, HOLD_EXPIRED, BOOKING_CANCELLED.
					 */
					status?: string;
					/**
					 * Output only. Time until which booked inventory will be held or has been held for this campaign. Available for status HELD and HOLD_EXPIRED. Format is "yyyy-MM-dd HH:mm:ss" in the customer's time zone.
					 */
					holdExpirationDateTime?: string;
					/**
					 * Output only. Time when the booked inventory of this campaign will be cancelled or has been cancelled. Available for primary status NOT_ELIGIBLE if the campaign will be cancelled and for primary status reason BOOKING_CANCELLED. Format is "yyyy-MM-dd HH:mm:ss" in the customer's time zone.
					 */
					cancellationDateTime?: string;
				};
				/**
				 * Inventory control for video responsive ads in reach campaigns. Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.
				 */
				videoAdInventoryControl?: {
					/**
					 * Determine if video responsive ads can be used for in-stream video ads.
					 */
					allowInStream?: boolean;
					/**
					 * Determine if video responsive ads can be used for in-feed video ads.
					 */
					allowInFeed?: boolean;
					/**
					 * Determine if video responsive ads can be used as shorts format.
					 */
					allowShorts?: boolean;
					/**
					 * Determine if video responsive ads can be used for non-skippable in-stream ads. This is only available for campaigns that allow mixing of non-skippable with other formats (Video reach campaign with Target Frequency bidding strategy goal).
					 */
					allowNonSkippableInStream?: boolean;
				};
				/**
				 * Format-restricting control enabling usage of video responsive ads in format defined Video campaigns (for example, non-skippable). Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.
				 */
				videoAdFormatControl?: {
					/**
					 * The format restriction. One of UNSPECIFIED, UNKNOWN, NON_SKIPPABLE_IN_STREAM.
					 */
					formatRestriction?: string;
					/**
					 * Restrictions for non-skippable format.
					 */
					nonSkippableInStreamRestrictions?: {
						/**
						 * The min duration. One of UNSPECIFIED, UNKNOWN, MIN_DURATION_FIVE_SECONDS, MIN_DURATION_SEVEN_SECONDS, MIN_DURATION_SIXTEEN_SECONDS, MIN_DURATION_THIRTY_ONE_SECONDS.
						 */
						minDuration?: string;
						/**
						 * The max duration. One of UNSPECIFIED, UNKNOWN, MAX_DURATION_FIFTEEN_SECONDS, MAX_DURATION_THIRTY_SECONDS, MAX_DURATION_SIXTY_SECONDS.
						 */
						maxDuration?: string;
					};
				};
			};
			/**
			 * Settings for Performance Max campaign.
			 */
			pmaxCampaignSettings?: {
				/**
				 * Overrides of brand targeting for various ad types.
				 */
				brandTargetingOverrides?: {
					/**
					 * If true, brand exclusions are ignored for Shopping ads.
					 */
					ignoreExclusionsForShoppingAds?: boolean;
				};
				/**
				 * The Local Services Campaign related settings. Only updates are available for existing Local Services Pmax campaigns.
				 */
				localServicesPmaxCampaignSettings?: {
					/**
					 * Whether to use navigational query filter.
					 */
					navigationalQueryLeadsEnabled?: boolean;
					/**
					 * Founding year of the business. Returned as a string.
					 */
					foundingYear?: string;
					/**
					 * Immutable. Country code of the Local Services Ad. Set once during Ad Creation and used to determine verification requirements and validate location criterion selection; upper-case, two-letter codes as defined by ISO-3166.
					 */
					countryCode?: string;
					/**
					 * List of phone numbers associated with the provider.
					 */
					phoneNumbers?: {
						/**
						 * The phone number.
						 */
						phoneNumber?: string;
						/**
						 * Upper-case, two-letter codes as defined by ISO-3166.
						 */
						countryCode?: string;
						/**
						 * The type of the phone number. One of UNSPECIFIED, UNKNOWN, DESTINATION_PHONE_NUMBER_FOR_ADS, DESTINATION_PHONE_NUMBER_FOR_SMS_ONLY, DESTINATION_PHONE_NUMBER_FOR_WHATSAPP_ONLY.
						 */
						phoneNumberType?: string;
					}[];
				};
				/**
				 * Output only. Indicates whether the Performance Max campaign is a Local Services campaign.
				 */
				localServicesEnabled?: boolean;
			};
			/**
			 * Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.
			 */
			realTimeBiddingSetting?: {
				/**
				 * Whether the campaign is opted in to real-time bidding.
				 */
				optIn?: boolean;
			};
			/**
			 * The network settings for the campaign.
			 */
			networkSettings?: {
				/**
				 * Whether ads will be served with google.com search results.
				 */
				targetGoogleSearch?: boolean;
				/**
				 * Whether ads will be served on sites in the Google Search Partners Network (requires `targetGoogleSearch` to also be `true`).
				 */
				targetSearchNetwork?: boolean;
				/**
				 * Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.
				 */
				targetContentNetwork?: boolean;
				/**
				 * Whether ads will be served on the partner network. This is available only to some select partner accounts. Unless you have been instructed to use this field, it likely does not apply to your account. This does not control whether ads will be served on Google Search Partners Network; use `targetSearchNetwork` for that instead.
				 */
				targetPartnerSearchNetwork?: boolean;
				/**
				 * Whether ads will be served on YouTube.
				 */
				targetYoutube?: boolean;
				/**
				 * Whether ads will be served on the Google TV network.
				 */
				targetGoogleTvNetwork?: boolean;
			};
			/**
			 * The hotel setting for the campaign.
			 */
			hotelSetting?: {
				/**
				 * The linked Hotel Center account. Returned as a string.
				 */
				hotelCenterId?: string;
				/**
				 * Disable the optional hotel setting. This field is currently supported only for Demand Gen campaigns.
				 */
				disableHotelSetting?: boolean;
			};
			/**
			 * The setting for controlling Dynamic Search Ads (DSA).
			 */
			dynamicSearchAdsSetting?: {
				/**
				 * Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".
				 */
				domainName?: string;
				/**
				 * Required. The language code specifying the language of the domain, for example, "en".
				 */
				languageCode?: string;
				/**
				 * Whether the campaign uses advertiser supplied URLs exclusively.
				 */
				useSuppliedUrlsOnly?: boolean;
			};
			/**
			 * The setting for controlling Shopping campaigns.
			 */
			shoppingSetting?: {
				/**
				 * ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns. Returned as a string.
				 */
				merchantId?: string;
				/**
				 * Feed label of products to include in the campaign. Valid feed labels may contain a maximum of 20 characters including uppercase letters, numbers, hyphens, and underscores. If you previously used the deprecated `salesCountry` in the two-letter country code (`XX`) format, the `feedLabel` field should be used instead. For more information see the [feed label](https://support.google.com/merchants/answer/12453549) support article.
				 */
				feedLabel?: string;
				/**
				 * Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive.
				 */
				campaignPriority?: number;
				/**
				 * Whether to include local products.
				 */
				enableLocal?: boolean;
				/**
				 * Immutable. Whether to target Vehicle Listing inventory. This field is no longer supported. Use Performance Max or Shopping campaigns with `listingType` to target Vehicle Listing inventory.
				 */
				useVehicleInventory?: boolean;
				/**
				 * The list of Google Ads accounts IDs of advertising partners cooperating within the campaign. This feature is currently available only for accounts having an advertising partner link. Once set, the field is immutable. This feature is currently supported only for Performance Max, Shopping, Search and Demand Gen campaign types. Returned as a string.
				 *
				 * Items: A single advertising partner id.
				 */
				advertisingPartnerIds?: string[];
				/**
				 * Disable the optional product feed. This field is currently supported only for Demand Gen campaigns. See https://support.google.com/google-ads/answer/13721750 to learn more about this feature.
				 */
				disableProductFeed?: boolean;
				/**
				 * If true, brand exclusions are ignored for Shopping ads. Only supported for Shopping campaigns.
				 */
				ignoreBrandExclusionInShoppingAds?: boolean;
			};
			/**
			 * Setting for targeting related features.
			 */
			targetingSetting?: {
				/**
				 * The per-targeting-dimension setting to restrict the reach of your campaign or ad group.
				 */
				targetRestrictions?: {
					/**
					 * The targeting dimension that these settings apply to. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.
					 */
					targetingDimension?: string;
					/**
					 * Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.
					 */
					bidOnly?: boolean;
				}[];
				/**
				 * The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.
				 */
				targetRestrictionOperations?: {
					/**
					 * Type of list operation to perform. One of UNSPECIFIED, UNKNOWN, ADD, REMOVE.
					 */
					operator?: string;
					/**
					 * The target restriction being added to or removed from the list.
					 */
					value?: {
						/**
						 * The targeting dimension that these settings apply to. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.
						 */
						targetingDimension?: string;
						/**
						 * Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.
						 */
						bidOnly?: boolean;
					};
				}[];
			};
			/**
			 * Immutable. Setting for audience related features.
			 */
			audienceSetting?: {
				/**
				 * Immutable. If true, this campaign uses an Audience resource for audience targeting. If false, this campaign may use audience segment criteria instead.
				 */
				useAudienceGrouped?: boolean;
			};
			/**
			 * The setting for ads geotargeting.
			 */
			geoTargetTypeSetting?: {
				/**
				 * The positive geo target type. One of UNSPECIFIED, UNKNOWN, PRESENCE_OR_INTEREST, SEARCH_INTEREST, PRESENCE.
				 */
				positiveGeoTargetType?: string;
				/**
				 * The negative geo target type. One of UNSPECIFIED, UNKNOWN, PRESENCE_OR_INTEREST, PRESENCE.
				 */
				negativeGeoTargetType?: string;
			};
			/**
			 * The setting for local campaign.
			 */
			localCampaignSetting?: {
				/**
				 * The location source type for this local campaign. One of UNSPECIFIED, UNKNOWN, GOOGLE_MY_BUSINESS, AFFILIATE.
				 */
				locationSourceType?: string;
			};
			/**
			 * The setting related to App Campaign.
			 */
			appCampaignSetting?: {
				/**
				 * The bidding strategy goal type. One of UNSPECIFIED, UNKNOWN, OPTIMIZE_INSTALLS_TARGET_INSTALL_COST, OPTIMIZE_IN_APP_CONVERSIONS_TARGET_INSTALL_COST, OPTIMIZE_IN_APP_CONVERSIONS_TARGET_CONVERSION_COST, OPTIMIZE_RETURN_ON_ADVERTISING_SPEND, OPTIMIZE_PRE_REGISTRATION_CONVERSION_VOLUME, OPTIMIZE_INSTALLS_WITHOUT_TARGET_INSTALL_COST, OPTIMIZE_IN_APP_CONVERSIONS_WITHOUT_TARGET_CPA, OPTIMIZE_TOTAL_VALUE_WITHOUT_TARGET_ROAS.
				 */
				biddingStrategyGoalType?: string;
				/**
				 * Immutable. A string that uniquely identifies a mobile application.
				 */
				appId?: string;
				/**
				 * Immutable. The application store that distributes this specific app. One of UNSPECIFIED, UNKNOWN, APPLE_APP_STORE, GOOGLE_APP_STORE.
				 */
				appStore?: string;
			};
			/**
			 * Output only. The resource names of labels attached to this campaign.
			 *
			 * Items: A single label.
			 */
			labels?: string[];
			/**
			 * The experiment type. One of UNSPECIFIED, UNKNOWN, BASE, DRAFT, EXPERIMENT.
			 */
			experimentType?: string;
			/**
			 * Output only. The resource name of the base campaign of a draft or experiment campaign. For base campaigns, this is equal to `resourceName`. This field is read-only.
			 */
			baseCampaign?: string;
			/**
			 * The resource name of the campaign budget of the campaign.
			 */
			campaignBudget?: string;
			/**
			 * Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `biddingStrategy` field to create a portfolio bidding strategy. This field is read-only. One of UNSPECIFIED, UNKNOWN, COMMISSION, ENHANCED_CPC, FIXED_CPM, FIXED_SHARE_OF_VOICE, INVALID, MANUAL_CPA, MANUAL_CPC, MANUAL_CPM, MANUAL_CPV, MAXIMIZE_CONVERSIONS, MAXIMIZE_CONVERSION_VALUE, PAGE_ONE_PROMOTED, PERCENT_CPC, TARGET_CPA, TARGET_CPC, TARGET_CPM, TARGET_CPV, TARGET_IMPRESSION_SHARE, TARGET_OUTRANK_SHARE, TARGET_ROAS, TARGET_SPEND.
			 */
			biddingStrategyType?: string;
			/**
			 * Output only. Resource name of AccessibleBiddingStrategy, a read-only view of the unrestricted attributes of the attached portfolio bidding strategy identified by 'biddingStrategy'. Empty, if the campaign does not use a portfolio strategy. Unrestricted strategy attributes are available to all customers with whom the strategy is shared and are read from the AccessibleBiddingStrategy resource. In contrast, restricted attributes are only available to the owner customer of the strategy and their managers. Restricted attributes can only be read from the BiddingStrategy resource.
			 */
			accessibleBiddingStrategy?: string;
			/**
			 * The resource name of the campaign group that this campaign belongs to.
			 */
			campaignGroup?: string;
			/**
			 * The date and time when campaign started in serving. The timestamp is in the customer's time zone and in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 00:00:00 for daily granularity, time granularity is only supported for some campaign types.
			 */
			startDateTime?: string;
			/**
			 * The last day and time of the campaign in serving customer's timezone in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 23:59:59 for daily granularity, time granularity is only supported for some campaign types. On create, defaults to running indefinitely. To set an existing campaign to run indefinitely, clear this field.
			 */
			endDateTime?: string;
			/**
			 * Suffix used to append query parameters to landing pages that are served with parallel tracking. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
			/**
			 * A list that limits how often each user will see this campaign's ads.
			 */
			frequencyCaps?: {
				/**
				 * The key of a particular frequency cap. There can be no more than one frequency cap with the same key.
				 */
				key?: {
					/**
					 * The level on which the cap is to be applied (for example, ad group ad, ad group). The cap is applied to all the entities of this level. One of UNSPECIFIED, UNKNOWN, AD_GROUP_AD, AD_GROUP, CAMPAIGN.
					 */
					level?: string;
					/**
					 * The type of event that the cap applies to (for example, impression). One of UNSPECIFIED, UNKNOWN, IMPRESSION, VIDEO_VIEW.
					 */
					eventType?: string;
					/**
					 * Unit of time the cap is defined at (for example, day, week). One of UNSPECIFIED, UNKNOWN, DAY, WEEK, MONTH.
					 */
					timeUnit?: string;
					/**
					 * Number of time units the cap lasts.
					 */
					timeLength?: number;
				};
				/**
				 * Maximum number of events allowed during the time range by this cap.
				 */
				cap?: number;
			}[];
			/**
			 * Describes how unbranded pharma ads will be displayed.
			 */
			vanityPharma?: {
				/**
				 * The vanity pharma display url mode. One of UNSPECIFIED, UNKNOWN, MANUFACTURER_WEBSITE_URL, WEBSITE_DESCRIPTION.
				 */
				vanityPharmaDisplayUrlMode?: string;
				/**
				 * The text that will be displayed in display URL of the text ad when website description is the selected display mode for vanity pharma URLs. One of UNSPECIFIED, UNKNOWN, PRESCRIPTION_TREATMENT_WEBSITE_EN, PRESCRIPTION_TREATMENT_WEBSITE_ES, PRESCRIPTION_DEVICE_WEBSITE_EN, PRESCRIPTION_DEVICE_WEBSITE_ES, MEDICAL_DEVICE_WEBSITE_EN, MEDICAL_DEVICE_WEBSITE_ES, PREVENTATIVE_TREATMENT_WEBSITE_EN, PREVENTATIVE_TREATMENT_WEBSITE_ES, PRESCRIPTION_CONTRACEPTION_WEBSITE_EN, PRESCRIPTION_CONTRACEPTION_WEBSITE_ES, PRESCRIPTION_VACCINE_WEBSITE_EN, PRESCRIPTION_VACCINE_WEBSITE_ES.
				 */
				vanityPharmaText?: string;
			};
			/**
			 * Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards. This feature only applies to app campaigns that use MULTI_CHANNEL as AdvertisingChannelType and APP_CAMPAIGN or APP_CAMPAIGN_FOR_ENGAGEMENT as AdvertisingChannelSubType.
			 */
			selectiveOptimization?: {
				/**
				 * The selected set of resource names for conversion actions for optimizing this campaign.
				 *
				 * Items: A single conversion action.
				 */
				conversionActions?: string[];
			};
			/**
			 * Optimization goal setting for this campaign, which includes a set of optimization goal types.
			 */
			optimizationGoalSetting?: {
				/**
				 * The list of optimization goal types.
				 *
				 * Items: One value. One of UNSPECIFIED, UNKNOWN, CALL_CLICKS, DRIVING_DIRECTIONS, APP_PRE_REGISTRATION.
				 */
				optimizationGoalTypes?: string[];
			};
			/**
			 * Output only. Campaign-level settings for tracking information.
			 */
			trackingSetting?: {
				/**
				 * Output only. The url used for dynamic tracking.
				 */
				trackingUrl?: string;
			};
			/**
			 * Payment mode for the campaign. One of UNSPECIFIED, UNKNOWN, CLICKS, CONVERSION_VALUE, CONVERSIONS, GUEST_STAY.
			 */
			paymentMode?: string;
			/**
			 * Output only. Optimization score of the campaign. Optimization score is an estimate of how well a campaign is set to perform. It ranges from 0% (0.0) to 100% (1.0), with 100% indicating that the campaign is performing at full potential. This field is null for unscored campaigns. See "About optimization score" at https://support.google.com/google-ads/answer/9061546. This field is read-only.
			 */
			optimizationScore?: number;
			/**
			 * The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, HEADLINE, DESCRIPTION, MANDATORY_AD_TEXT, MARKETING_IMAGE, MEDIA_BUNDLE, YOUTUBE_VIDEO, BOOK_ON_GOOGLE, LEAD_FORM, PROMOTION, CALLOUT, STRUCTURED_SNIPPET, SITELINK, MOBILE_APP, HOTEL_CALLOUT, CALL, PRICE, LONG_HEADLINE, BUSINESS_NAME, SQUARE_MARKETING_IMAGE, PORTRAIT_MARKETING_IMAGE, LOGO, LANDSCAPE_LOGO, VIDEO, CALL_TO_ACTION_SELECTION, AD_IMAGE, BUSINESS_LOGO, HOTEL_PROPERTY, DEMAND_GEN_CAROUSEL_CARD, BUSINESS_MESSAGE, TALL_PORTRAIT_MARKETING_IMAGE, RELATED_YOUTUBE_VIDEOS, LANDING_PAGE_PREVIEW, LONG_DESCRIPTION, CALL_TO_ACTION, CLASSIC_DISPLAY_IMAGE, TEXT_DISCLAIMER.
			 */
			excludedParentAssetFieldTypes?: string[];
			/**
			 * The asset set types that should be excluded from this campaign. Asset set links with these types will not be inherited by this campaign from the upper level. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this campaign, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this campaign. Only LOCATION_SYNC is currently supported.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, PAGE_FEED, DYNAMIC_EDUCATION, MERCHANT_CENTER_FEED, DYNAMIC_REAL_ESTATE, DYNAMIC_CUSTOM, DYNAMIC_HOTELS_AND_RENTALS, DYNAMIC_FLIGHTS, DYNAMIC_TRAVEL, DYNAMIC_LOCAL, DYNAMIC_JOBS, LOCATION_SYNC, BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, STATIC_LOCATION_GROUP, HOTEL_PROPERTY, TRAVEL_FEED.
			 */
			excludedParentAssetSetTypes?: string[];
			/**
			 * Output only. Information about campaigns being upgraded to Performance Max.
			 */
			performanceMaxUpgrade?: {
				/**
				 * Output only. The resource name of the Performance Max campaign the campaign is upgraded to.
				 */
				performanceMaxCampaign?: string;
				/**
				 * Output only. The resource name of the legacy campaign upgraded to Performance Max.
				 */
				preUpgradeCampaign?: string;
				/**
				 * The status. One of UNSPECIFIED, UNKNOWN, UPGRADE_IN_PROGRESS, UPGRADE_COMPLETE, UPGRADE_FAILED, UPGRADE_ELIGIBLE.
				 */
				status?: string;
			};
			/**
			 * Immutable. The resource name for a set of hotel properties for Performance Max for travel goals campaigns.
			 */
			hotelPropertyAssetSet?: string;
			/**
			 * Immutable. Listing type of ads served for this campaign. Field is restricted for usage with Performance Max and Shopping campaigns. One of UNSPECIFIED, UNKNOWN, VEHICLES.
			 */
			listingType?: string;
			/**
			 * Contains the opt-in/out status of each AssetAutomationType. See documentation of each asset automation type enum for default opt in/out behavior.
			 */
			assetAutomationSettings?: {
				/**
				 * The asset automation type. One of UNSPECIFIED, UNKNOWN, TEXT_ASSET_AUTOMATION, GENERATE_VERTICAL_YOUTUBE_VIDEOS, GENERATE_SHORTER_YOUTUBE_VIDEOS, GENERATE_LANDING_PAGE_PREVIEW, GENERATE_LANDING_PAGE_TEXT, GENERATE_ENHANCED_YOUTUBE_VIDEOS, GENERATE_IMAGE_ENHANCEMENT, GENERATE_IMAGE_EXTRACTION, GENERATE_DESIGN_VERSIONS_FOR_IMAGES, FINAL_URL_EXPANSION_TEXT_ASSET_AUTOMATION, GENERATE_VIDEOS_FROM_OTHER_ASSETS, GENERATE_ANIMATED_IMAGES_FROM_OTHER_ASSETS, AUTOMATED_VIDEO_CRAWL.
				 */
				assetAutomationType?: string;
				/**
				 * The asset automation status. One of UNSPECIFIED, UNKNOWN, OPTED_IN, OPTED_OUT.
				 */
				assetAutomationStatus?: string;
				/**
				 * Settings for automated video crawling.
				 */
				automatedVideoCrawlSetting?: {
					/**
					 * The list of info to be included for crawling.
					 */
					automatedVideoCrawlInfos?: {
						/**
						 * The URL to be included for crawling.
						 */
						url?: string;
						/**
						 * The source platform. One of UNSPECIFIED, UNKNOWN, LANDING_PAGE, SOCIAL, YOUTUBE.
						 */
						sourcePlatform?: string;
						/**
						 * Whether the user has checked this source and opted in for automated video crawling.
						 */
						enabled?: boolean;
					}[];
				};
			}[];
			/**
			 * The keyword match type. One of UNSPECIFIED, UNKNOWN, BROAD.
			 */
			keywordMatchType?: string;
			/**
			 * Immutable. Whether Brand Guidelines are enabled for this Campaign. Only applicable to Performance Max campaigns. If enabled, business name and logo assets must be linked as CampaignAssets instead of AssetGroupAssets. Writable only at campaign creation. Set to true to enable Brand Guidelines when creating a new Performance Max campaign. Immutable after creation. This field cannot be modified using standard update operations after the campaign has been created. For existing campaigns: To enable Brand Guidelines on a campaign after it has been created, use the CampaignService.EnablePMaxBrandGuidelines method, which is a separate operation. It is not possible to disable Brand Guidelines for an existing campaign. Incompatible with Travel Goals: This feature is not supported for Performance Max campaigns with Travel Goals. Attempting to set this field to true for a Travel Goals campaign will result in an error.
			 */
			brandGuidelinesEnabled?: boolean;
			/**
			 * These settings control how your brand appears in automatically generated assets and formats within this campaign. Note: These settings can only be used for Performance Max campaigns that have Brand Guidelines enabled.
			 */
			brandGuidelines?: {
				/**
				 * The main brand color, entered as a hex code (e.g., #00ff00). You must provide the mainColor if you provide an accentColor.
				 */
				mainColor?: string;
				/**
				 * The accent brand color, entered as a hex code (e.g., #00ff00). You must provide the accentColor if you provide a mainColor.
				 */
				accentColor?: string;
				/**
				 * The brand's font family. Must be one of the following Google Fonts (case sensitive): Open Sans, Roboto, Montserrat, Poppins, Lato, Oswald, Playfair Display, Roboto Slab.
				 */
				predefinedFontFamily?: string;
			};
			/**
			 * Settings to control automatically generated text assets. Only available in Performance Max and Search campaigns (Brand Guidelines does not need to be enabled).
			 */
			textGuidelines?: {
				/**
				 * Exact words or phrases that will be excluded from generated text assets. At most 25 exclusions may be provided. Valid exclusions may contain a maximum of 30 characters.
				 *
				 * Items: A single term exclusion.
				 */
				termExclusions?: string[];
				/**
				 * Freeform instructions that will be used to guide text asset generation using LLM inference. At most 40 restrictions may be provided.
				 */
				messagingRestrictions?: {
					/**
					 * Freeform instructions to guide text asset generation using LLM inference. Valid instructions may contain a maximum of 300 characters.
					 */
					restrictionText?: string;
					/**
					 * The restriction type. One of UNSPECIFIED, UNKNOWN, RESTRICTION_BASED_EXCLUSION.
					 */
					restrictionType?: string;
				}[];
			};
			/**
			 * Third-Party integration partners.
			 */
			thirdPartyIntegrationPartners?: {
				/**
				 * Third party integration partners for YouTube viewability verification for this Campaign.
				 */
				viewabilityIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for YouTube viewability verification. One of UNSPECIFIED, UNKNOWN, DOUBLE_VERIFY, INTEGRAL_AD_SCIENCE, ZEFR.
					 */
					viewabilityIntegrationPartner?: string;
					/**
					 * Third party partner data for YouTube viewability verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					viewabilityIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for Brand Lift verification for this Campaign.
				 */
				brandLiftIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for Brand Lift verification. One of UNSPECIFIED, UNKNOWN, KANTAR_MILLWARD_BROWN, DYNATA, INTAGE, MACROMILL.
					 */
					brandLiftIntegrationPartner?: string;
					/**
					 * Third party partner data for YouTube Brand Lift verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					brandLiftIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for brand safety verification for this Campaign.
				 */
				brandSafetyIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for brand safety verification. One of UNSPECIFIED, UNKNOWN, DOUBLE_VERIFY, INTEGRAL_AD_SCIENCE, ZEFR.
					 */
					brandSafetyIntegrationPartner?: string;
					/**
					 * Third party partner data for YouTube brand safety verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					brandSafetyIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
				}[];
				/**
				 * Third party integration partners for reach verification for this Campaign.
				 */
				reachIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for reach verification. One of UNSPECIFIED, UNKNOWN, NIELSEN, COMSCORE, KANTAR_MILLWARD_BROWN, VIDEO_RESEARCH, GEMIUS, MEDIA_SCOPE, AUDIENCE_PROJECT, VIDEO_AMP, ISPOT_TV.
					 */
					reachIntegrationPartner?: string;
					/**
					 * Third party partner data for YouTube Reach verification. This is optional metadata for partners to join or attach data to Ads campaigns.
					 */
					reachIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
					/**
					 * If true, then cost data will be shared with this vendor.
					 */
					shareCost?: boolean;
				}[];
				/**
				 * Third party integration partners for YouTube conversion attribution verification for this Campaign.
				 */
				conversionAttributionIntegrationPartners?: {
					/**
					 * Allowed third party integration partners for YouTube conversion attribution verification. One of UNSPECIFIED, UNKNOWN, TRANSUNION.
					 */
					conversionAttributionIntegrationPartner?: string;
					/**
					 * Third party partner data for YouTube conversion attribution verification.
					 */
					conversionAttributionIntegrationPartnerData?: {
						/**
						 * The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.
						 */
						clientId?: string;
						/**
						 * The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.
						 */
						thirdPartyPlacementId?: string;
					};
				}[];
			};
			/**
			 * Settings for AI Max in Search and Shopping campaigns.
			 */
			aiMaxSetting?: {
				/**
				 * Controls whether or not AI Max features are served for this campaign. Individual AI Max features are enabled or disabled by their respective settings. But if enableAiMax is set to false or cleared, then no AI Max features will serve for this campaign, regardless of the other settings. Supported in Search and Shopping campaigns. For Search campaigns, Search Term Matching is enabled by default when AI Max is enabled, and can be disabled at the ad group level. For Shopping campaigns, Text customization is always enabled when AI Max is enabled.
				 */
				enableAiMax?: boolean;
				/**
				 * Output only. Search campaigns only. Indicates whether a campaign has adopted AI Max before, and is required to have AI Max enabled to adopt campaign-level text asset automation and brand list targeting in all API versions. One of UNSPECIFIED, UNKNOWN, NOT_REQUIRED, REQUIRED.
				 */
				bundlingRequired?: string;
			};
			/**
			 * The contains eu political advertising. One of UNSPECIFIED, UNKNOWN, CONTAINS_EU_POLITICAL_ADVERTISING, DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING.
			 */
			containsEuPoliticalAdvertising?: string;
			/**
			 * Output only. Types of feeds that are attached directly to this campaign.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, PAGE_FEED, DYNAMIC_EDUCATION, MERCHANT_CENTER_FEED, DYNAMIC_REAL_ESTATE, DYNAMIC_CUSTOM, DYNAMIC_HOTELS_AND_RENTALS, DYNAMIC_FLIGHTS, DYNAMIC_TRAVEL, DYNAMIC_LOCAL, DYNAMIC_JOBS, LOCATION_SYNC, BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, STATIC_LOCATION_GROUP, HOTEL_PROPERTY, TRAVEL_FEED.
			 */
			feedTypes?: string[];
			/**
			 * Whether VTC (View-through Conversion) optimization is enabled for this campaign. Only allowed for certain Demand Gen and App Campaigns.
			 */
			viewThroughConversionOptimizationEnabled?: boolean;
			/**
			 * Output only. Indicates whether this campaign is missing a declaration about whether it contains political advertising targeted towards the EU and is ineligible for any exemptions. If this field is true, use the containsEuPoliticalAdvertising field to add the required declaration. This field is read-only.
			 */
			missingEuPoliticalAdvertisingDeclaration?: boolean;
			/**
			 * Output only. The timestamp when the ACA campaign was migrated to AI Max. The timestamp is in the customer's timezone and in "yyyy-MM-dd HH:mm:ss" format.
			 */
			acaMigrationDateTime?: string;
			/**
			 * Output only. The timestamp when the Broad Match campaign was migrated to AI Max. The timestamp is in the customer's timezone and in "yyyy-MM-dd HH:mm:ss" format.
			 */
			broadMatchMigrationDateTime?: string;
			/**
			 * The resource name of the portfolio bidding strategy used by the campaign. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			biddingStrategy?: string;
			/**
			 * Commission is an automatic bidding strategy in which the advertiser pays a certain portion of the conversion value. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			commission?: {
				/**
				 * Commission rate defines the portion of the conversion value that the advertiser will be billed. A commission rate of x should be passed into this field as (x * 1,000,000). For example, 106,000 represents a commission rate of 0.106 (10.6%). Returned as a string.
				 */
				commissionRateMicros?: string;
			};
			/**
			 * Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			manualCpc?: {
				/**
				 * Whether bids are to be enhanced based on conversion optimizer data.
				 */
				enhancedCpcEnabled?: boolean;
			};
			/**
			 * The maximize conversions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			maximizeConversions?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.
				 */
				cpcBidCeilingMicros?: string;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.
				 */
				cpcBidFloorMicros?: string;
				/**
				 * The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget. Returned as a string.
				 */
				targetCpaMicros?: string;
			};
			/**
			 * Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			maximizeConversionValue?: {
				/**
				 * The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.
				 */
				targetRoas?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.
				 */
				cpcBidCeilingMicros?: string;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.
				 */
				cpcBidFloorMicros?: string;
				/**
				 * The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. Returned as a string.
				 */
				targetRoasTolerancePercentMillis?: string;
			};
			/**
			 * Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpa?: {
				/**
				 * Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account. Returned as a string.
				 */
				targetCpaMicros?: string;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.
				 */
				cpcBidCeilingMicros?: string;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.
				 */
				cpcBidFloorMicros?: string;
			};
			/**
			 * Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetImpressionShare?: {
				/**
				 * The location. One of UNSPECIFIED, UNKNOWN, ANYWHERE_ON_PAGE, TOP_OF_PAGE, ABSOLUTE_TOP_OF_PAGE.
				 */
				location?: string;
				/**
				 * The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000. Returned as a string.
				 */
				locationFractionMicros?: string;
				/**
				 * The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros. Returned as a string.
				 */
				cpcBidCeilingMicros?: string;
			};
			/**
			 * Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS). Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetRoas?: {
				/**
				 * Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.
				 */
				targetRoas?: number;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.
				 */
				cpcBidCeilingMicros?: string;
				/**
				 * Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.
				 */
				cpcBidFloorMicros?: string;
				/**
				 * The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. This field is only mutable for portfolio bidding strategies. Returned as a string.
				 */
				targetRoasTolerancePercentMillis?: string;
			};
			/**
			 * Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetSpend?: {
				/**
				 * Deprecated: The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details. Returned as a string.
				 */
				targetSpendMicros?: string;
				/**
				 * Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Returned as a string.
				 */
				cpcBidCeilingMicros?: string;
			};
			/**
			 * Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			percentCpc?: {
				/**
				 * Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bidCeiling undefined. Returned as a string.
				 */
				cpcBidCeilingMicros?: string;
				/**
				 * Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpcBidCeilingMicros, but the average bid amount for a campaign should not.
				 */
				enhancedCpcEnabled?: boolean;
			};
			/**
			 * A bidding strategy that automatically optimizes cost per thousand impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpm?: {
				/**
				 * Target Frequency bidding goal details.
				 */
				targetFrequencyGoal?: {
					/**
					 * Target Frequency count representing how many times you want to reach a single user. Returned as a string.
					 */
					targetCount?: string;
					/**
					 * The time unit. One of UNSPECIFIED, UNKNOWN, WEEKLY, MONTHLY.
					 */
					timeUnit?: string;
				};
			};
			/**
			 * A manual bidding strategy with a fixed CPM. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			fixedCpm?: {
				/**
				 * Fixed CPM bidding goal. Determines the exact bidding optimization parameters. One of UNSPECIFIED, UNKNOWN, REACH, TARGET_FREQUENCY.
				 */
				goal?: string;
				/**
				 * Target frequency bidding goal details.
				 */
				targetFrequencyInfo?: {
					/**
					 * Target frequency count represents the number of times an advertiser wants to show the ad to target a single user. Returned as a string.
					 */
					targetCount?: string;
					/**
					 * The time unit. One of UNSPECIFIED, UNKNOWN, MONTHLY.
					 */
					timeUnit?: string;
				};
			};
			/**
			 * An automated bidding strategy that sets bids to help get as many clicks as possible at the target cost-per-click (CPC) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.
			 */
			targetCpc?: {
				/**
				 * Average CPC target. This target should be greater than or equal to minimum billable unit based on the currency for the account. Returned as a string.
				 */
				targetCpcMicros?: string;
			};
		};
	}[];
	/**
	 * Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.
	 */
	partialFailureError?: {
		/**
		 * The status code (google.rpc.Code).
		 */
		code?: number;
		/**
		 * A developer-facing error message in English.
		 */
		message?: string;
		/**
		 * A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.
		 *
		 * Items: One error detail message.
		 */
		details?: Record<string, JSONValue>[];
	};
};

/**
 * Mutate campaigns
 * Creates, updates, or removes campaigns in a Google Ads account.
 */
export async function mutateCampaigns(
	this: EndpointFunctionThis,
	payload: {
		input: MutateCampaignsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateCampaignsOutput>> {
	const response = await this.endpointCaller<MutateCampaignsOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateCampaigns',
		},
		payload,
	);
	return response;
}
