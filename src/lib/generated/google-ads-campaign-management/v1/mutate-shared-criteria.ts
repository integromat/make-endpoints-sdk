// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type MutateSharedCriteriaInput = {
	/**
	 * Required. The ID of the customer whose shared criteria are being modified. 10 digits without hyphens (for example `1234567890`).
	 */
	customerId: string;
	/**
	 * Required. The list of operations to perform on individual shared criteria. Each operation sets exactly one of `create`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.
	 */
	operations: {
		/**
		 * Create operation: a new shared criterion without `resourceName`. Union field `operation`: set only one of `create`, `remove`.
		 */
		create?: {
			/**
			 * Immutable. The resource name of the shared criterion. Shared set resource names have the form: `customers/{customerId}/sharedCriteria/{sharedSetId}~{criterionId}`.
			 */
			resourceName?: string;
			/**
			 * Immutable. The shared set to which the shared criterion belongs.
			 */
			sharedSet?: string;
			/**
			 * Immutable. If true, the criterion is excluded. If false, the criterion is targeted.
			 */
			negative?: boolean;
			/**
			 * Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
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
			 * Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			youtubeVideo?: {
				/**
				 * YouTube video id as it appears on the YouTube watch page.
				 */
				videoId?: string;
			};
			/**
			 * Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			youtubeChannel?: {
				/**
				 * The YouTube uploader channel id or the channel code of a YouTube channel.
				 */
				channelId?: string;
			};
			/**
			 * Immutable. Placement. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			placement?: {
				/**
				 * URL of the placement. For example, "http://www.domain.com".
				 */
				url?: string;
			};
			/**
			 * The mobile app category. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			mobileAppCategory?: {
				/**
				 * The mobile app category constant resource name.
				 */
				mobileAppCategoryConstant?: string;
			};
			/**
			 * Immutable. Mobile application. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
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
			 * Immutable. Brand. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			brand?: {
				/**
				 * The Commercial KG MID for the brand.
				 */
				entityId?: string;
			};
			/**
			 * Immutable. Webpage. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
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
			 * Immutable. Vertical ads item group rule. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			verticalAdsItemGroupRule?: {
				/**
				 * The id specifying a particular Vertical Ad listing. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				itemCode?: string;
				/**
				 * The resource name of the Geo Target Constant for the country. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				countryCriterionId?: string;
				/**
				 * The resource name of the Geo Target Constant for the region. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				regionCriterionId?: string;
				/**
				 * The resource name of the Geo Target Constant for the city. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				cityCriterionId?: string;
				/**
				 * Integer value specifying the class rating for a hotel. Ranges from 1 to 5 stars. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				hotelClass?: number;
				/**
				 * Integer value specifying the user rating for a Vertical Ad listing. Ranges from 1 to 5, where 5 is the best. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				userRating?: number;
				/**
				 * A name for a specific location, like the venue for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				venue?: string;
				/**
				 * The name of an associated participant for a given event. For example, headliner for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				eventParticipantDisplayName?: string;
			};
			/**
			 * Immutable. Retail Filter. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			retailFilter?: {
				/**
				 * An expression node. At this time, this can only be an OR node. Union field `node`: set only one of `expression`, `tag`.
				 */
				expression?: {
					/**
					 * The name of the expression. This name is used for grouping Retail Tags into one logical expression with OR operator. The name can contain at most 20 characters. Only lowercase latin letters, underscores, and numbers are allowed. This field is required and must be unique within the shared set.
					 */
					name?: string;
				};
				/**
				 * A tag node. Union field `node`: set only one of `expression`, `tag`.
				 */
				tag?: {
					/**
					 * The value of the tag. It can contain at most 50 characters. All Unicode characters except comma and newline are allowed. This field is required.
					 */
					value?: string;
					/**
					 * The name of the expression this tag belongs to. If empty, the tag is a top-level condition.
					 */
					expressionName?: string;
				};
			};
		};
		/**
		 * Remove operation: A resource name for the removed shared criterion is expected, in this format: `customers/{customerId}/sharedCriteria/{sharedSetId}~{criterionId}` Union field `operation`: set only one of `create`, `remove`.
		 */
		remove?: string;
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

