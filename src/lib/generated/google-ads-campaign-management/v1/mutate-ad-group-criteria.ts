// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateAdGroupCriteriaInput = {
	/**
	 * Required. ID of the customer whose criteria are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on individual criteria. Each operation sets exactly one of `create`, `update`, `remove`, `exemptPolicyViolationKeys`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.
	 */
	operations: {
		/**
		 * Create operation: a new ad group criterion without `resourceName`. Union field `operation`: set only one of `create`, `update`, `remove`.
		 */
		create?: {
			/**
			 * Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}`.
			 */
			resourceName?: string;
			/**
			 * The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that's REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they're eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.
			 */
			status?: '' | 'ENABLED' | 'PAUSED' | 'REMOVED';
			/**
			 * Immutable. The ad group to which the criterion belongs.
			 */
			adGroup?: string;
			/**
			 * Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.
			 */
			negative?: boolean;
			/**
			 * The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.
			 */
			bidModifier?: number;
			/**
			 * The CPC (cost-per-click) bid.
			 */
			cpcBidMicros?: number;
			/**
			 * The CPM (cost-per-thousand viewable impressions) bid.
			 */
			cpmBidMicros?: number;
			/**
			 * The CPV (cost-per-view) bid.
			 */
			cpvBidMicros?: number;
			/**
			 * The CPC bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].
			 */
			percentCpcBidMicros?: number;
			/**
			 * The list of possible final URLs after all cross-domain redirects for the ad.
			 *
			 * Items: A single final url.
			 */
			finalUrls?: string[];
			/**
			 * The list of possible final mobile URLs after all cross-domain redirects.
			 *
			 * Items: A single final mobile url.
			 */
			finalMobileUrls?: string[];
			/**
			 * URL template for appending params to final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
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
			 * Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			keyword?: {
				/**
				 * The text of the keyword (at most 80 characters and 10 words).
				 */
				text?: string;
				/**
				 * The match type of the keyword.
				 */
				matchType?: '' | 'EXACT' | 'PHRASE' | 'BROAD';
			};
			/**
			 * Immutable. Placement. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			placement?: {
				/**
				 * URL of the placement. For example, "http://www.domain.com".
				 */
				url?: string;
			};
			/**
			 * The mobile app category. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			mobileAppCategory?: {
				/**
				 * The mobile app category constant resource name.
				 */
				mobileAppCategoryConstant?: string;
			};
			/**
			 * The mobile application. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			mobileApplication?: {
				/**
				 * A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application's package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.
				 */
				appId?: string;
				/**
				 * Name of this mobile application.
				 */
				name?: string;
			};
			/**
			 * Immutable. Listing group. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			listingGroup?: {
				/**
				 * Type of the listing group.
				 */
				type?: '' | 'SUBDIVISION' | 'UNIT';
				/**
				 * Dimension value with which this listing group is refining its parent. Undefined for the root group.
				 */
				caseValue?: {
					/**
					 * Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelId?: {
						/**
						 * String value of the hotel ID.
						 */
						value?: string;
					};
					/**
					 * Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelClass?: {
						/**
						 * Long value of the hotel class.
						 */
						value?: number;
					};
					/**
					 * Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelCountryRegion?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						countryRegionCriterion?: string;
					};
					/**
					 * State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelState?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						stateCriterion?: string;
					};
					/**
					 * City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelCity?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						cityCriterion?: string;
					};
					/**
					 * Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCategory?: {
						/**
						 * ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.
						 */
						categoryId?: number;
						/**
						 * Level of the product category.
						 */
						level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
					};
					/**
					 * Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productBrand?: {
						/**
						 * String value of the product brand.
						 */
						value?: string;
					};
					/**
					 * Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productChannel?: {
						/**
						 * Value of the locality.
						 */
						channel?: '' | 'ONLINE' | 'LOCAL';
					};
					/**
					 * Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productChannelExclusivity?: {
						/**
						 * Value of the availability.
						 */
						channelExclusivity?: '' | 'SINGLE_CHANNEL' | 'MULTI_CHANNEL';
					};
					/**
					 * Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCondition?: {
						/**
						 * Value of the condition.
						 */
						condition?: '' | 'NEW' | 'REFURBISHED' | 'USED';
					};
					/**
					 * Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCustomAttribute?: {
						/**
						 * String value of the product custom attribute.
						 */
						value?: string;
						/**
						 * Indicates the index of the custom attribute.
						 */
						index?: '' | 'INDEX0' | 'INDEX1' | 'INDEX2' | 'INDEX3' | 'INDEX4';
					};
					/**
					 * Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productItemId?: {
						/**
						 * Value of the id.
						 */
						value?: string;
					};
					/**
					 * Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productType?: {
						/**
						 * Value of the type.
						 */
						value?: string;
						/**
						 * Level of the type.
						 */
						level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
					};
					/**
					 * Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityId?: {
						/**
						 * String value of the activity ID.
						 */
						value?: string;
					};
					/**
					 * Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityRating?: {
						/**
						 * Long value of the activity rating.
						 */
						value?: number;
					};
					/**
					 * The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityCountry?: {
						/**
						 * String value of the activity country. The Geo Target Constant resource name.
						 */
						value?: string;
					};
					/**
					 * The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityState?: {
						/**
						 * String value of the activity state. The Geo Target Constant resource name.
						 */
						value?: string;
					};
					/**
					 * The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityCity?: {
						/**
						 * String value of the activity city. The Geo Target Constant resource name.
						 */
						value?: string;
					};
				};
				/**
				 * Resource name of ad group criterion which is the parent listing group subdivision. Null for the root group.
				 */
				parentAdGroupCriterion?: string;
				/**
				 * The path of dimensions defining this listing group.
				 */
				path?: {
					/**
					 * The complete path of dimensions through the listing group hierarchy, from the root (excluding the root itself) to this listing group.
					 */
					dimensions?: {
						/**
						 * Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelId?: {
							/**
							 * String value of the hotel ID.
							 */
							value?: string;
						};
						/**
						 * Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelClass?: {
							/**
							 * Long value of the hotel class.
							 */
							value?: number;
						};
						/**
						 * Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelCountryRegion?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							countryRegionCriterion?: string;
						};
						/**
						 * State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelState?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							stateCriterion?: string;
						};
						/**
						 * City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelCity?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							cityCriterion?: string;
						};
						/**
						 * Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCategory?: {
							/**
							 * ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.
							 */
							categoryId?: number;
							/**
							 * Level of the product category.
							 */
							level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
						};
						/**
						 * Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productBrand?: {
							/**
							 * String value of the product brand.
							 */
							value?: string;
						};
						/**
						 * Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productChannel?: {
							/**
							 * Value of the locality.
							 */
							channel?: '' | 'ONLINE' | 'LOCAL';
						};
						/**
						 * Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productChannelExclusivity?: {
							/**
							 * Value of the availability.
							 */
							channelExclusivity?: '' | 'SINGLE_CHANNEL' | 'MULTI_CHANNEL';
						};
						/**
						 * Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCondition?: {
							/**
							 * Value of the condition.
							 */
							condition?: '' | 'NEW' | 'REFURBISHED' | 'USED';
						};
						/**
						 * Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCustomAttribute?: {
							/**
							 * String value of the product custom attribute.
							 */
							value?: string;
							/**
							 * Indicates the index of the custom attribute.
							 */
							index?: '' | 'INDEX0' | 'INDEX1' | 'INDEX2' | 'INDEX3' | 'INDEX4';
						};
						/**
						 * Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productItemId?: {
							/**
							 * Value of the id.
							 */
							value?: string;
						};
						/**
						 * Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productType?: {
							/**
							 * Value of the type.
							 */
							value?: string;
							/**
							 * Level of the type.
							 */
							level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
						};
						/**
						 * Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityId?: {
							/**
							 * String value of the activity ID.
							 */
							value?: string;
						};
						/**
						 * Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityRating?: {
							/**
							 * Long value of the activity rating.
							 */
							value?: number;
						};
						/**
						 * The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityCountry?: {
							/**
							 * String value of the activity country. The Geo Target Constant resource name.
							 */
							value?: string;
						};
						/**
						 * The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityState?: {
							/**
							 * String value of the activity state. The Geo Target Constant resource name.
							 */
							value?: string;
						};
						/**
						 * The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityCity?: {
							/**
							 * String value of the activity city. The Geo Target Constant resource name.
							 */
							value?: string;
						};
					}[];
				};
			};
			/**
			 * Immutable. Age range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			ageRange?: {
				/**
				 * Type of the age range.
				 */
				type?:
					| ''
					| 'AGE_RANGE_18_24'
					| 'AGE_RANGE_25_34'
					| 'AGE_RANGE_35_44'
					| 'AGE_RANGE_45_54'
					| 'AGE_RANGE_55_64'
					| 'AGE_RANGE_65_UP'
					| 'AGE_RANGE_UNDETERMINED';
			};
			/**
			 * Immutable. Gender. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			gender?: {
				/**
				 * Type of the gender.
				 */
				type?: '' | 'MALE' | 'FEMALE' | 'UNDETERMINED';
			};
			/**
			 * Immutable. Income range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			incomeRange?: {
				/**
				 * Type of the income range.
				 */
				type?:
					| ''
					| 'INCOME_RANGE_0_50'
					| 'INCOME_RANGE_50_60'
					| 'INCOME_RANGE_60_70'
					| 'INCOME_RANGE_70_80'
					| 'INCOME_RANGE_80_90'
					| 'INCOME_RANGE_90_UP'
					| 'INCOME_RANGE_UNDETERMINED';
			};
			/**
			 * Immutable. Parental status. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			parentalStatus?: {
				/**
				 * Type of the parental status.
				 */
				type?: '' | 'PARENT' | 'NOT_A_PARENT' | 'UNDETERMINED';
			};
			/**
			 * Immutable. User List. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			userList?: {
				/**
				 * The User List resource name.
				 */
				userList?: string;
			};
			/**
			 * Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			youtubeVideo?: {
				/**
				 * YouTube video id as it appears on the YouTube watch page.
				 */
				videoId?: string;
			};
			/**
			 * Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			youtubeChannel?: {
				/**
				 * The YouTube uploader channel id or the channel code of a YouTube channel.
				 */
				channelId?: string;
			};
			/**
			 * Immutable. Topic. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			topic?: {
				/**
				 * The Topic Constant resource name.
				 */
				topicConstant?: string;
				/**
				 * The category to target or exclude. Each subsequent element in the array describes a more specific sub-category. For example, "Pets & Animals", "Pets", "Dogs" represents the "Pets & Animals/Pets/Dogs" category.
				 *
				 * Items: A single path.
				 */
				path?: string[];
			};
			/**
			 * Immutable. User Interest. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			userInterest?: {
				/**
				 * The UserInterest resource name.
				 */
				userInterestCategory?: string;
			};
			/**
			 * Immutable. Webpage Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			webpage?: {
				/**
				 * The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.
				 */
				criterionName?: string;
				/**
				 * Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.
				 */
				conditions?: {
					/**
					 * Operand of webpage targeting condition.
					 */
					operand?:
						| ''
						| 'URL'
						| 'CATEGORY'
						| 'PAGE_TITLE'
						| 'PAGE_CONTENT'
						| 'CUSTOM_LABEL';
					/**
					 * Operator of webpage targeting condition.
					 */
					operator?: '' | 'EQUALS' | 'CONTAINS';
					/**
					 * Argument of webpage targeting condition.
					 */
					argument?: string;
				}[];
			};
			/**
			 * Immutable. App Payment Model. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			appPaymentModel?: {
				/**
				 * Type of the app payment model.
				 */
				type?: '' | 'PAID';
			};
			/**
			 * Immutable. Custom Affinity. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customAffinity?: {
				/**
				 * The CustomInterest resource name.
				 */
				customAffinity?: string;
			};
			/**
			 * Immutable. Custom Intent. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customIntent?: {
				/**
				 * The CustomInterest resource name.
				 */
				customIntent?: string;
			};
			/**
			 * Immutable. Custom Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customAudience?: {
				/**
				 * The CustomAudience resource name.
				 */
				customAudience?: string;
			};
			/**
			 * Immutable. Combined Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			combinedAudience?: {
				/**
				 * The CombinedAudience resource name.
				 */
				combinedAudience?: string;
			};
			/**
			 * Immutable. Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			audience?: {
				/**
				 * The Audience resource name.
				 */
				audience?: string;
			};
			/**
			 * Immutable. Location. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			location?: {
				/**
				 * The geo target constant resource name.
				 */
				geoTargetConstant?: string;
			};
			/**
			 * Immutable. Language. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			language?: {
				/**
				 * The language constant resource name.
				 */
				languageConstant?: string;
			};
			/**
			 * Immutable. Life event campaign criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			lifeEvent?: {
				/**
				 * Taxonomy id of the life event.
				 */
				lifeEventId?: number;
			};
			/**
			 * Immutable. Video lineup criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			videoLineup?: {
				/**
				 * ID for a Video lineup. Contact your Google business development representative for details.
				 */
				videoLineupId?: number;
			};
			/**
			 * Immutable. Extended demographic criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			extendedDemographic?: {
				/**
				 * Taxonomy id of the extended demographic group.
				 */
				extendedDemographicId?: number;
			};
			/**
			 * Immutable. Brand list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			brandList?: {
				/**
				 * Shared set resource name of the brand list.
				 */
				sharedSet?: string;
			};
			/**
			 * Immutable. Vertical ads item group rule list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			verticalAdsItemGroupRuleList?: {
				/**
				 * The shared set resource name of the vertical ads item group rule list.
				 */
				sharedSet?: string;
			};
			/**
			 * The retail filter bundle. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			retailFilterBundle?: {
				/**
				 * The resource name of the shared set that contains the retail filter. This field is required.
				 */
				sharedSet?: string;
			};
			/**
			 * Immutable. Entity bid criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			entityBid?: {
				/**
				 * The ID specifying a particular travel entity, such as a hotel, a thing to do, or an event.
				 */
				itemCode?: string;
			};
		};
		/**
		 * Update operation: The criterion is expected to have a valid resource name. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.
		 */
		update?: {
			/**
			 * Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}`.
			 */
			resourceName?: string;
			/**
			 * The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that's REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they're eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.
			 */
			status?: '' | 'ENABLED' | 'PAUSED' | 'REMOVED';
			/**
			 * Immutable. The ad group to which the criterion belongs.
			 */
			adGroup?: string;
			/**
			 * Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.
			 */
			negative?: boolean;
			/**
			 * The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.
			 */
			bidModifier?: number;
			/**
			 * The CPC (cost-per-click) bid.
			 */
			cpcBidMicros?: number;
			/**
			 * The CPM (cost-per-thousand viewable impressions) bid.
			 */
			cpmBidMicros?: number;
			/**
			 * The CPV (cost-per-view) bid.
			 */
			cpvBidMicros?: number;
			/**
			 * The CPC bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].
			 */
			percentCpcBidMicros?: number;
			/**
			 * The list of possible final URLs after all cross-domain redirects for the ad.
			 *
			 * Items: A single final url.
			 */
			finalUrls?: string[];
			/**
			 * The list of possible final mobile URLs after all cross-domain redirects.
			 *
			 * Items: A single final mobile url.
			 */
			finalMobileUrls?: string[];
			/**
			 * URL template for appending params to final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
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
			 * Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			keyword?: {
				/**
				 * The text of the keyword (at most 80 characters and 10 words).
				 */
				text?: string;
				/**
				 * The match type of the keyword.
				 */
				matchType?: '' | 'EXACT' | 'PHRASE' | 'BROAD';
			};
			/**
			 * Immutable. Placement. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			placement?: {
				/**
				 * URL of the placement. For example, "http://www.domain.com".
				 */
				url?: string;
			};
			/**
			 * The mobile app category. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			mobileAppCategory?: {
				/**
				 * The mobile app category constant resource name.
				 */
				mobileAppCategoryConstant?: string;
			};
			/**
			 * The mobile application. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			mobileApplication?: {
				/**
				 * A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application's package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.
				 */
				appId?: string;
				/**
				 * Name of this mobile application.
				 */
				name?: string;
			};
			/**
			 * Immutable. Listing group. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			listingGroup?: {
				/**
				 * Type of the listing group.
				 */
				type?: '' | 'SUBDIVISION' | 'UNIT';
				/**
				 * Dimension value with which this listing group is refining its parent. Undefined for the root group.
				 */
				caseValue?: {
					/**
					 * Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelId?: {
						/**
						 * String value of the hotel ID.
						 */
						value?: string;
					};
					/**
					 * Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelClass?: {
						/**
						 * Long value of the hotel class.
						 */
						value?: number;
					};
					/**
					 * Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelCountryRegion?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						countryRegionCriterion?: string;
					};
					/**
					 * State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelState?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						stateCriterion?: string;
					};
					/**
					 * City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelCity?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						cityCriterion?: string;
					};
					/**
					 * Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCategory?: {
						/**
						 * ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.
						 */
						categoryId?: number;
						/**
						 * Level of the product category.
						 */
						level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
					};
					/**
					 * Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productBrand?: {
						/**
						 * String value of the product brand.
						 */
						value?: string;
					};
					/**
					 * Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productChannel?: {
						/**
						 * Value of the locality.
						 */
						channel?: '' | 'ONLINE' | 'LOCAL';
					};
					/**
					 * Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productChannelExclusivity?: {
						/**
						 * Value of the availability.
						 */
						channelExclusivity?: '' | 'SINGLE_CHANNEL' | 'MULTI_CHANNEL';
					};
					/**
					 * Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCondition?: {
						/**
						 * Value of the condition.
						 */
						condition?: '' | 'NEW' | 'REFURBISHED' | 'USED';
					};
					/**
					 * Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCustomAttribute?: {
						/**
						 * String value of the product custom attribute.
						 */
						value?: string;
						/**
						 * Indicates the index of the custom attribute.
						 */
						index?: '' | 'INDEX0' | 'INDEX1' | 'INDEX2' | 'INDEX3' | 'INDEX4';
					};
					/**
					 * Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productItemId?: {
						/**
						 * Value of the id.
						 */
						value?: string;
					};
					/**
					 * Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productType?: {
						/**
						 * Value of the type.
						 */
						value?: string;
						/**
						 * Level of the type.
						 */
						level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
					};
					/**
					 * Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityId?: {
						/**
						 * String value of the activity ID.
						 */
						value?: string;
					};
					/**
					 * Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityRating?: {
						/**
						 * Long value of the activity rating.
						 */
						value?: number;
					};
					/**
					 * The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityCountry?: {
						/**
						 * String value of the activity country. The Geo Target Constant resource name.
						 */
						value?: string;
					};
					/**
					 * The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityState?: {
						/**
						 * String value of the activity state. The Geo Target Constant resource name.
						 */
						value?: string;
					};
					/**
					 * The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityCity?: {
						/**
						 * String value of the activity city. The Geo Target Constant resource name.
						 */
						value?: string;
					};
				};
				/**
				 * Resource name of ad group criterion which is the parent listing group subdivision. Null for the root group.
				 */
				parentAdGroupCriterion?: string;
				/**
				 * The path of dimensions defining this listing group.
				 */
				path?: {
					/**
					 * The complete path of dimensions through the listing group hierarchy, from the root (excluding the root itself) to this listing group.
					 */
					dimensions?: {
						/**
						 * Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelId?: {
							/**
							 * String value of the hotel ID.
							 */
							value?: string;
						};
						/**
						 * Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelClass?: {
							/**
							 * Long value of the hotel class.
							 */
							value?: number;
						};
						/**
						 * Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelCountryRegion?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							countryRegionCriterion?: string;
						};
						/**
						 * State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelState?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							stateCriterion?: string;
						};
						/**
						 * City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelCity?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							cityCriterion?: string;
						};
						/**
						 * Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCategory?: {
							/**
							 * ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.
							 */
							categoryId?: number;
							/**
							 * Level of the product category.
							 */
							level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
						};
						/**
						 * Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productBrand?: {
							/**
							 * String value of the product brand.
							 */
							value?: string;
						};
						/**
						 * Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productChannel?: {
							/**
							 * Value of the locality.
							 */
							channel?: '' | 'ONLINE' | 'LOCAL';
						};
						/**
						 * Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productChannelExclusivity?: {
							/**
							 * Value of the availability.
							 */
							channelExclusivity?: '' | 'SINGLE_CHANNEL' | 'MULTI_CHANNEL';
						};
						/**
						 * Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCondition?: {
							/**
							 * Value of the condition.
							 */
							condition?: '' | 'NEW' | 'REFURBISHED' | 'USED';
						};
						/**
						 * Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCustomAttribute?: {
							/**
							 * String value of the product custom attribute.
							 */
							value?: string;
							/**
							 * Indicates the index of the custom attribute.
							 */
							index?: '' | 'INDEX0' | 'INDEX1' | 'INDEX2' | 'INDEX3' | 'INDEX4';
						};
						/**
						 * Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productItemId?: {
							/**
							 * Value of the id.
							 */
							value?: string;
						};
						/**
						 * Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productType?: {
							/**
							 * Value of the type.
							 */
							value?: string;
							/**
							 * Level of the type.
							 */
							level?: '' | 'LEVEL1' | 'LEVEL2' | 'LEVEL3' | 'LEVEL4' | 'LEVEL5';
						};
						/**
						 * Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityId?: {
							/**
							 * String value of the activity ID.
							 */
							value?: string;
						};
						/**
						 * Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityRating?: {
							/**
							 * Long value of the activity rating.
							 */
							value?: number;
						};
						/**
						 * The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityCountry?: {
							/**
							 * String value of the activity country. The Geo Target Constant resource name.
							 */
							value?: string;
						};
						/**
						 * The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityState?: {
							/**
							 * String value of the activity state. The Geo Target Constant resource name.
							 */
							value?: string;
						};
						/**
						 * The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityCity?: {
							/**
							 * String value of the activity city. The Geo Target Constant resource name.
							 */
							value?: string;
						};
					}[];
				};
			};
			/**
			 * Immutable. Age range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			ageRange?: {
				/**
				 * Type of the age range.
				 */
				type?:
					| ''
					| 'AGE_RANGE_18_24'
					| 'AGE_RANGE_25_34'
					| 'AGE_RANGE_35_44'
					| 'AGE_RANGE_45_54'
					| 'AGE_RANGE_55_64'
					| 'AGE_RANGE_65_UP'
					| 'AGE_RANGE_UNDETERMINED';
			};
			/**
			 * Immutable. Gender. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			gender?: {
				/**
				 * Type of the gender.
				 */
				type?: '' | 'MALE' | 'FEMALE' | 'UNDETERMINED';
			};
			/**
			 * Immutable. Income range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			incomeRange?: {
				/**
				 * Type of the income range.
				 */
				type?:
					| ''
					| 'INCOME_RANGE_0_50'
					| 'INCOME_RANGE_50_60'
					| 'INCOME_RANGE_60_70'
					| 'INCOME_RANGE_70_80'
					| 'INCOME_RANGE_80_90'
					| 'INCOME_RANGE_90_UP'
					| 'INCOME_RANGE_UNDETERMINED';
			};
			/**
			 * Immutable. Parental status. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			parentalStatus?: {
				/**
				 * Type of the parental status.
				 */
				type?: '' | 'PARENT' | 'NOT_A_PARENT' | 'UNDETERMINED';
			};
			/**
			 * Immutable. User List. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			userList?: {
				/**
				 * The User List resource name.
				 */
				userList?: string;
			};
			/**
			 * Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			youtubeVideo?: {
				/**
				 * YouTube video id as it appears on the YouTube watch page.
				 */
				videoId?: string;
			};
			/**
			 * Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			youtubeChannel?: {
				/**
				 * The YouTube uploader channel id or the channel code of a YouTube channel.
				 */
				channelId?: string;
			};
			/**
			 * Immutable. Topic. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			topic?: {
				/**
				 * The Topic Constant resource name.
				 */
				topicConstant?: string;
				/**
				 * The category to target or exclude. Each subsequent element in the array describes a more specific sub-category. For example, "Pets & Animals", "Pets", "Dogs" represents the "Pets & Animals/Pets/Dogs" category.
				 *
				 * Items: A single path.
				 */
				path?: string[];
			};
			/**
			 * Immutable. User Interest. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			userInterest?: {
				/**
				 * The UserInterest resource name.
				 */
				userInterestCategory?: string;
			};
			/**
			 * Immutable. Webpage Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			webpage?: {
				/**
				 * The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.
				 */
				criterionName?: string;
				/**
				 * Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.
				 */
				conditions?: {
					/**
					 * Operand of webpage targeting condition.
					 */
					operand?:
						| ''
						| 'URL'
						| 'CATEGORY'
						| 'PAGE_TITLE'
						| 'PAGE_CONTENT'
						| 'CUSTOM_LABEL';
					/**
					 * Operator of webpage targeting condition.
					 */
					operator?: '' | 'EQUALS' | 'CONTAINS';
					/**
					 * Argument of webpage targeting condition.
					 */
					argument?: string;
				}[];
			};
			/**
			 * Immutable. App Payment Model. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			appPaymentModel?: {
				/**
				 * Type of the app payment model.
				 */
				type?: '' | 'PAID';
			};
			/**
			 * Immutable. Custom Affinity. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customAffinity?: {
				/**
				 * The CustomInterest resource name.
				 */
				customAffinity?: string;
			};
			/**
			 * Immutable. Custom Intent. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customIntent?: {
				/**
				 * The CustomInterest resource name.
				 */
				customIntent?: string;
			};
			/**
			 * Immutable. Custom Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customAudience?: {
				/**
				 * The CustomAudience resource name.
				 */
				customAudience?: string;
			};
			/**
			 * Immutable. Combined Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			combinedAudience?: {
				/**
				 * The CombinedAudience resource name.
				 */
				combinedAudience?: string;
			};
			/**
			 * Immutable. Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			audience?: {
				/**
				 * The Audience resource name.
				 */
				audience?: string;
			};
			/**
			 * Immutable. Location. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			location?: {
				/**
				 * The geo target constant resource name.
				 */
				geoTargetConstant?: string;
			};
			/**
			 * Immutable. Language. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			language?: {
				/**
				 * The language constant resource name.
				 */
				languageConstant?: string;
			};
			/**
			 * Immutable. Life event campaign criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			lifeEvent?: {
				/**
				 * Taxonomy id of the life event.
				 */
				lifeEventId?: number;
			};
			/**
			 * Immutable. Video lineup criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			videoLineup?: {
				/**
				 * ID for a Video lineup. Contact your Google business development representative for details.
				 */
				videoLineupId?: number;
			};
			/**
			 * Immutable. Extended demographic criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			extendedDemographic?: {
				/**
				 * Taxonomy id of the extended demographic group.
				 */
				extendedDemographicId?: number;
			};
			/**
			 * Immutable. Brand list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			brandList?: {
				/**
				 * Shared set resource name of the brand list.
				 */
				sharedSet?: string;
			};
			/**
			 * Immutable. Vertical ads item group rule list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			verticalAdsItemGroupRuleList?: {
				/**
				 * The shared set resource name of the vertical ads item group rule list.
				 */
				sharedSet?: string;
			};
			/**
			 * The retail filter bundle. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			retailFilterBundle?: {
				/**
				 * The resource name of the shared set that contains the retail filter. This field is required.
				 */
				sharedSet?: string;
			};
			/**
			 * Immutable. Entity bid criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			entityBid?: {
				/**
				 * The ID specifying a particular travel entity, such as a hotel, a thing to do, or an event.
				 */
				itemCode?: string;
			};
		};
		/**
		 * Remove operation: A resource name for the removed criterion is expected, in this format: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}` Union field `operation`: set only one of `create`, `update`, `remove`.
		 */
		remove?: string;
		/**
		 * Fields of `update` to modify, as a comma-separated list of camelCase paths (for example `status,name`). Required with `update`; omit for `create` and `remove`. A field listed here and left empty in `update` is cleared.
		 */
		updateMask?: string;
		/**
		 * The list of policy violation keys that should not cause a PolicyViolationError to be reported. Not all policy violations are exemptable, refer to the isExemptible field in the returned PolicyViolationError. Resources violating these polices will be saved, but will not be eligible to serve. They may begin serving at a later time due to a change in policies, re-review of the resource, or a change in advertiser certificates.
		 */
		exemptPolicyViolationKeys?: {
			/**
			 * Unique ID of the violated policy.
			 */
			policyName?: string;
			/**
			 * The text that violates the policy if specified. Otherwise, refers to the policy in general (for example, when requesting to be exempt from the whole policy). If not specified for criterion exemptions, the whole policy is implied. Must be specified for ad exemptions.
			 */
			violatingText?: string;
		}[];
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

