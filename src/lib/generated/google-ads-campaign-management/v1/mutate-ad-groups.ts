// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateAdGroupsInput = {
	/**
	 * Required. The ID of the customer whose ad groups are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on individual ad groups. Each operation sets exactly one of `create`, `update`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.
	 */
	operations: {
		/**
		 * Create operation: a new ad group without `resourceName`. Union field `operation`: set only one of `create`, `update`, `remove`.
		 */
		create?: {
			/**
			 * Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customerId}/adGroups/{adGroupId}`.
			 */
			resourceName?: string;
			/**
			 * The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.
			 */
			name?: string;
			/**
			 * The status of the ad group.
			 */
			status?: '' | 'ENABLED' | 'PAUSED' | 'REMOVED';
			/**
			 * Immutable. The type of the ad group.
			 */
			type?:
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
			 * The ad rotation mode of the ad group.
			 */
			adRotationMode?: '' | 'OPTIMIZE' | 'ROTATE_FOREVER';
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
			 * Immutable. The campaign to which the ad group belongs.
			 */
			campaign?: string;
			/**
			 * The maximum CPC (cost-per-click) bid. This field is used when the ad group's effective bidding strategy is Manual CPC. This field is not applicable and will be ignored if the ad group's campaign is using a portfolio bidding strategy.
			 */
			cpcBidMicros?: number;
			/**
			 * The maximum CPM (cost-per-thousand viewable impressions) bid.
			 */
			cpmBidMicros?: number;
			/**
			 * The target CPA (cost-per-acquisition). If the ad group's campaign bidding strategy is TargetCpa or MaximizeConversions (with its targetCpa field set), then this field overrides the target CPA specified in the campaign's bidding strategy. Otherwise, this value is ignored.
			 */
			targetCpaMicros?: number;
			/**
			 * The CPV (cost-per-view) bid.
			 */
			cpvBidMicros?: number;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every thousand times the ad is shown.
			 */
			targetCpmMicros?: number;
			/**
			 * The target ROAS (return-on-ad-spend) for this ad group. This field lets you override the target ROAS specified in the campaign's bidding strategy, but only if the campaign is using a standard (not portfolio) `TargetRoas` strategy or a standard `MaximizeConversionValue` strategy with its `targetRoas` field set. If the campaign is using a portfolio bidding strategy, this field cannot be set and attempting to do so will result in an error. For any other bidding strategies, this value is ignored. To see the actual target ROAS being used by the ad group, considering potential overrides, query the `effectiveTargetRoas` and `effectiveTargetRoasSource` fields.
			 */
			targetRoas?: number;
			/**
			 * The percent cpc bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].
			 */
			percentCpcBidMicros?: number;
			/**
			 * The fixed amount in micros that the advertiser pays for every thousand impressions of the ad.
			 */
			fixedCpmMicros?: number;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every ad view.
			 */
			targetCpvMicros?: number;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every ad click. Overrides the target CPC configured at the campaign level.
			 */
			targetCpcMicros?: number;
			/**
			 * True if optimized targeting is enabled. Optimized Targeting is the replacement for Audience Expansion.
			 */
			optimizedTargetingEnabled?: boolean;
			/**
			 * When this value is true, demographics will be excluded from the types of targeting which are expanded when optimizedTargetingEnabled is true. When optimizedTargetingEnabled is false, this field is ignored. Default is false.
			 */
			excludeDemographicExpansion?: boolean;
			/**
			 * Lets advertisers specify a targeting dimension on which to place absolute bids. This is only applicable for campaigns that target only the display network and not search.
			 */
			displayCustomBidDimension?:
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
			 * URL template for appending params to Final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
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
				 * Immutable. If true, this ad group uses an Audience resource for audience targeting. If false, this ad group may use audience segment criteria instead.
				 */
				useAudienceGrouped?: boolean;
			};
			/**
			 * The asset field types that should be excluded from this ad group. Asset links with these field types will not be inherited by this ad group from the upper levels.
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
			 * The asset set types that should be excluded from this ad group. Asset set links with these types will not be inherited by this ad group from the upper levels. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this ad group, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this ad group. Only LOCATION_SYNC is currently supported.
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
			 * Settings for Demand Gen ad groups.
			 */
			demandGenAdGroupSettings?: {
				/**
				 * Channel controls for Demand Gen ad groups.
				 */
				channelControls?: {
					/**
					 * The channel strategy. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.
					 */
					channelStrategy?: '' | 'ALL_CHANNELS' | 'ALL_OWNED_AND_OPERATED_CHANNELS';
					/**
					 * Explicitly selected channels. This field should be set with at least one true value when present. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.
					 */
					selectedChannels?: {
						/**
						 * Whether to enable ads on the YouTube In-Stream channel.
						 */
						youtubeInStream?: boolean;
						/**
						 * Whether to enable ads on the YouTube In-Feed channel.
						 */
						youtubeInFeed?: boolean;
						/**
						 * Whether to enable ads on the YouTube Shorts channel.
						 */
						youtubeShorts?: boolean;
						/**
						 * Whether to enable ads on the Discover channel.
						 */
						discover?: boolean;
						/**
						 * Whether to enable ads on the Gmail channel.
						 */
						gmail?: boolean;
						/**
						 * Whether to enable ads on the Display channel.
						 */
						display?: boolean;
						/**
						 * Whether to enable ads on the Maps channel.
						 */
						maps?: boolean;
					};
				};
			};
			/**
			 * Settings for video ad groups.
			 */
			videoAdGroupSettings?: {
				/**
				 * The video ads sequence step settings containing step ID.
				 */
				videoAdSequence?: {
					/**
					 * The ID of this sequence step from an existing `campaign.videoCampaignSettings.videoAdSequence` definition. Only one Ad Group can point to a given `stepId`.
					 */
					stepId?: number;
				};
			};
			/**
			 * Settings for AI Max feature in standard search adgroups.
			 */
			aiMaxAdGroupSetting?: {
				/**
				 * Disable search term matching for this adgroup when AI Max is enabled. Search term matching uses broad match, asset-based, and landing page-based technology to improve reach.
				 */
				disableSearchTermMatching?: boolean;
			};
			/**
			 * Vertical ads setting feature to enable/disable ad group format controls in search campaigns. This setting requires AiMaxAdGroupSetting to be enabled and a travel feed to be attached to the campaign.
			 */
			verticalAdsFormatSetting?: {
				/**
				 * If true, text ads will be disabled for this ad group.
				 */
				disableTextAds?: boolean;
				/**
				 * If true, booking links will be enabled for this ad group.
				 */
				enableBookingLinks?: boolean;
				/**
				 * If true, vertical promotion ads will be enabled for this ad group.
				 */
				enableVerticalPromotionAds?: boolean;
			};
		};
		/**
		 * Update operation: The ad group is expected to have a valid resource name. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.
		 */
		update?: {
			/**
			 * Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customerId}/adGroups/{adGroupId}`.
			 */
			resourceName?: string;
			/**
			 * The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.
			 */
			name?: string;
			/**
			 * The status of the ad group.
			 */
			status?: '' | 'ENABLED' | 'PAUSED' | 'REMOVED';
			/**
			 * Immutable. The type of the ad group.
			 */
			type?:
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
			 * The ad rotation mode of the ad group.
			 */
			adRotationMode?: '' | 'OPTIMIZE' | 'ROTATE_FOREVER';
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
			 * Immutable. The campaign to which the ad group belongs.
			 */
			campaign?: string;
			/**
			 * The maximum CPC (cost-per-click) bid. This field is used when the ad group's effective bidding strategy is Manual CPC. This field is not applicable and will be ignored if the ad group's campaign is using a portfolio bidding strategy.
			 */
			cpcBidMicros?: number;
			/**
			 * The maximum CPM (cost-per-thousand viewable impressions) bid.
			 */
			cpmBidMicros?: number;
			/**
			 * The target CPA (cost-per-acquisition). If the ad group's campaign bidding strategy is TargetCpa or MaximizeConversions (with its targetCpa field set), then this field overrides the target CPA specified in the campaign's bidding strategy. Otherwise, this value is ignored.
			 */
			targetCpaMicros?: number;
			/**
			 * The CPV (cost-per-view) bid.
			 */
			cpvBidMicros?: number;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every thousand times the ad is shown.
			 */
			targetCpmMicros?: number;
			/**
			 * The target ROAS (return-on-ad-spend) for this ad group. This field lets you override the target ROAS specified in the campaign's bidding strategy, but only if the campaign is using a standard (not portfolio) `TargetRoas` strategy or a standard `MaximizeConversionValue` strategy with its `targetRoas` field set. If the campaign is using a portfolio bidding strategy, this field cannot be set and attempting to do so will result in an error. For any other bidding strategies, this value is ignored. To see the actual target ROAS being used by the ad group, considering potential overrides, query the `effectiveTargetRoas` and `effectiveTargetRoasSource` fields.
			 */
			targetRoas?: number;
			/**
			 * The percent cpc bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].
			 */
			percentCpcBidMicros?: number;
			/**
			 * The fixed amount in micros that the advertiser pays for every thousand impressions of the ad.
			 */
			fixedCpmMicros?: number;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every ad view.
			 */
			targetCpvMicros?: number;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every ad click. Overrides the target CPC configured at the campaign level.
			 */
			targetCpcMicros?: number;
			/**
			 * True if optimized targeting is enabled. Optimized Targeting is the replacement for Audience Expansion.
			 */
			optimizedTargetingEnabled?: boolean;
			/**
			 * When this value is true, demographics will be excluded from the types of targeting which are expanded when optimizedTargetingEnabled is true. When optimizedTargetingEnabled is false, this field is ignored. Default is false.
			 */
			excludeDemographicExpansion?: boolean;
			/**
			 * Lets advertisers specify a targeting dimension on which to place absolute bids. This is only applicable for campaigns that target only the display network and not search.
			 */
			displayCustomBidDimension?:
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
			 * URL template for appending params to Final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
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
				 * Immutable. If true, this ad group uses an Audience resource for audience targeting. If false, this ad group may use audience segment criteria instead.
				 */
				useAudienceGrouped?: boolean;
			};
			/**
			 * The asset field types that should be excluded from this ad group. Asset links with these field types will not be inherited by this ad group from the upper levels.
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
			 * The asset set types that should be excluded from this ad group. Asset set links with these types will not be inherited by this ad group from the upper levels. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this ad group, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this ad group. Only LOCATION_SYNC is currently supported.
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
			 * Settings for Demand Gen ad groups.
			 */
			demandGenAdGroupSettings?: {
				/**
				 * Channel controls for Demand Gen ad groups.
				 */
				channelControls?: {
					/**
					 * The channel strategy. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.
					 */
					channelStrategy?: '' | 'ALL_CHANNELS' | 'ALL_OWNED_AND_OPERATED_CHANNELS';
					/**
					 * Explicitly selected channels. This field should be set with at least one true value when present. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.
					 */
					selectedChannels?: {
						/**
						 * Whether to enable ads on the YouTube In-Stream channel.
						 */
						youtubeInStream?: boolean;
						/**
						 * Whether to enable ads on the YouTube In-Feed channel.
						 */
						youtubeInFeed?: boolean;
						/**
						 * Whether to enable ads on the YouTube Shorts channel.
						 */
						youtubeShorts?: boolean;
						/**
						 * Whether to enable ads on the Discover channel.
						 */
						discover?: boolean;
						/**
						 * Whether to enable ads on the Gmail channel.
						 */
						gmail?: boolean;
						/**
						 * Whether to enable ads on the Display channel.
						 */
						display?: boolean;
						/**
						 * Whether to enable ads on the Maps channel.
						 */
						maps?: boolean;
					};
				};
			};
			/**
			 * Settings for video ad groups.
			 */
			videoAdGroupSettings?: {
				/**
				 * The video ads sequence step settings containing step ID.
				 */
				videoAdSequence?: {
					/**
					 * The ID of this sequence step from an existing `campaign.videoCampaignSettings.videoAdSequence` definition. Only one Ad Group can point to a given `stepId`.
					 */
					stepId?: number;
				};
			};
			/**
			 * Settings for AI Max feature in standard search adgroups.
			 */
			aiMaxAdGroupSetting?: {
				/**
				 * Disable search term matching for this adgroup when AI Max is enabled. Search term matching uses broad match, asset-based, and landing page-based technology to improve reach.
				 */
				disableSearchTermMatching?: boolean;
			};
			/**
			 * Vertical ads setting feature to enable/disable ad group format controls in search campaigns. This setting requires AiMaxAdGroupSetting to be enabled and a travel feed to be attached to the campaign.
			 */
			verticalAdsFormatSetting?: {
				/**
				 * If true, text ads will be disabled for this ad group.
				 */
				disableTextAds?: boolean;
				/**
				 * If true, booking links will be enabled for this ad group.
				 */
				enableBookingLinks?: boolean;
				/**
				 * If true, vertical promotion ads will be enabled for this ad group.
				 */
				enableVerticalPromotionAds?: boolean;
			};
		};
		/**
		 * Remove operation: A resource name for the removed ad group is expected, in this format: `customers/{customerId}/adGroups/{adGroupId}` Union field `operation`: set only one of `create`, `update`, `remove`.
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

export type MutateAdGroupsOutput = {
	/**
	 * All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.
	 */
	results?: {
		/**
		 * Returned for successful operations.
		 */
		resourceName?: string;
		/**
		 * The mutated ad group with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".
		 */
		adGroup?: {
			/**
			 * Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customerId}/adGroups/{adGroupId}`.
			 */
			resourceName?: string;
			/**
			 * Output only. The ID of the ad group. Returned as a string.
			 */
			id?: string;
			/**
			 * The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.
			 */
			name?: string;
			/**
			 * The status of the ad group. One of UNSPECIFIED, UNKNOWN, ENABLED, PAUSED, REMOVED.
			 */
			status?: string;
			/**
			 * Immutable. The type of the ad group. One of UNSPECIFIED, UNKNOWN, SEARCH_STANDARD, DISPLAY_STANDARD, SHOPPING_PRODUCT_ADS, HOTEL_ADS, SHOPPING_SMART_ADS, VIDEO_BUMPER, VIDEO_TRUE_VIEW_IN_STREAM, VIDEO_TRUE_VIEW_IN_DISPLAY, VIDEO_NON_SKIPPABLE_IN_STREAM, SEARCH_DYNAMIC_ADS, SHOPPING_COMPARISON_LISTING_ADS, PROMOTED_HOTEL_ADS, VIDEO_RESPONSIVE, VIDEO_EFFICIENT_REACH, SMART_CAMPAIGN_ADS, TRAVEL_ADS, YOUTUBE_AUDIO.
			 */
			type?: string;
			/**
			 * The ad rotation mode of the ad group. One of UNSPECIFIED, UNKNOWN, OPTIMIZE, ROTATE_FOREVER.
			 */
			adRotationMode?: string;
			/**
			 * Output only. For draft or experiment ad groups, this field is the resource name of the base ad group from which this ad group was created. If a draft or experiment ad group does not have a base ad group, then this field is null. For base ad groups, this field equals the ad group resource name. This field is read-only.
			 */
			baseAdGroup?: string;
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
			 * Immutable. The campaign to which the ad group belongs.
			 */
			campaign?: string;
			/**
			 * The maximum CPC (cost-per-click) bid. This field is used when the ad group's effective bidding strategy is Manual CPC. This field is not applicable and will be ignored if the ad group's campaign is using a portfolio bidding strategy. Returned as a string.
			 */
			cpcBidMicros?: string;
			/**
			 * Output only. Value will be same as that of the CPC (cost-per-click) bid value when the bidding strategy is one of manual cpc, enhanced cpc, page one promoted or target outrank share, otherwise the value will be null. Returned as a string.
			 */
			effectiveCpcBidMicros?: string;
			/**
			 * The maximum CPM (cost-per-thousand viewable impressions) bid. Returned as a string.
			 */
			cpmBidMicros?: string;
			/**
			 * The target CPA (cost-per-acquisition). If the ad group's campaign bidding strategy is TargetCpa or MaximizeConversions (with its targetCpa field set), then this field overrides the target CPA specified in the campaign's bidding strategy. Otherwise, this value is ignored. Returned as a string.
			 */
			targetCpaMicros?: string;
			/**
			 * The CPV (cost-per-view) bid. Returned as a string.
			 */
			cpvBidMicros?: string;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every thousand times the ad is shown. Returned as a string.
			 */
			targetCpmMicros?: string;
			/**
			 * The target ROAS (return-on-ad-spend) for this ad group. This field lets you override the target ROAS specified in the campaign's bidding strategy, but only if the campaign is using a standard (not portfolio) `TargetRoas` strategy or a standard `MaximizeConversionValue` strategy with its `targetRoas` field set. If the campaign is using a portfolio bidding strategy, this field cannot be set and attempting to do so will result in an error. For any other bidding strategies, this value is ignored. To see the actual target ROAS being used by the ad group, considering potential overrides, query the `effectiveTargetRoas` and `effectiveTargetRoasSource` fields.
			 */
			targetRoas?: number;
			/**
			 * The percent cpc bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction]. Returned as a string.
			 */
			percentCpcBidMicros?: string;
			/**
			 * The fixed amount in micros that the advertiser pays for every thousand impressions of the ad. Returned as a string.
			 */
			fixedCpmMicros?: string;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every ad view. Returned as a string.
			 */
			targetCpvMicros?: string;
			/**
			 * Average amount in micros that the advertiser is willing to pay for every ad click. Overrides the target CPC configured at the campaign level. Returned as a string.
			 */
			targetCpcMicros?: string;
			/**
			 * True if optimized targeting is enabled. Optimized Targeting is the replacement for Audience Expansion.
			 */
			optimizedTargetingEnabled?: boolean;
			/**
			 * When this value is true, demographics will be excluded from the types of targeting which are expanded when optimizedTargetingEnabled is true. When optimizedTargetingEnabled is false, this field is ignored. Default is false.
			 */
			excludeDemographicExpansion?: boolean;
			/**
			 * Lets advertisers specify a targeting dimension on which to place absolute bids. This is only applicable for campaigns that target only the display network and not search. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.
			 */
			displayCustomBidDimension?: string;
			/**
			 * URL template for appending params to Final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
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
				 * Immutable. If true, this ad group uses an Audience resource for audience targeting. If false, this ad group may use audience segment criteria instead.
				 */
				useAudienceGrouped?: boolean;
			};
			/**
			 * Output only. The effective target CPA (cost-per-acquisition). This field is read-only. Returned as a string.
			 */
			effectiveTargetCpaMicros?: string;
			/**
			 * Output only. Source of the effective target CPA. This field is read-only. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.
			 */
			effectiveTargetCpaSource?: string;
			/**
			 * Output only. The effective target ROAS (return-on-ad-spend). This field is read-only.
			 */
			effectiveTargetRoas?: number;
			/**
			 * Output only. Source of the effective target ROAS. This field is read-only. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.
			 */
			effectiveTargetRoasSource?: string;
			/**
			 * Output only. The effective target CPC (cost-per-click). This field is read-only. Returned as a string.
			 */
			effectiveTargetCpc?: string;
			/**
			 * Output only. Source of the effective target CPC. This field is read-only. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.
			 */
			effectiveTargetCpcSource?: string;
			/**
			 * Output only. The resource names of labels attached to this ad group.
			 *
			 * Items: A single label.
			 */
			labels?: string[];
			/**
			 * The asset field types that should be excluded from this ad group. Asset links with these field types will not be inherited by this ad group from the upper levels.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, HEADLINE, DESCRIPTION, MANDATORY_AD_TEXT, MARKETING_IMAGE, MEDIA_BUNDLE, YOUTUBE_VIDEO, BOOK_ON_GOOGLE, LEAD_FORM, PROMOTION, CALLOUT, STRUCTURED_SNIPPET, SITELINK, MOBILE_APP, HOTEL_CALLOUT, CALL, PRICE, LONG_HEADLINE, BUSINESS_NAME, SQUARE_MARKETING_IMAGE, PORTRAIT_MARKETING_IMAGE, LOGO, LANDSCAPE_LOGO, VIDEO, CALL_TO_ACTION_SELECTION, AD_IMAGE, BUSINESS_LOGO, HOTEL_PROPERTY, DEMAND_GEN_CAROUSEL_CARD, BUSINESS_MESSAGE, TALL_PORTRAIT_MARKETING_IMAGE, RELATED_YOUTUBE_VIDEOS, LANDING_PAGE_PREVIEW, LONG_DESCRIPTION, CALL_TO_ACTION, CLASSIC_DISPLAY_IMAGE, TEXT_DISCLAIMER.
			 */
			excludedParentAssetFieldTypes?: string[];
			/**
			 * The asset set types that should be excluded from this ad group. Asset set links with these types will not be inherited by this ad group from the upper levels. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this ad group, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this ad group. Only LOCATION_SYNC is currently supported.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, PAGE_FEED, DYNAMIC_EDUCATION, MERCHANT_CENTER_FEED, DYNAMIC_REAL_ESTATE, DYNAMIC_CUSTOM, DYNAMIC_HOTELS_AND_RENTALS, DYNAMIC_FLIGHTS, DYNAMIC_TRAVEL, DYNAMIC_LOCAL, DYNAMIC_JOBS, LOCATION_SYNC, BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, STATIC_LOCATION_GROUP, HOTEL_PROPERTY, TRAVEL_FEED.
			 */
			excludedParentAssetSetTypes?: string[];
			/**
			 * Output only. Provides aggregated view into why an ad group is not serving or not serving optimally. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, PAUSED, REMOVED, PENDING, NOT_ELIGIBLE, LIMITED.
			 */
			primaryStatus?: string;
			/**
			 * Output only. Provides reasons for why an ad group is not serving or not serving optimally.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_REMOVED, CAMPAIGN_PAUSED, CAMPAIGN_PENDING, CAMPAIGN_ENDED, AD_GROUP_PAUSED, AD_GROUP_REMOVED, AD_GROUP_INCOMPLETE, KEYWORDS_PAUSED, NO_KEYWORDS, AD_GROUP_ADS_PAUSED, NO_AD_GROUP_ADS, HAS_ADS_DISAPPROVED, HAS_ADS_LIMITED_BY_POLICY, MOST_ADS_UNDER_REVIEW, CAMPAIGN_DRAFT, AD_GROUP_PAUSED_DUE_TO_LOW_ACTIVITY.
			 */
			primaryStatusReasons?: string[];
			/**
			 * Settings for Demand Gen ad groups.
			 */
			demandGenAdGroupSettings?: {
				/**
				 * Channel controls for Demand Gen ad groups.
				 */
				channelControls?: {
					/**
					 * The channel config. One of UNSPECIFIED, UNKNOWN, CHANNEL_STRATEGY, SELECTED_CHANNELS.
					 */
					channelConfig?: string;
					/**
					 * The channel strategy. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`. One of UNSPECIFIED, UNKNOWN, ALL_CHANNELS, ALL_OWNED_AND_OPERATED_CHANNELS.
					 */
					channelStrategy?: string;
					/**
					 * Explicitly selected channels. This field should be set with at least one true value when present. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.
					 */
					selectedChannels?: {
						/**
						 * Whether to enable ads on the YouTube In-Stream channel.
						 */
						youtubeInStream?: boolean;
						/**
						 * Whether to enable ads on the YouTube In-Feed channel.
						 */
						youtubeInFeed?: boolean;
						/**
						 * Whether to enable ads on the YouTube Shorts channel.
						 */
						youtubeShorts?: boolean;
						/**
						 * Whether to enable ads on the Discover channel.
						 */
						discover?: boolean;
						/**
						 * Whether to enable ads on the Gmail channel.
						 */
						gmail?: boolean;
						/**
						 * Whether to enable ads on the Display channel.
						 */
						display?: boolean;
						/**
						 * Whether to enable ads on the Maps channel.
						 */
						maps?: boolean;
					};
				};
			};
			/**
			 * Settings for video ad groups.
			 */
			videoAdGroupSettings?: {
				/**
				 * The video ads sequence step settings containing step ID.
				 */
				videoAdSequence?: {
					/**
					 * The ID of this sequence step from an existing `campaign.videoCampaignSettings.videoAdSequence` definition. Only one Ad Group can point to a given `stepId`. Returned as a string.
					 */
					stepId?: string;
				};
			};
			/**
			 * Settings for AI Max feature in standard search adgroups.
			 */
			aiMaxAdGroupSetting?: {
				/**
				 * Disable search term matching for this adgroup when AI Max is enabled. Search term matching uses broad match, asset-based, and landing page-based technology to improve reach.
				 */
				disableSearchTermMatching?: boolean;
			};
			/**
			 * Vertical ads setting feature to enable/disable ad group format controls in search campaigns. This setting requires AiMaxAdGroupSetting to be enabled and a travel feed to be attached to the campaign.
			 */
			verticalAdsFormatSetting?: {
				/**
				 * If true, text ads will be disabled for this ad group.
				 */
				disableTextAds?: boolean;
				/**
				 * If true, booking links will be enabled for this ad group.
				 */
				enableBookingLinks?: boolean;
				/**
				 * If true, vertical promotion ads will be enabled for this ad group.
				 */
				enableVerticalPromotionAds?: boolean;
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
 * Mutate ad groups
 * Creates, updates, or removes ad groups in a Google Ads account.
 */
export async function mutateAdGroups(
	this: EndpointFunctionThis,
	payload: {
		input: MutateAdGroupsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateAdGroupsOutput>> {
	const response = await this.endpointCaller<MutateAdGroupsOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateAdGroups',
		},
		payload,
	);
	return response;
}