export type MutateSharedCriteriaOutput = {
	/**
	 * All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.
	 */
	results?: {
		/**
		 * Returned for successful operations.
		 */
		resourceName?: string;
		/**
		 * The mutated shared criterion with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".
		 */
		sharedCriterion?: {
			/**
			 * Immutable. The resource name of the shared criterion. Shared set resource names have the form: `customers/{customerId}/sharedCriteria/{sharedSetId}~{criterionId}`.
			 */
			resourceName?: string;
			/**
			 * Immutable. The shared set to which the shared criterion belongs.
			 */
			sharedSet?: string;
			/**
			 * Output only. The ID of the criterion. This field is ignored for mutates. Returned as a string.
			 */
			criterionId?: string;
			/**
			 * Output only. The type of the criterion. One of UNSPECIFIED, UNKNOWN, KEYWORD, PLACEMENT, MOBILE_APP_CATEGORY, MOBILE_APPLICATION, DEVICE, LOCATION, LISTING_GROUP, AD_SCHEDULE, AGE_RANGE, GENDER, INCOME_RANGE, PARENTAL_STATUS, YOUTUBE_VIDEO, YOUTUBE_CHANNEL, USER_LIST, PROXIMITY, TOPIC, LISTING_SCOPE, LANGUAGE, IP_BLOCK, CONTENT_LABEL, CARRIER, USER_INTEREST, WEBPAGE, OPERATING_SYSTEM_VERSION, APP_PAYMENT_MODEL, MOBILE_DEVICE, CUSTOM_AFFINITY, CUSTOM_INTENT, LOCATION_GROUP, CUSTOM_AUDIENCE, COMBINED_AUDIENCE, KEYWORD_THEME, AUDIENCE, NEGATIVE_KEYWORD_LIST, LOCAL_SERVICE_ID, SEARCH_THEME, BRAND, BRAND_LIST, LIFE_EVENT, WEBPAGE_LIST, VIDEO_LINEUP, PLACEMENT_LIST, VERTICAL_ADS_ITEM_GROUP_RULE_LIST, VERTICAL_ADS_ITEM_GROUP_RULE, VERTICAL_ADS_ITEM_BID, RETAIL_FILTER_BUNDLE, RETAIL_FILTER.
			 */
			type?: string;
			/**
			 * Immutable. If true, the criterion is excluded. If false, the criterion is targeted.
			 */
			negative?: boolean;
			/**
			 * Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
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
			 * Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			youtubeVideo?: {
				/**
				 * YouTube video id as it appears on the YouTube watch page.
				 */
				videoId?: string;
			};
			/**
			 * Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			youtubeChannel?: {
				/**
				 * The YouTube uploader channel id or the channel code of a YouTube channel.
				 */
				channelId?: string;
			};
			/**
			 * Immutable. Placement. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			placement?: {
				/**
				 * URL of the placement. For example, "http://www.domain.com".
				 */
				url?: string;
			};
			/**
			 * The mobile app category. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			mobileAppCategory?: {
				/**
				 * The mobile app category constant resource name.
				 */
				mobileAppCategoryConstant?: string;
			};
			/**
			 * Immutable. Mobile application. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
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
			 * Immutable. Brand. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			brand?: {
				/**
				 * Output only. A text representation of a brand.
				 */
				displayName?: string;
				/**
				 * The Commercial KG MID for the brand.
				 */
				entityId?: string;
				/**
				 * Output only. The primary url of a brand.
				 */
				primaryUrl?: string;
				/**
				 * The rejection reason. One of UNSPECIFIED, UNKNOWN, EXISTING_BRAND, EXISTING_BRAND_VARIANT, INCORRECT_INFORMATION, NOT_A_BRAND.
				 */
				rejectionReason?: string;
				/**
				 * Output only. The status of a brand. One of UNSPECIFIED, UNKNOWN, ENABLED, DEPRECATED, UNVERIFIED, APPROVED, CANCELLED, REJECTED.
				 */
				status?: string;
			};
			/**
			 * Immutable. Webpage. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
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
			 * Immutable. Vertical ads item group rule. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			verticalAdsItemGroupRule?: {
				/**
				 * The id specifying a particular Vertical Ad listing. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				itemCode?: string;
				/**
				 * The resource name of the Geo Target Constant for the country. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				countryCriterionId?: string;
				/**
				 * The resource name of the Geo Target Constant for the region. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				regionCriterionId?: string;
				/**
				 * The resource name of the Geo Target Constant for the city. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				cityCriterionId?: string;
				/**
				 * Integer value specifying the class rating for a hotel. Ranges from 1 to 5 stars. Returned as a string. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				hotelClass?: string;
				/**
				 * Integer value specifying the user rating for a Vertical Ad listing. Ranges from 1 to 5, where 5 is the best. Returned as a string. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				userRating?: string;
				/**
				 * A name for a specific location, like the venue for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				venue?: string;
				/**
				 * The name of an associated participant for a given event. For example, headliner for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.
				 */
				eventParticipantDisplayName?: string;
			};
			/**
			 * Immutable. Retail Filter. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.
			 */
			retailFilter?: {
				/**
				 * An expression node. At this time, this can only be an OR node. Union field `node`: set only one of `expression`, `tag`.
				 */
				expression?: {
					/**
					 * The name of the expression. This name is used for grouping Retail Tags into one logical expression with OR operator. The name can contain at most 20 characters. Only lowercase latin letters, underscores, and numbers are allowed. This field is required and must be unique within the shared set.
					 */
					name?: string;
				};
				/**
				 * A tag node. Union field `node`: set only one of `expression`, `tag`.
				 */
				tag?: {
					/**
					 * The value of the tag. It can contain at most 50 characters. All Unicode characters except comma and newline are allowed. This field is required.
					 */
					value?: string;
					/**
					 * The name of the expression this tag belongs to. If empty, the tag is a top-level condition.
					 */
					expressionName?: string;
				};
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
 * Mutate shared criteria
 * Adds criteria such as negative keywords or placements to a shared set, or removes them.
 */
export async function mutateSharedCriteria(
	this: EndpointFunctionThis,
	payload: {
		input: MutateSharedCriteriaInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<MutateSharedCriteriaOutput>> {
	const response = await this.endpointCaller<MutateSharedCriteriaOutput>(
		{
			appName: 'google-ads-campaign-management',
			appVersion: 1,
			endpointName: 'mutateSharedCriteria',
		},
		payload,
	);
	return response;
}