export type MutateAdGroupCriteriaOutput = {
	/**
	 * All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.
	 */
	results?: {
		/**
		 * Returned for successful operations.
		 */
		resourceName?: string;
		/**
		 * The mutated ad group criterion with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".
		 */
		adGroupCriterion?: {
			/**
			 * Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}`.
			 */
			resourceName?: string;
			/**
			 * Output only. The ID of the criterion. This field is ignored for mutates. Returned as a string.
			 */
			criterionId?: string;
			/**
			 * Output only. The display name of the criterion. This field is ignored for mutates.
			 */
			displayName?: string;
			/**
			 * The status. One of UNSPECIFIED, UNKNOWN, ENABLED, PAUSED, REMOVED.
			 */
			status?: string;
			/**
			 * Output only. Information regarding the quality of the criterion.
			 */
			qualityInfo?: {
				/**
				 * Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.
				 */
				qualityScore?: number;
				/**
				 * Output only. The performance of the ad compared to other advertisers. One of UNSPECIFIED, UNKNOWN, BELOW_AVERAGE, AVERAGE, ABOVE_AVERAGE.
				 */
				creativeQualityScore?: string;
				/**
				 * Output only. The quality score of the landing page. One of UNSPECIFIED, UNKNOWN, BELOW_AVERAGE, AVERAGE, ABOVE_AVERAGE.
				 */
				postClickQualityScore?: string;
				/**
				 * Output only. The clickthrough rate (CTR) compared to that of other advertisers. One of UNSPECIFIED, UNKNOWN, BELOW_AVERAGE, AVERAGE, ABOVE_AVERAGE.
				 */
				searchPredictedCtr?: string;
			};
			/**
			 * Immutable. The ad group to which the criterion belongs.
			 */
			adGroup?: string;
			/**
			 * Output only. The type of the criterion. One of UNSPECIFIED, UNKNOWN, KEYWORD, PLACEMENT, MOBILE_APP_CATEGORY, MOBILE_APPLICATION, DEVICE, LOCATION, LISTING_GROUP, AD_SCHEDULE, AGE_RANGE, GENDER, INCOME_RANGE, PARENTAL_STATUS, YOUTUBE_VIDEO, YOUTUBE_CHANNEL, USER_LIST, PROXIMITY, TOPIC, LISTING_SCOPE, LANGUAGE, IP_BLOCK, CONTENT_LABEL, CARRIER, USER_INTEREST, WEBPAGE, OPERATING_SYSTEM_VERSION, APP_PAYMENT_MODEL, MOBILE_DEVICE, CUSTOM_AFFINITY, CUSTOM_INTENT, LOCATION_GROUP, CUSTOM_AUDIENCE, COMBINED_AUDIENCE, KEYWORD_THEME, AUDIENCE, NEGATIVE_KEYWORD_LIST, LOCAL_SERVICE_ID, SEARCH_THEME, BRAND, BRAND_LIST, LIFE_EVENT, WEBPAGE_LIST, VIDEO_LINEUP, PLACEMENT_LIST, VERTICAL_ADS_ITEM_GROUP_RULE_LIST, VERTICAL_ADS_ITEM_GROUP_RULE, VERTICAL_ADS_ITEM_BID, RETAIL_FILTER_BUNDLE, RETAIL_FILTER.
			 */
			type?: string;
			/**
			 * Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.
			 */
			negative?: boolean;
			/**
			 * The system serving status. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, RARELY_SERVED.
			 */
			systemServingStatus?: string;
			/**
			 * The approval status. One of UNSPECIFIED, UNKNOWN, APPROVED, DISAPPROVED, PENDING_REVIEW, UNDER_REVIEW.
			 */
			approvalStatus?: string;
			/**
			 * Output only. List of disapproval reasons of the criterion. The different reasons for disapproving a criterion can be found here: https://support.google.com/adspolicy/answer/6008942 This field is read-only.
			 *
			 * Items: A single disapproval reason.
			 */
			disapprovalReasons?: string[];
			/**
			 * Output only. The resource names of labels attached to this ad group criterion.
			 *
			 * Items: A single label.
			 */
			labels?: string[];
			/**
			 * The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.
			 */
			bidModifier?: number;
			/**
			 * The CPC (cost-per-click) bid. Returned as a string.
			 */
			cpcBidMicros?: string;
			/**
			 * The CPM (cost-per-thousand viewable impressions) bid. Returned as a string.
			 */
			cpmBidMicros?: string;
			/**
			 * The CPV (cost-per-view) bid. Returned as a string.
			 */
			cpvBidMicros?: string;
			/**
			 * The CPC bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction]. Returned as a string.
			 */
			percentCpcBidMicros?: string;
			/**
			 * Output only. The effective CPC (cost-per-click) bid. Returned as a string.
			 */
			effectiveCpcBidMicros?: string;
			/**
			 * Output only. The effective CPM (cost-per-thousand viewable impressions) bid. Returned as a string.
			 */
			effectiveCpmBidMicros?: string;
			/**
			 * Output only. The effective CPV (cost-per-view) bid. Returned as a string.
			 */
			effectiveCpvBidMicros?: string;
			/**
			 * Output only. The effective Percent CPC bid amount. Returned as a string.
			 */
			effectivePercentCpcBidMicros?: string;
			/**
			 * Output only. Source of the effective CPC bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.
			 */
			effectiveCpcBidSource?: string;
			/**
			 * Output only. Source of the effective CPM bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.
			 */
			effectiveCpmBidSource?: string;
			/**
			 * Output only. Source of the effective CPV bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.
			 */
			effectiveCpvBidSource?: string;
			/**
			 * Output only. Source of the effective Percent CPC bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.
			 */
			effectivePercentCpcBidSource?: string;
			/**
			 * Output only. Estimates for criterion bids at various positions.
			 */
			positionEstimates?: {
				/**
				 * Output only. The estimate of the CPC bid required for ad to be shown on first page of search results. Returned as a string.
				 */
				firstPageCpcMicros?: string;
				/**
				 * Output only. The estimate of the CPC bid required for ad to be displayed in first position, at the top of the first page of search results. Returned as a string.
				 */
				firstPositionCpcMicros?: string;
				/**
				 * Output only. The estimate of the CPC bid required for ad to be displayed at the top of the first page of search results. Returned as a string.
				 */
				topOfPageCpcMicros?: string;
				/**
				 * Output only. Estimate of how many clicks per week you might get by changing your keyword bid to the value in firstPositionCpcMicros. Returned as a string.
				 */
				estimatedAddClicksAtFirstPositionCpc?: string;
				/**
				 * Output only. Estimate of how your cost per week might change when changing your keyword bid to the value in firstPositionCpcMicros. Returned as a string.
				 */
				estimatedAddCostAtFirstPositionCpc?: string;
			};
			/**
			 * The list of possible final URLs after all cross-domain redirects for the ad.
			 *
			 * Items: A single final url.
			 */
			finalUrls?: string[];
			/**
			 * The list of possible final mobile URLs after all cross-domain redirects.
			 *
			 * Items: A single final mobile url.
			 */
			finalMobileUrls?: string[];
			/**
			 * URL template for appending params to final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.
			 */
			finalUrlSuffix?: string;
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
			 * The primary status. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, PAUSED, REMOVED, PENDING, NOT_ELIGIBLE.
			 */
			primaryStatus?: string;
			/**
			 * Output only. The primary status reasons for the ad group criterion.
			 *
			 * Items: One value. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_PENDING, CAMPAIGN_CRITERION_NEGATIVE, CAMPAIGN_PAUSED, CAMPAIGN_REMOVED, CAMPAIGN_ENDED, AD_GROUP_PAUSED, AD_GROUP_REMOVED, AD_GROUP_CRITERION_DISAPPROVED, AD_GROUP_CRITERION_RARELY_SERVED, AD_GROUP_CRITERION_LOW_QUALITY, AD_GROUP_CRITERION_UNDER_REVIEW, AD_GROUP_CRITERION_PENDING_REVIEW, AD_GROUP_CRITERION_BELOW_FIRST_PAGE_BID, AD_GROUP_CRITERION_NEGATIVE, AD_GROUP_CRITERION_RESTRICTED, AD_GROUP_CRITERION_PAUSED, AD_GROUP_CRITERION_PAUSED_DUE_TO_LOW_ACTIVITY, AD_GROUP_CRITERION_REMOVED.
			 */
			primaryStatusReasons?: string[];
			/**
			 * Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			keyword?: {
				/**
				 * The text of the keyword (at most 80 characters and 10 words).
				 */
				text?: string;
				/**
				 * The match type of the keyword. One of UNSPECIFIED, UNKNOWN, EXACT, PHRASE, BROAD.
				 */
				matchType?: string;
			};
			/**
			 * Immutable. Placement. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			placement?: {
				/**
				 * URL of the placement. For example, "http://www.domain.com".
				 */
				url?: string;
			};
			/**
			 * The mobile app category. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			mobileAppCategory?: {
				/**
				 * The mobile app category constant resource name.
				 */
				mobileAppCategoryConstant?: string;
			};
			/**
			 * The mobile application. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			mobileApplication?: {
				/**
				 * A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application's package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.
				 */
				appId?: string;
				/**
				 * Name of this mobile application.
				 */
				name?: string;
			};
			/**
			 * Immutable. Listing group. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			listingGroup?: {
				/**
				 * Type of the listing group. One of UNSPECIFIED, UNKNOWN, SUBDIVISION, UNIT.
				 */
				type?: string;
				/**
				 * Dimension value with which this listing group is refining its parent. Undefined for the root group.
				 */
				caseValue?: {
					/**
					 * Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelId?: {
						/**
						 * String value of the hotel ID.
						 */
						value?: string;
					};
					/**
					 * Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelClass?: {
						/**
						 * Long value of the hotel class. Returned as a string.
						 */
						value?: string;
					};
					/**
					 * Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelCountryRegion?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						countryRegionCriterion?: string;
					};
					/**
					 * State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelState?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						stateCriterion?: string;
					};
					/**
					 * City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					hotelCity?: {
						/**
						 * The Geo Target Constant resource name.
						 */
						cityCriterion?: string;
					};
					/**
					 * Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCategory?: {
						/**
						 * ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436 Returned as a string.
						 */
						categoryId?: string;
						/**
						 * Level of the product category. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.
						 */
						level?: string;
					};
					/**
					 * Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productBrand?: {
						/**
						 * String value of the product brand.
						 */
						value?: string;
					};
					/**
					 * Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productChannel?: {
						/**
						 * Value of the locality. One of UNSPECIFIED, UNKNOWN, ONLINE, LOCAL.
						 */
						channel?: string;
					};
					/**
					 * Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productChannelExclusivity?: {
						/**
						 * Value of the availability. One of UNSPECIFIED, UNKNOWN, SINGLE_CHANNEL, MULTI_CHANNEL.
						 */
						channelExclusivity?: string;
					};
					/**
					 * Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCondition?: {
						/**
						 * Value of the condition. One of UNSPECIFIED, UNKNOWN, NEW, REFURBISHED, USED.
						 */
						condition?: string;
					};
					/**
					 * Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productCustomAttribute?: {
						/**
						 * String value of the product custom attribute.
						 */
						value?: string;
						/**
						 * Indicates the index of the custom attribute. One of UNSPECIFIED, UNKNOWN, INDEX0, INDEX1, INDEX2, INDEX3, INDEX4.
						 */
						index?: string;
					};
					/**
					 * Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productItemId?: {
						/**
						 * Value of the id.
						 */
						value?: string;
					};
					/**
					 * Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productType?: {
						/**
						 * Value of the type.
						 */
						value?: string;
						/**
						 * Level of the type. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.
						 */
						level?: string;
					};
					/**
					 * Grouping of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productGrouping?: {
						/**
						 * String value of the product grouping.
						 */
						value?: string;
					};
					/**
					 * Labels of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productLabels?: {
						/**
						 * String value of the product labels.
						 */
						value?: string;
					};
					/**
					 * Legacy condition of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productLegacyCondition?: {
						/**
						 * String value of the product legacy condition.
						 */
						value?: string;
					};
					/**
					 * Full type of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					productTypeFull?: {
						/**
						 * String value of the product full type.
						 */
						value?: string;
					};
					/**
					 * Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityId?: {
						/**
						 * String value of the activity ID.
						 */
						value?: string;
					};
					/**
					 * Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityRating?: {
						/**
						 * Long value of the activity rating. Returned as a string.
						 */
						value?: string;
					};
					/**
					 * The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityCountry?: {
						/**
						 * String value of the activity country. The Geo Target Constant resource name.
						 */
						value?: string;
					};
					/**
					 * The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityState?: {
						/**
						 * String value of the activity state. The Geo Target Constant resource name.
						 */
						value?: string;
					};
					/**
					 * The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
					 */
					activityCity?: {
						/**
						 * String value of the activity city. The Geo Target Constant resource name.
						 */
						value?: string;
					};
				};
				/**
				 * Resource name of ad group criterion which is the parent listing group subdivision. Null for the root group.
				 */
				parentAdGroupCriterion?: string;
				/**
				 * The path of dimensions defining this listing group.
				 */
				path?: {
					/**
					 * The complete path of dimensions through the listing group hierarchy, from the root (excluding the root itself) to this listing group.
					 */
					dimensions?: {
						/**
						 * Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelId?: {
							/**
							 * String value of the hotel ID.
							 */
							value?: string;
						};
						/**
						 * Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelClass?: {
							/**
							 * Long value of the hotel class. Returned as a string.
							 */
							value?: string;
						};
						/**
						 * Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelCountryRegion?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							countryRegionCriterion?: string;
						};
						/**
						 * State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelState?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							stateCriterion?: string;
						};
						/**
						 * City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						hotelCity?: {
							/**
							 * The Geo Target Constant resource name.
							 */
							cityCriterion?: string;
						};
						/**
						 * Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCategory?: {
							/**
							 * ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436 Returned as a string.
							 */
							categoryId?: string;
							/**
							 * Level of the product category. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.
							 */
							level?: string;
						};
						/**
						 * Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productBrand?: {
							/**
							 * String value of the product brand.
							 */
							value?: string;
						};
						/**
						 * Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productChannel?: {
							/**
							 * Value of the locality. One of UNSPECIFIED, UNKNOWN, ONLINE, LOCAL.
							 */
							channel?: string;
						};
						/**
						 * Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productChannelExclusivity?: {
							/**
							 * Value of the availability. One of UNSPECIFIED, UNKNOWN, SINGLE_CHANNEL, MULTI_CHANNEL.
							 */
							channelExclusivity?: string;
						};
						/**
						 * Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCondition?: {
							/**
							 * Value of the condition. One of UNSPECIFIED, UNKNOWN, NEW, REFURBISHED, USED.
							 */
							condition?: string;
						};
						/**
						 * Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productCustomAttribute?: {
							/**
							 * String value of the product custom attribute.
							 */
							value?: string;
							/**
							 * Indicates the index of the custom attribute. One of UNSPECIFIED, UNKNOWN, INDEX0, INDEX1, INDEX2, INDEX3, INDEX4.
							 */
							index?: string;
						};
						/**
						 * Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productItemId?: {
							/**
							 * Value of the id.
							 */
							value?: string;
						};
						/**
						 * Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productType?: {
							/**
							 * Value of the type.
							 */
							value?: string;
							/**
							 * Level of the type. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.
							 */
							level?: string;
						};
						/**
						 * Grouping of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productGrouping?: {
							/**
							 * String value of the product grouping.
							 */
							value?: string;
						};
						/**
						 * Labels of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productLabels?: {
							/**
							 * String value of the product labels.
							 */
							value?: string;
						};
						/**
						 * Legacy condition of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productLegacyCondition?: {
							/**
							 * String value of the product legacy condition.
							 */
							value?: string;
						};
						/**
						 * Full type of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						productTypeFull?: {
							/**
							 * String value of the product full type.
							 */
							value?: string;
						};
						/**
						 * Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityId?: {
							/**
							 * String value of the activity ID.
							 */
							value?: string;
						};
						/**
						 * Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityRating?: {
							/**
							 * Long value of the activity rating. Returned as a string.
							 */
							value?: string;
						};
						/**
						 * The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityCountry?: {
							/**
							 * String value of the activity country. The Geo Target Constant resource name.
							 */
							value?: string;
						};
						/**
						 * The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityState?: {
							/**
							 * String value of the activity state. The Geo Target Constant resource name.
							 */
							value?: string;
						};
						/**
						 * The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.
						 */
						activityCity?: {
							/**
							 * String value of the activity city. The Geo Target Constant resource name.
							 */
							value?: string;
						};
					}[];
				};
			};
			/**
			 * Immutable. Age range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			ageRange?: {
				/**
				 * Type of the age range. One of UNSPECIFIED, UNKNOWN, AGE_RANGE_18_24, AGE_RANGE_25_34, AGE_RANGE_35_44, AGE_RANGE_45_54, AGE_RANGE_55_64, AGE_RANGE_65_UP, AGE_RANGE_UNDETERMINED.
				 */
				type?: string;
			};
			/**
			 * Immutable. Gender. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			gender?: {
				/**
				 * Type of the gender. One of UNSPECIFIED, UNKNOWN, MALE, FEMALE, UNDETERMINED.
				 */
				type?: string;
			};
			/**
			 * Immutable. Income range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			incomeRange?: {
				/**
				 * Type of the income range. One of UNSPECIFIED, UNKNOWN, INCOME_RANGE_0_50, INCOME_RANGE_50_60, INCOME_RANGE_60_70, INCOME_RANGE_70_80, INCOME_RANGE_80_90, INCOME_RANGE_90_UP, INCOME_RANGE_UNDETERMINED.
				 */
				type?: string;
			};
			/**
			 * Immutable. Parental status. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			parentalStatus?: {
				/**
				 * Type of the parental status. One of UNSPECIFIED, UNKNOWN, PARENT, NOT_A_PARENT, UNDETERMINED.
				 */
				type?: string;
			};
			/**
			 * Immutable. User List. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			userList?: {
				/**
				 * The User List resource name.
				 */
				userList?: string;
			};
			/**
			 * Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			youtubeVideo?: {
				/**
				 * YouTube video id as it appears on the YouTube watch page.
				 */
				videoId?: string;
			};
			/**
			 * Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			youtubeChannel?: {
				/**
				 * The YouTube uploader channel id or the channel code of a YouTube channel.
				 */
				channelId?: string;
			};
			/**
			 * Immutable. Topic. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			topic?: {
				/**
				 * The Topic Constant resource name.
				 */
				topicConstant?: string;
				/**
				 * The category to target or exclude. Each subsequent element in the array describes a more specific sub-category. For example, "Pets & Animals", "Pets", "Dogs" represents the "Pets & Animals/Pets/Dogs" category.
				 *
				 * Items: A single path.
				 */
				path?: string[];
			};
			/**
			 * Immutable. User Interest. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			userInterest?: {
				/**
				 * The UserInterest resource name.
				 */
				userInterestCategory?: string;
			};
			/**
			 * Immutable. Webpage Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			webpage?: {
				/**
				 * The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.
				 */
				criterionName?: string;
				/**
				 * Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.
				 */
				conditions?: {
					/**
					 * The operand. One of UNSPECIFIED, UNKNOWN, URL, CATEGORY, PAGE_TITLE, PAGE_CONTENT, CUSTOM_LABEL.
					 */
					operand?: string;
					/**
					 * The operator. One of UNSPECIFIED, UNKNOWN, EQUALS, CONTAINS.
					 */
					operator?: string;
					/**
					 * Argument of webpage targeting condition.
					 */
					argument?: string;
				}[];
				/**
				 * Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.
				 */
				coveragePercentage?: number;
				/**
				 * List of sample urls that match the website target. This field is read-only.
				 */
				sample?: {
					/**
					 * Sample URLs of the webpage.
					 *
					 * Items: A single sample url.
					 */
					sampleUrls?: string[];
				};
			};
			/**
			 * Immutable. App Payment Model. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			appPaymentModel?: {
				/**
				 * Type of the app payment model. One of UNSPECIFIED, UNKNOWN, PAID.
				 */
				type?: string;
			};
			/**
			 * Immutable. Custom Affinity. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customAffinity?: {
				/**
				 * The CustomInterest resource name.
				 */
				customAffinity?: string;
			};
			/**
			 * Immutable. Custom Intent. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customIntent?: {
				/**
				 * The CustomInterest resource name.
				 */
				customIntent?: string;
			};
			/**
			 * Immutable. Custom Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			customAudience?: {
				/**
				 * The CustomAudience resource name.
				 */
				customAudience?: string;
			};
			/**
			 * Immutable. Combined Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			combinedAudience?: {
				/**
				 * The CombinedAudience resource name.
				 */
				combinedAudience?: string;
			};
			/**
			 * Immutable. Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			audience?: {
				/**
				 * The Audience resource name.
				 */
				audience?: string;
			};
			/**
			 * Immutable. Location. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			location?: {
				/**
				 * The geo target constant resource name.
				 */
				geoTargetConstant?: string;
			};
			/**
			 * Immutable. Language. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			language?: {
				/**
				 * The language constant resource name.
				 */
				languageConstant?: string;
			};
			/**
			 * Immutable. Life event campaign criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			lifeEvent?: {
				/**
				 * Taxonomy id of the life event. Returned as a string.
				 */
				lifeEventId?: string;
			};
			/**
			 * Immutable. Video lineup criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			videoLineup?: {
				/**
				 * ID for a Video lineup. Contact your Google business development representative for details. Returned as a string.
				 */
				videoLineupId?: string;
			};
			/**
			 * Immutable. Extended demographic criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			extendedDemographic?: {
				/**
				 * Taxonomy id of the extended demographic group. Returned as a string.
				 */
				extendedDemographicId?: string;
			};
			/**
			 * Immutable. Brand list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			brandList?: {
				/**
				 * Shared set resource name of the brand list.
				 */
				sharedSet?: string;
			};
			/**
			 * Immutable. Vertical ads item group rule list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			verticalAdsItemGroupRuleList?: {
				/**
				 * The shared set resource name of the vertical ads item group rule list.
				 */
				sharedSet?: string;
			};
			/**
			 * The retail filter bundle. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			retailFilterBundle?: {
				/**
				 * The resource name of the shared set that contains the retail filter. This field is required.
				 */
				sharedSet?: string;
			};
			/**
			 * Immutable. Entity bid criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.
			 */
			entityBid?: {
				/**
				 * The ID specifying a particular travel entity, such as a hotel, a thing to do, or an event.
				 */
				itemCode?: string;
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
 * Mutate ad group criteria
 * Creates, updates, or removes ad group criteria such as keywords, placements, audiences, and listing groups.
 */
export async function mutateAdGroupCriteria(
	this: EndpointFunctionThis,
	payload: {
		input: MutateAdGroupCriteriaInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateAdGroupCriteriaOutput>> {
	const response = await this.endpointCaller<MutateAdGroupCriteriaOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateAdGroupCriteria',
		},
		payload,
	);
	return response;
}
