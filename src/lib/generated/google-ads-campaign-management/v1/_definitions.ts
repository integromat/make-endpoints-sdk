// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateAdGroupCriteria',
		label: 'Mutate ad group criteria',
		description:
			'Creates, updates, or removes ad group criteria such as keywords, placements, audiences, and listing groups.',
		context:
			'---\nname: mutateAdGroupCriteria\ndescription: Creates, updates, or removes ad group criteria such as keywords, placements, audiences, and listing groups.\n---\n\nCalls `AdGroupCriterionService.MutateAdGroupCriteria` (`POST /customers/{customerId}/adGroupCriteria:mutate`). An ad\ngroup criterion is a targeting or exclusion item in an ad group: a keyword, placement, audience, user list, topic,\nage range, gender, listing group, and so on. One request carries one or more operations; each operation sets exactly\none of `create`, `update`, or `remove`.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens.\n- `operations`: each operation object sets exactly one of `create`, `update`, or `remove`; `updateMask` accompanies\n  `update` only. `exemptPolicyViolationKeys` lets the operation proceed despite listed exemptible policy violations.\n  - `create`: a criterion without `resourceName`. Set `adGroup` (`customers/{customerId}/adGroups/{adGroupId}`) and\n    exactly one criterion object (`keyword`, `placement`, `userList`, `topic`, `ageRange`, `gender`, `listingGroup`,\n    ...). The criterion type and its content are immutable. Set `negative` to `true` for an exclusion. Optional\n    bids (`cpcBidMicros`, `cpmBidMicros`, `cpvBidMicros`, `percentCpcBidMicros`), `bidModifier`, `finalUrls` and\n    other URL fields apply to positive criteria only.\n  - `update`: a criterion with its `resourceName` plus the fields to change, and `updateMask` naming those fields in\n    camelCase (`status,cpcBidMicros`). Only `status`, bids, `bidModifier`, URL fields and `urlCustomParameters` are\n    mutable; the criterion itself (`keyword.text`, `keyword.matchType`, ...) cannot be changed. Read the current values\n    first with a GAQL query (`SELECT ad_group_criterion.criterion_id, ad_group_criterion.status,\n    ad_group_criterion.keyword.text FROM ad_group_criterion WHERE ad_group_criterion.criterion_id = ...`) through the\n    Google Ads Reports app\'s search or searchStream endpoint, which run on the same connection.\n  - `remove`: the resource name `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}`.\n- `partialFailure`, `validateOnly`: as in the other mutate endpoints of this app.\n- `responseContentType`: `MUTABLE_RESOURCE` returns the mutated criterion in `results[].adGroupCriterion`.\n\nBids are in micros (1,000,000 micros = 1 unit of the account currency). 64-bit integers are returned as strings.\n\n## Output\n\n`results` has one entry per operation with the `resourceName` of the criterion (`{adGroupId}~{criterionId}` is the\nlast path segment) and, with `MUTABLE_RESOURCE`, the `adGroupCriterion` object with its mutable fields.\n\n## Example\n\nAdd a phrase-match keyword and pause an existing one:\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    {\n      "create": {\n        "adGroup": "customers/1234567890/adGroups/444",\n        "status": "ENABLED",\n        "keyword": { "text": "running shoes", "matchType": "PHRASE" },\n        "cpcBidMicros": 1500000\n      }\n    },\n    {\n      "update": { "resourceName": "customers/1234567890/adGroupCriteria/444~555", "status": "PAUSED" },\n      "updateMask": "status"\n    }\n  ],\n  "responseContentType": "MUTABLE_RESOURCE"\n}\n```\n\n## Limitations\n\n- The criterion object and `negative` are immutable; to change a keyword\'s text or match type remove it and create a\n  new one.\n- Campaign-level criteria (locations, languages, campaign negatives) use `CampaignCriterionService`, available through\n  the mutateGoogleAds endpoint with a `campaignCriterionOperation`.\n- Negative keywords in shared lists are managed with the mutateSharedCriteria endpoint.\n- The request runs on Google Ads API v25.\n\nSee [AdGroupCriterionService.MutateAdGroupCriteria](https://developers.google.com/google-ads/api/reference/rpc/v25/AdGroupCriterionService/MutateAdGroupCriteria?transport=rest)\nand the [AdGroupCriterion resource](https://developers.google.com/google-ads/api/reference/rpc/v25/AdGroupCriterion?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. ID of the customer whose criteria are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				operations: {
					type: 'array',
					description:
						'Required. The list of operations to perform on individual criteria. Each operation sets exactly one of `create`, `update`, `remove`, `exemptPolicyViolationKeys`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.',
					items: {
						type: 'object',
						properties: {
							create: {
								type: 'object',
								description:
									'Create operation: a new ad group criterion without `resourceName`. Union field `operation`: set only one of `create`, `update`, `remove`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}`.',
									},
									status: {
										type: 'string',
										description:
											'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
										default: '',
										enum: ['', 'ENABLED', 'PAUSED', 'REMOVED'],
									},
									adGroup: {
										type: 'string',
										description:
											'Immutable. The ad group to which the criterion belongs.',
									},
									negative: {
										type: 'boolean',
										description:
											'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
									},
									bidModifier: {
										type: 'number',
										description:
											'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
									},
									cpcBidMicros: {
										type: 'number',
										description: 'The CPC (cost-per-click) bid.',
									},
									cpmBidMicros: {
										type: 'number',
										description:
											'The CPM (cost-per-thousand viewable impressions) bid.',
									},
									cpvBidMicros: {
										type: 'number',
										description: 'The CPV (cost-per-view) bid.',
									},
									percentCpcBidMicros: {
										type: 'number',
										description:
											'The CPC bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].',
									},
									finalUrls: {
										type: 'array',
										description:
											'The list of possible final URLs after all cross-domain redirects for the ad.',
										items: {
											type: 'string',
											description: 'A single final url.',
										},
									},
									finalMobileUrls: {
										type: 'array',
										description:
											'The list of possible final mobile URLs after all cross-domain redirects.',
										items: {
											type: 'string',
											description: 'A single final mobile url.',
										},
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'URL template for appending params to final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									keyword: {
										type: 'object',
										description:
											'Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											text: {
												type: 'string',
												description:
													'The text of the keyword (at most 80 characters and 10 words).',
											},
											matchType: {
												type: 'string',
												description: 'The match type of the keyword.',
												default: '',
												enum: ['', 'EXACT', 'PHRASE', 'BROAD'],
											},
										},
										required: [],
									},
									placement: {
										type: 'object',
										description:
											'Immutable. Placement. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											url: {
												type: 'string',
												description:
													'URL of the placement. For example, "http://www.domain.com".',
											},
										},
										required: [],
									},
									mobileAppCategory: {
										type: 'object',
										description:
											'The mobile app category. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											mobileAppCategoryConstant: {
												type: 'string',
												description:
													'The mobile app category constant resource name.',
											},
										},
										required: [],
									},
									mobileApplication: {
										type: 'object',
										description:
											'The mobile application. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											appId: {
												type: 'string',
												description:
													'A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application\'s package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.',
											},
											name: {
												type: 'string',
												description: 'Name of this mobile application.',
											},
										},
										required: [],
									},
									listingGroup: {
										type: 'object',
										description:
											'Immutable. Listing group. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the listing group.',
												default: '',
												enum: ['', 'SUBDIVISION', 'UNIT'],
											},
											caseValue: {
												type: 'object',
												description:
													'Dimension value with which this listing group is refining its parent. Undefined for the root group.',
												properties: {
													hotelId: {
														type: 'object',
														description:
															'Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the hotel ID.',
															},
														},
														required: [],
													},
													hotelClass: {
														type: 'object',
														description:
															'Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'number',
																description:
																	'Long value of the hotel class.',
															},
														},
														required: [],
													},
													hotelCountryRegion: {
														type: 'object',
														description:
															'Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															countryRegionCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													hotelState: {
														type: 'object',
														description:
															'State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															stateCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													hotelCity: {
														type: 'object',
														description:
															'City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															cityCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													productCategory: {
														type: 'object',
														description:
															'Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															categoryId: {
																type: 'number',
																description:
																	'ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.',
															},
															level: {
																type: 'string',
																description:
																	'Level of the product category.',
																default: '',
																enum: [
																	'',
																	'LEVEL1',
																	'LEVEL2',
																	'LEVEL3',
																	'LEVEL4',
																	'LEVEL5',
																],
															},
														},
														required: [],
													},
													productBrand: {
														type: 'object',
														description:
															'Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product brand.',
															},
														},
														required: [],
													},
													productChannel: {
														type: 'object',
														description:
															'Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															channel: {
																type: 'string',
																description:
																	'Value of the locality.',
																default: '',
																enum: ['', 'ONLINE', 'LOCAL'],
															},
														},
														required: [],
													},
													productChannelExclusivity: {
														type: 'object',
														description:
															'Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															channelExclusivity: {
																type: 'string',
																description:
																	'Value of the availability.',
																default: '',
																enum: [
																	'',
																	'SINGLE_CHANNEL',
																	'MULTI_CHANNEL',
																],
															},
														},
														required: [],
													},
													productCondition: {
														type: 'object',
														description:
															'Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															condition: {
																type: 'string',
																description:
																	'Value of the condition.',
																default: '',
																enum: [
																	'',
																	'NEW',
																	'REFURBISHED',
																	'USED',
																],
															},
														},
														required: [],
													},
													productCustomAttribute: {
														type: 'object',
														description:
															'Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product custom attribute.',
															},
															index: {
																type: 'string',
																description:
																	'Indicates the index of the custom attribute.',
																default: '',
																enum: [
																	'',
																	'INDEX0',
																	'INDEX1',
																	'INDEX2',
																	'INDEX3',
																	'INDEX4',
																],
															},
														},
														required: [],
													},
													productItemId: {
														type: 'object',
														description:
															'Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description: 'Value of the id.',
															},
														},
														required: [],
													},
													productType: {
														type: 'object',
														description:
															'Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description: 'Value of the type.',
															},
															level: {
																type: 'string',
																description: 'Level of the type.',
																default: '',
																enum: [
																	'',
																	'LEVEL1',
																	'LEVEL2',
																	'LEVEL3',
																	'LEVEL4',
																	'LEVEL5',
																],
															},
														},
														required: [],
													},
													activityId: {
														type: 'object',
														description:
															'Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity ID.',
															},
														},
														required: [],
													},
													activityRating: {
														type: 'object',
														description:
															'Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'number',
																description:
																	'Long value of the activity rating.',
															},
														},
														required: [],
													},
													activityCountry: {
														type: 'object',
														description:
															'The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity country. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													activityState: {
														type: 'object',
														description:
															'The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity state. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													activityCity: {
														type: 'object',
														description:
															'The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity city. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
												},
												required: [],
											},
											parentAdGroupCriterion: {
												type: 'string',
												description:
													'Resource name of ad group criterion which is the parent listing group subdivision. Null for the root group.',
											},
											path: {
												type: 'object',
												description:
													'The path of dimensions defining this listing group.',
												properties: {
													dimensions: {
														type: 'array',
														description:
															'The complete path of dimensions through the listing group hierarchy, from the root (excluding the root itself) to this listing group.',
														items: {
															type: 'object',
															properties: {
																hotelId: {
																	type: 'object',
																	description:
																		'Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the hotel ID.',
																		},
																	},
																	required: [],
																},
																hotelClass: {
																	type: 'object',
																	description:
																		'Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'number',
																			description:
																				'Long value of the hotel class.',
																		},
																	},
																	required: [],
																},
																hotelCountryRegion: {
																	type: 'object',
																	description:
																		'Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		countryRegionCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																hotelState: {
																	type: 'object',
																	description:
																		'State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		stateCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																hotelCity: {
																	type: 'object',
																	description:
																		'City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		cityCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																productCategory: {
																	type: 'object',
																	description:
																		'Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		categoryId: {
																			type: 'number',
																			description:
																				'ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.',
																		},
																		level: {
																			type: 'string',
																			description:
																				'Level of the product category.',
																			default: '',
																			enum: [
																				'',
																				'LEVEL1',
																				'LEVEL2',
																				'LEVEL3',
																				'LEVEL4',
																				'LEVEL5',
																			],
																		},
																	},
																	required: [],
																},
																productBrand: {
																	type: 'object',
																	description:
																		'Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product brand.',
																		},
																	},
																	required: [],
																},
																productChannel: {
																	type: 'object',
																	description:
																		'Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		channel: {
																			type: 'string',
																			description:
																				'Value of the locality.',
																			default: '',
																			enum: [
																				'',
																				'ONLINE',
																				'LOCAL',
																			],
																		},
																	},
																	required: [],
																},
																productChannelExclusivity: {
																	type: 'object',
																	description:
																		'Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		channelExclusivity: {
																			type: 'string',
																			description:
																				'Value of the availability.',
																			default: '',
																			enum: [
																				'',
																				'SINGLE_CHANNEL',
																				'MULTI_CHANNEL',
																			],
																		},
																	},
																	required: [],
																},
																productCondition: {
																	type: 'object',
																	description:
																		'Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		condition: {
																			type: 'string',
																			description:
																				'Value of the condition.',
																			default: '',
																			enum: [
																				'',
																				'NEW',
																				'REFURBISHED',
																				'USED',
																			],
																		},
																	},
																	required: [],
																},
																productCustomAttribute: {
																	type: 'object',
																	description:
																		'Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product custom attribute.',
																		},
																		index: {
																			type: 'string',
																			description:
																				'Indicates the index of the custom attribute.',
																			default: '',
																			enum: [
																				'',
																				'INDEX0',
																				'INDEX1',
																				'INDEX2',
																				'INDEX3',
																				'INDEX4',
																			],
																		},
																	},
																	required: [],
																},
																productItemId: {
																	type: 'object',
																	description:
																		'Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Value of the id.',
																		},
																	},
																	required: [],
																},
																productType: {
																	type: 'object',
																	description:
																		'Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Value of the type.',
																		},
																		level: {
																			type: 'string',
																			description:
																				'Level of the type.',
																			default: '',
																			enum: [
																				'',
																				'LEVEL1',
																				'LEVEL2',
																				'LEVEL3',
																				'LEVEL4',
																				'LEVEL5',
																			],
																		},
																	},
																	required: [],
																},
																activityId: {
																	type: 'object',
																	description:
																		'Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity ID.',
																		},
																	},
																	required: [],
																},
																activityRating: {
																	type: 'object',
																	description:
																		'Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'number',
																			description:
																				'Long value of the activity rating.',
																		},
																	},
																	required: [],
																},
																activityCountry: {
																	type: 'object',
																	description:
																		'The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity country. The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																activityState: {
																	type: 'object',
																	description:
																		'The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity state. The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																activityCity: {
																	type: 'object',
																	description:
																		'The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity city. The Geo Target Constant resource name.',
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
										required: [],
									},
									ageRange: {
										type: 'object',
										description:
											'Immutable. Age range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the age range.',
												default: '',
												enum: [
													'',
													'AGE_RANGE_18_24',
													'AGE_RANGE_25_34',
													'AGE_RANGE_35_44',
													'AGE_RANGE_45_54',
													'AGE_RANGE_55_64',
													'AGE_RANGE_65_UP',
													'AGE_RANGE_UNDETERMINED',
												],
											},
										},
										required: [],
									},
									gender: {
										type: 'object',
										description:
											'Immutable. Gender. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the gender.',
												default: '',
												enum: ['', 'MALE', 'FEMALE', 'UNDETERMINED'],
											},
										},
										required: [],
									},
									incomeRange: {
										type: 'object',
										description:
											'Immutable. Income range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the income range.',
												default: '',
												enum: [
													'',
													'INCOME_RANGE_0_50',
													'INCOME_RANGE_50_60',
													'INCOME_RANGE_60_70',
													'INCOME_RANGE_70_80',
													'INCOME_RANGE_80_90',
													'INCOME_RANGE_90_UP',
													'INCOME_RANGE_UNDETERMINED',
												],
											},
										},
										required: [],
									},
									parentalStatus: {
										type: 'object',
										description:
											'Immutable. Parental status. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the parental status.',
												default: '',
												enum: [
													'',
													'PARENT',
													'NOT_A_PARENT',
													'UNDETERMINED',
												],
											},
										},
										required: [],
									},
									userList: {
										type: 'object',
										description:
											'Immutable. User List. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											userList: {
												type: 'string',
												description: 'The User List resource name.',
											},
										},
										required: [],
									},
									youtubeVideo: {
										type: 'object',
										description:
											'Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											videoId: {
												type: 'string',
												description:
													'YouTube video id as it appears on the YouTube watch page.',
											},
										},
										required: [],
									},
									youtubeChannel: {
										type: 'object',
										description:
											'Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											channelId: {
												type: 'string',
												description:
													'The YouTube uploader channel id or the channel code of a YouTube channel.',
											},
										},
										required: [],
									},
									topic: {
										type: 'object',
										description:
											'Immutable. Topic. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											topicConstant: {
												type: 'string',
												description: 'The Topic Constant resource name.',
											},
											path: {
												type: 'array',
												description:
													'The category to target or exclude. Each subsequent element in the array describes a more specific sub-category. For example, "Pets & Animals", "Pets", "Dogs" represents the "Pets & Animals/Pets/Dogs" category.',
												items: {
													type: 'string',
													description: 'A single path.',
												},
											},
										},
										required: [],
									},
									userInterest: {
										type: 'object',
										description:
											'Immutable. User Interest. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											userInterestCategory: {
												type: 'string',
												description: 'The UserInterest resource name.',
											},
										},
										required: [],
									},
									webpage: {
										type: 'object',
										description:
											'Immutable. Webpage Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											criterionName: {
												type: 'string',
												description:
													'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
											},
											conditions: {
												type: 'array',
												description:
													"Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
												items: {
													type: 'object',
													properties: {
														operand: {
															type: 'string',
															description:
																'Operand of webpage targeting condition.',
															default: '',
															enum: [
																'',
																'URL',
																'CATEGORY',
																'PAGE_TITLE',
																'PAGE_CONTENT',
																'CUSTOM_LABEL',
															],
														},
														operator: {
															type: 'string',
															description:
																'Operator of webpage targeting condition.',
															default: '',
															enum: ['', 'EQUALS', 'CONTAINS'],
														},
														argument: {
															type: 'string',
															description:
																'Argument of webpage targeting condition.',
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									appPaymentModel: {
										type: 'object',
										description:
											'Immutable. App Payment Model. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the app payment model.',
												default: '',
												enum: ['', 'PAID'],
											},
										},
										required: [],
									},
									customAffinity: {
										type: 'object',
										description:
											'Immutable. Custom Affinity. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customAffinity: {
												type: 'string',
												description: 'The CustomInterest resource name.',
											},
										},
										required: [],
									},
									customIntent: {
										type: 'object',
										description:
											'Immutable. Custom Intent. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customIntent: {
												type: 'string',
												description: 'The CustomInterest resource name.',
											},
										},
										required: [],
									},
									customAudience: {
										type: 'object',
										description:
											'Immutable. Custom Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customAudience: {
												type: 'string',
												description: 'The CustomAudience resource name.',
											},
										},
										required: [],
									},
									combinedAudience: {
										type: 'object',
										description:
											'Immutable. Combined Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											combinedAudience: {
												type: 'string',
												description: 'The CombinedAudience resource name.',
											},
										},
										required: [],
									},
									audience: {
										type: 'object',
										description:
											'Immutable. Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											audience: {
												type: 'string',
												description: 'The Audience resource name.',
											},
										},
										required: [],
									},
									location: {
										type: 'object',
										description:
											'Immutable. Location. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											geoTargetConstant: {
												type: 'string',
												description:
													'The geo target constant resource name.',
											},
										},
										required: [],
									},
									language: {
										type: 'object',
										description:
											'Immutable. Language. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											languageConstant: {
												type: 'string',
												description: 'The language constant resource name.',
											},
										},
										required: [],
									},
									lifeEvent: {
										type: 'object',
										description:
											'Immutable. Life event campaign criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											lifeEventId: {
												type: 'number',
												description: 'Taxonomy id of the life event.',
											},
										},
										required: [],
									},
									videoLineup: {
										type: 'object',
										description:
											'Immutable. Video lineup criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											videoLineupId: {
												type: 'number',
												description:
													'ID for a Video lineup. Contact your Google business development representative for details.',
											},
										},
										required: [],
									},
									extendedDemographic: {
										type: 'object',
										description:
											'Immutable. Extended demographic criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											extendedDemographicId: {
												type: 'number',
												description:
													'Taxonomy id of the extended demographic group.',
											},
										},
										required: [],
									},
									brandList: {
										type: 'object',
										description:
											'Immutable. Brand list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'Shared set resource name of the brand list.',
											},
										},
										required: [],
									},
									verticalAdsItemGroupRuleList: {
										type: 'object',
										description:
											'Immutable. Vertical ads item group rule list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'The shared set resource name of the vertical ads item group rule list.',
											},
										},
										required: [],
									},
									retailFilterBundle: {
										type: 'object',
										description:
											'The retail filter bundle. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'The resource name of the shared set that contains the retail filter. This field is required.',
											},
										},
										required: [],
									},
									entityBid: {
										type: 'object',
										description:
											'Immutable. Entity bid criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											itemCode: {
												type: 'string',
												description:
													'The ID specifying a particular travel entity, such as a hotel, a thing to do, or an event.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							update: {
								type: 'object',
								description:
									'Update operation: The criterion is expected to have a valid resource name. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}`.',
									},
									status: {
										type: 'string',
										description:
											'The status of the criterion. This is the status of the ad group criterion entity, set by the client. Note: UI reports may incorporate additional information that affects whether a criterion is eligible to run. In some cases a criterion that\'s REMOVED in the API can still show as enabled in the UI. For example, campaigns by default show to users of all age ranges unless excluded. The UI will show each age range as "enabled", since they\'re eligible to see the ads; but AdGroupCriterion.status will show "removed", since no positive criterion was added.',
										default: '',
										enum: ['', 'ENABLED', 'PAUSED', 'REMOVED'],
									},
									adGroup: {
										type: 'string',
										description:
											'Immutable. The ad group to which the criterion belongs.',
									},
									negative: {
										type: 'boolean',
										description:
											'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
									},
									bidModifier: {
										type: 'number',
										description:
											'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
									},
									cpcBidMicros: {
										type: 'number',
										description: 'The CPC (cost-per-click) bid.',
									},
									cpmBidMicros: {
										type: 'number',
										description:
											'The CPM (cost-per-thousand viewable impressions) bid.',
									},
									cpvBidMicros: {
										type: 'number',
										description: 'The CPV (cost-per-view) bid.',
									},
									percentCpcBidMicros: {
										type: 'number',
										description:
											'The CPC bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].',
									},
									finalUrls: {
										type: 'array',
										description:
											'The list of possible final URLs after all cross-domain redirects for the ad.',
										items: {
											type: 'string',
											description: 'A single final url.',
										},
									},
									finalMobileUrls: {
										type: 'array',
										description:
											'The list of possible final mobile URLs after all cross-domain redirects.',
										items: {
											type: 'string',
											description: 'A single final mobile url.',
										},
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'URL template for appending params to final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									keyword: {
										type: 'object',
										description:
											'Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											text: {
												type: 'string',
												description:
													'The text of the keyword (at most 80 characters and 10 words).',
											},
											matchType: {
												type: 'string',
												description: 'The match type of the keyword.',
												default: '',
												enum: ['', 'EXACT', 'PHRASE', 'BROAD'],
											},
										},
										required: [],
									},
									placement: {
										type: 'object',
										description:
											'Immutable. Placement. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											url: {
												type: 'string',
												description:
													'URL of the placement. For example, "http://www.domain.com".',
											},
										},
										required: [],
									},
									mobileAppCategory: {
										type: 'object',
										description:
											'The mobile app category. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											mobileAppCategoryConstant: {
												type: 'string',
												description:
													'The mobile app category constant resource name.',
											},
										},
										required: [],
									},
									mobileApplication: {
										type: 'object',
										description:
											'The mobile application. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											appId: {
												type: 'string',
												description:
													'A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application\'s package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.',
											},
											name: {
												type: 'string',
												description: 'Name of this mobile application.',
											},
										},
										required: [],
									},
									listingGroup: {
										type: 'object',
										description:
											'Immutable. Listing group. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the listing group.',
												default: '',
												enum: ['', 'SUBDIVISION', 'UNIT'],
											},
											caseValue: {
												type: 'object',
												description:
													'Dimension value with which this listing group is refining its parent. Undefined for the root group.',
												properties: {
													hotelId: {
														type: 'object',
														description:
															'Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the hotel ID.',
															},
														},
														required: [],
													},
													hotelClass: {
														type: 'object',
														description:
															'Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'number',
																description:
																	'Long value of the hotel class.',
															},
														},
														required: [],
													},
													hotelCountryRegion: {
														type: 'object',
														description:
															'Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															countryRegionCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													hotelState: {
														type: 'object',
														description:
															'State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															stateCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													hotelCity: {
														type: 'object',
														description:
															'City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															cityCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													productCategory: {
														type: 'object',
														description:
															'Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															categoryId: {
																type: 'number',
																description:
																	'ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.',
															},
															level: {
																type: 'string',
																description:
																	'Level of the product category.',
																default: '',
																enum: [
																	'',
																	'LEVEL1',
																	'LEVEL2',
																	'LEVEL3',
																	'LEVEL4',
																	'LEVEL5',
																],
															},
														},
														required: [],
													},
													productBrand: {
														type: 'object',
														description:
															'Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product brand.',
															},
														},
														required: [],
													},
													productChannel: {
														type: 'object',
														description:
															'Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															channel: {
																type: 'string',
																description:
																	'Value of the locality.',
																default: '',
																enum: ['', 'ONLINE', 'LOCAL'],
															},
														},
														required: [],
													},
													productChannelExclusivity: {
														type: 'object',
														description:
															'Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															channelExclusivity: {
																type: 'string',
																description:
																	'Value of the availability.',
																default: '',
																enum: [
																	'',
																	'SINGLE_CHANNEL',
																	'MULTI_CHANNEL',
																],
															},
														},
														required: [],
													},
													productCondition: {
														type: 'object',
														description:
															'Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															condition: {
																type: 'string',
																description:
																	'Value of the condition.',
																default: '',
																enum: [
																	'',
																	'NEW',
																	'REFURBISHED',
																	'USED',
																],
															},
														},
														required: [],
													},
													productCustomAttribute: {
														type: 'object',
														description:
															'Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product custom attribute.',
															},
															index: {
																type: 'string',
																description:
																	'Indicates the index of the custom attribute.',
																default: '',
																enum: [
																	'',
																	'INDEX0',
																	'INDEX1',
																	'INDEX2',
																	'INDEX3',
																	'INDEX4',
																],
															},
														},
														required: [],
													},
													productItemId: {
														type: 'object',
														description:
															'Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description: 'Value of the id.',
															},
														},
														required: [],
													},
													productType: {
														type: 'object',
														description:
															'Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description: 'Value of the type.',
															},
															level: {
																type: 'string',
																description: 'Level of the type.',
																default: '',
																enum: [
																	'',
																	'LEVEL1',
																	'LEVEL2',
																	'LEVEL3',
																	'LEVEL4',
																	'LEVEL5',
																],
															},
														},
														required: [],
													},
													activityId: {
														type: 'object',
														description:
															'Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity ID.',
															},
														},
														required: [],
													},
													activityRating: {
														type: 'object',
														description:
															'Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'number',
																description:
																	'Long value of the activity rating.',
															},
														},
														required: [],
													},
													activityCountry: {
														type: 'object',
														description:
															'The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity country. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													activityState: {
														type: 'object',
														description:
															'The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity state. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													activityCity: {
														type: 'object',
														description:
															'The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity city. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
												},
												required: [],
											},
											parentAdGroupCriterion: {
												type: 'string',
												description:
													'Resource name of ad group criterion which is the parent listing group subdivision. Null for the root group.',
											},
											path: {
												type: 'object',
												description:
													'The path of dimensions defining this listing group.',
												properties: {
													dimensions: {
														type: 'array',
														description:
															'The complete path of dimensions through the listing group hierarchy, from the root (excluding the root itself) to this listing group.',
														items: {
															type: 'object',
															properties: {
																hotelId: {
																	type: 'object',
																	description:
																		'Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the hotel ID.',
																		},
																	},
																	required: [],
																},
																hotelClass: {
																	type: 'object',
																	description:
																		'Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'number',
																			description:
																				'Long value of the hotel class.',
																		},
																	},
																	required: [],
																},
																hotelCountryRegion: {
																	type: 'object',
																	description:
																		'Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		countryRegionCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																hotelState: {
																	type: 'object',
																	description:
																		'State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		stateCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																hotelCity: {
																	type: 'object',
																	description:
																		'City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		cityCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																productCategory: {
																	type: 'object',
																	description:
																		'Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		categoryId: {
																			type: 'number',
																			description:
																				'ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436.',
																		},
																		level: {
																			type: 'string',
																			description:
																				'Level of the product category.',
																			default: '',
																			enum: [
																				'',
																				'LEVEL1',
																				'LEVEL2',
																				'LEVEL3',
																				'LEVEL4',
																				'LEVEL5',
																			],
																		},
																	},
																	required: [],
																},
																productBrand: {
																	type: 'object',
																	description:
																		'Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product brand.',
																		},
																	},
																	required: [],
																},
																productChannel: {
																	type: 'object',
																	description:
																		'Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		channel: {
																			type: 'string',
																			description:
																				'Value of the locality.',
																			default: '',
																			enum: [
																				'',
																				'ONLINE',
																				'LOCAL',
																			],
																		},
																	},
																	required: [],
																},
																productChannelExclusivity: {
																	type: 'object',
																	description:
																		'Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		channelExclusivity: {
																			type: 'string',
																			description:
																				'Value of the availability.',
																			default: '',
																			enum: [
																				'',
																				'SINGLE_CHANNEL',
																				'MULTI_CHANNEL',
																			],
																		},
																	},
																	required: [],
																},
																productCondition: {
																	type: 'object',
																	description:
																		'Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		condition: {
																			type: 'string',
																			description:
																				'Value of the condition.',
																			default: '',
																			enum: [
																				'',
																				'NEW',
																				'REFURBISHED',
																				'USED',
																			],
																		},
																	},
																	required: [],
																},
																productCustomAttribute: {
																	type: 'object',
																	description:
																		'Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product custom attribute.',
																		},
																		index: {
																			type: 'string',
																			description:
																				'Indicates the index of the custom attribute.',
																			default: '',
																			enum: [
																				'',
																				'INDEX0',
																				'INDEX1',
																				'INDEX2',
																				'INDEX3',
																				'INDEX4',
																			],
																		},
																	},
																	required: [],
																},
																productItemId: {
																	type: 'object',
																	description:
																		'Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Value of the id.',
																		},
																	},
																	required: [],
																},
																productType: {
																	type: 'object',
																	description:
																		'Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Value of the type.',
																		},
																		level: {
																			type: 'string',
																			description:
																				'Level of the type.',
																			default: '',
																			enum: [
																				'',
																				'LEVEL1',
																				'LEVEL2',
																				'LEVEL3',
																				'LEVEL4',
																				'LEVEL5',
																			],
																		},
																	},
																	required: [],
																},
																activityId: {
																	type: 'object',
																	description:
																		'Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity ID.',
																		},
																	},
																	required: [],
																},
																activityRating: {
																	type: 'object',
																	description:
																		'Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'number',
																			description:
																				'Long value of the activity rating.',
																		},
																	},
																	required: [],
																},
																activityCountry: {
																	type: 'object',
																	description:
																		'The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity country. The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																activityState: {
																	type: 'object',
																	description:
																		'The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity state. The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																activityCity: {
																	type: 'object',
																	description:
																		'The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity city. The Geo Target Constant resource name.',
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
										required: [],
									},
									ageRange: {
										type: 'object',
										description:
											'Immutable. Age range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the age range.',
												default: '',
												enum: [
													'',
													'AGE_RANGE_18_24',
													'AGE_RANGE_25_34',
													'AGE_RANGE_35_44',
													'AGE_RANGE_45_54',
													'AGE_RANGE_55_64',
													'AGE_RANGE_65_UP',
													'AGE_RANGE_UNDETERMINED',
												],
											},
										},
										required: [],
									},
									gender: {
										type: 'object',
										description:
											'Immutable. Gender. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the gender.',
												default: '',
												enum: ['', 'MALE', 'FEMALE', 'UNDETERMINED'],
											},
										},
										required: [],
									},
									incomeRange: {
										type: 'object',
										description:
											'Immutable. Income range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the income range.',
												default: '',
												enum: [
													'',
													'INCOME_RANGE_0_50',
													'INCOME_RANGE_50_60',
													'INCOME_RANGE_60_70',
													'INCOME_RANGE_70_80',
													'INCOME_RANGE_80_90',
													'INCOME_RANGE_90_UP',
													'INCOME_RANGE_UNDETERMINED',
												],
											},
										},
										required: [],
									},
									parentalStatus: {
										type: 'object',
										description:
											'Immutable. Parental status. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the parental status.',
												default: '',
												enum: [
													'',
													'PARENT',
													'NOT_A_PARENT',
													'UNDETERMINED',
												],
											},
										},
										required: [],
									},
									userList: {
										type: 'object',
										description:
											'Immutable. User List. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											userList: {
												type: 'string',
												description: 'The User List resource name.',
											},
										},
										required: [],
									},
									youtubeVideo: {
										type: 'object',
										description:
											'Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											videoId: {
												type: 'string',
												description:
													'YouTube video id as it appears on the YouTube watch page.',
											},
										},
										required: [],
									},
									youtubeChannel: {
										type: 'object',
										description:
											'Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											channelId: {
												type: 'string',
												description:
													'The YouTube uploader channel id or the channel code of a YouTube channel.',
											},
										},
										required: [],
									},
									topic: {
										type: 'object',
										description:
											'Immutable. Topic. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											topicConstant: {
												type: 'string',
												description: 'The Topic Constant resource name.',
											},
											path: {
												type: 'array',
												description:
													'The category to target or exclude. Each subsequent element in the array describes a more specific sub-category. For example, "Pets & Animals", "Pets", "Dogs" represents the "Pets & Animals/Pets/Dogs" category.',
												items: {
													type: 'string',
													description: 'A single path.',
												},
											},
										},
										required: [],
									},
									userInterest: {
										type: 'object',
										description:
											'Immutable. User Interest. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											userInterestCategory: {
												type: 'string',
												description: 'The UserInterest resource name.',
											},
										},
										required: [],
									},
									webpage: {
										type: 'object',
										description:
											'Immutable. Webpage Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											criterionName: {
												type: 'string',
												description:
													'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
											},
											conditions: {
												type: 'array',
												description:
													"Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
												items: {
													type: 'object',
													properties: {
														operand: {
															type: 'string',
															description:
																'Operand of webpage targeting condition.',
															default: '',
															enum: [
																'',
																'URL',
																'CATEGORY',
																'PAGE_TITLE',
																'PAGE_CONTENT',
																'CUSTOM_LABEL',
															],
														},
														operator: {
															type: 'string',
															description:
																'Operator of webpage targeting condition.',
															default: '',
															enum: ['', 'EQUALS', 'CONTAINS'],
														},
														argument: {
															type: 'string',
															description:
																'Argument of webpage targeting condition.',
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									appPaymentModel: {
										type: 'object',
										description:
											'Immutable. App Payment Model. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description: 'Type of the app payment model.',
												default: '',
												enum: ['', 'PAID'],
											},
										},
										required: [],
									},
									customAffinity: {
										type: 'object',
										description:
											'Immutable. Custom Affinity. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customAffinity: {
												type: 'string',
												description: 'The CustomInterest resource name.',
											},
										},
										required: [],
									},
									customIntent: {
										type: 'object',
										description:
											'Immutable. Custom Intent. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customIntent: {
												type: 'string',
												description: 'The CustomInterest resource name.',
											},
										},
										required: [],
									},
									customAudience: {
										type: 'object',
										description:
											'Immutable. Custom Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customAudience: {
												type: 'string',
												description: 'The CustomAudience resource name.',
											},
										},
										required: [],
									},
									combinedAudience: {
										type: 'object',
										description:
											'Immutable. Combined Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											combinedAudience: {
												type: 'string',
												description: 'The CombinedAudience resource name.',
											},
										},
										required: [],
									},
									audience: {
										type: 'object',
										description:
											'Immutable. Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											audience: {
												type: 'string',
												description: 'The Audience resource name.',
											},
										},
										required: [],
									},
									location: {
										type: 'object',
										description:
											'Immutable. Location. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											geoTargetConstant: {
												type: 'string',
												description:
													'The geo target constant resource name.',
											},
										},
										required: [],
									},
									language: {
										type: 'object',
										description:
											'Immutable. Language. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											languageConstant: {
												type: 'string',
												description: 'The language constant resource name.',
											},
										},
										required: [],
									},
									lifeEvent: {
										type: 'object',
										description:
											'Immutable. Life event campaign criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											lifeEventId: {
												type: 'number',
												description: 'Taxonomy id of the life event.',
											},
										},
										required: [],
									},
									videoLineup: {
										type: 'object',
										description:
											'Immutable. Video lineup criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											videoLineupId: {
												type: 'number',
												description:
													'ID for a Video lineup. Contact your Google business development representative for details.',
											},
										},
										required: [],
									},
									extendedDemographic: {
										type: 'object',
										description:
											'Immutable. Extended demographic criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											extendedDemographicId: {
												type: 'number',
												description:
													'Taxonomy id of the extended demographic group.',
											},
										},
										required: [],
									},
									brandList: {
										type: 'object',
										description:
											'Immutable. Brand list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'Shared set resource name of the brand list.',
											},
										},
										required: [],
									},
									verticalAdsItemGroupRuleList: {
										type: 'object',
										description:
											'Immutable. Vertical ads item group rule list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'The shared set resource name of the vertical ads item group rule list.',
											},
										},
										required: [],
									},
									retailFilterBundle: {
										type: 'object',
										description:
											'The retail filter bundle. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'The resource name of the shared set that contains the retail filter. This field is required.',
											},
										},
										required: [],
									},
									entityBid: {
										type: 'object',
										description:
											'Immutable. Entity bid criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											itemCode: {
												type: 'string',
												description:
													'The ID specifying a particular travel entity, such as a hotel, a thing to do, or an event.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							remove: {
								type: 'string',
								description:
									'Remove operation: A resource name for the removed criterion is expected, in this format: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}` Union field `operation`: set only one of `create`, `update`, `remove`.',
							},
							updateMask: {
								type: 'string',
								description:
									'Fields of `update` to modify, as a comma-separated list of camelCase paths (for example `status,name`). Required with `update`; omit for `create` and `remove`. A field listed here and left empty in `update` is cleared.',
							},
							exemptPolicyViolationKeys: {
								type: 'array',
								description:
									'The list of policy violation keys that should not cause a PolicyViolationError to be reported. Not all policy violations are exemptable, refer to the isExemptible field in the returned PolicyViolationError. Resources violating these polices will be saved, but will not be eligible to serve. They may begin serving at a later time due to a change in policies, re-review of the resource, or a change in advertiser certificates.',
								items: {
									type: 'object',
									properties: {
										policyName: {
											type: 'string',
											description: 'Unique ID of the violated policy.',
										},
										violatingText: {
											type: 'string',
											description:
												'The text that violates the policy if specified. Otherwise, refers to the policy in general (for example, when requesting to be exempt from the whole policy). If not specified for criterion exemptions, the whole policy is implied. Must be specified for ad exemptions.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
				responseContentType: {
					type: 'string',
					description:
						'The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.',
					default: '',
					enum: ['', 'RESOURCE_NAME_ONLY', 'MUTABLE_RESOURCE'],
				},
			},
			required: ['customerId', 'operations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						properties: {
							resourceName: {
								type: 'string',
								description: 'Returned for successful operations.',
							},
							adGroupCriterion: {
								type: 'object',
								description:
									'The mutated ad group criterion with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the ad group criterion. Ad group criterion resource names have the form: `customers/{customerId}/adGroupCriteria/{adGroupId}~{criterionId}`.',
									},
									criterionId: {
										type: 'string',
										description:
											'Output only. The ID of the criterion. This field is ignored for mutates. Returned as a string.',
									},
									displayName: {
										type: 'string',
										description:
											'Output only. The display name of the criterion. This field is ignored for mutates.',
									},
									status: {
										type: 'string',
										description:
											'The status. One of UNSPECIFIED, UNKNOWN, ENABLED, PAUSED, REMOVED.',
									},
									qualityInfo: {
										type: 'object',
										description:
											'Output only. Information regarding the quality of the criterion.',
										properties: {
											qualityScore: {
												type: 'number',
												description:
													'Output only. The quality score. This field may not be populated if Google does not have enough information to determine a value.',
											},
											creativeQualityScore: {
												type: 'string',
												description:
													'Output only. The performance of the ad compared to other advertisers. One of UNSPECIFIED, UNKNOWN, BELOW_AVERAGE, AVERAGE, ABOVE_AVERAGE.',
											},
											postClickQualityScore: {
												type: 'string',
												description:
													'Output only. The quality score of the landing page. One of UNSPECIFIED, UNKNOWN, BELOW_AVERAGE, AVERAGE, ABOVE_AVERAGE.',
											},
											searchPredictedCtr: {
												type: 'string',
												description:
													'Output only. The clickthrough rate (CTR) compared to that of other advertisers. One of UNSPECIFIED, UNKNOWN, BELOW_AVERAGE, AVERAGE, ABOVE_AVERAGE.',
											},
										},
										required: [],
									},
									adGroup: {
										type: 'string',
										description:
											'Immutable. The ad group to which the criterion belongs.',
									},
									type: {
										type: 'string',
										description:
											'Output only. The type of the criterion. One of UNSPECIFIED, UNKNOWN, KEYWORD, PLACEMENT, MOBILE_APP_CATEGORY, MOBILE_APPLICATION, DEVICE, LOCATION, LISTING_GROUP, AD_SCHEDULE, AGE_RANGE, GENDER, INCOME_RANGE, PARENTAL_STATUS, YOUTUBE_VIDEO, YOUTUBE_CHANNEL, USER_LIST, PROXIMITY, TOPIC, LISTING_SCOPE, LANGUAGE, IP_BLOCK, CONTENT_LABEL, CARRIER, USER_INTEREST, WEBPAGE, OPERATING_SYSTEM_VERSION, APP_PAYMENT_MODEL, MOBILE_DEVICE, CUSTOM_AFFINITY, CUSTOM_INTENT, LOCATION_GROUP, CUSTOM_AUDIENCE, COMBINED_AUDIENCE, KEYWORD_THEME, AUDIENCE, NEGATIVE_KEYWORD_LIST, LOCAL_SERVICE_ID, SEARCH_THEME, BRAND, BRAND_LIST, LIFE_EVENT, WEBPAGE_LIST, VIDEO_LINEUP, PLACEMENT_LIST, VERTICAL_ADS_ITEM_GROUP_RULE_LIST, VERTICAL_ADS_ITEM_GROUP_RULE, VERTICAL_ADS_ITEM_BID, RETAIL_FILTER_BUNDLE, RETAIL_FILTER.',
									},
									negative: {
										type: 'boolean',
										description:
											'Immutable. Whether to target (`false`) or exclude (`true`) the criterion. This field is immutable. To switch a criterion from positive to negative, remove then re-add it.',
									},
									systemServingStatus: {
										type: 'string',
										description:
											'The system serving status. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, RARELY_SERVED.',
									},
									approvalStatus: {
										type: 'string',
										description:
											'The approval status. One of UNSPECIFIED, UNKNOWN, APPROVED, DISAPPROVED, PENDING_REVIEW, UNDER_REVIEW.',
									},
									disapprovalReasons: {
										type: 'array',
										description:
											'Output only. List of disapproval reasons of the criterion. The different reasons for disapproving a criterion can be found here: https://support.google.com/adspolicy/answer/6008942 This field is read-only.',
										items: {
											type: 'string',
											description: 'A single disapproval reason.',
										},
									},
									labels: {
										type: 'array',
										description:
											'Output only. The resource names of labels attached to this ad group criterion.',
										items: { type: 'string', description: 'A single label.' },
									},
									bidModifier: {
										type: 'number',
										description:
											'The modifier for the bid when the criterion matches. The modifier must be in the range: 0.1 - 10.0. Most targetable criteria types support modifiers.',
									},
									cpcBidMicros: {
										type: 'string',
										description:
											'The CPC (cost-per-click) bid. Returned as a string.',
									},
									cpmBidMicros: {
										type: 'string',
										description:
											'The CPM (cost-per-thousand viewable impressions) bid. Returned as a string.',
									},
									cpvBidMicros: {
										type: 'string',
										description:
											'The CPV (cost-per-view) bid. Returned as a string.',
									},
									percentCpcBidMicros: {
										type: 'string',
										description:
											'The CPC bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction]. Returned as a string.',
									},
									effectiveCpcBidMicros: {
										type: 'string',
										description:
											'Output only. The effective CPC (cost-per-click) bid. Returned as a string.',
									},
									effectiveCpmBidMicros: {
										type: 'string',
										description:
											'Output only. The effective CPM (cost-per-thousand viewable impressions) bid. Returned as a string.',
									},
									effectiveCpvBidMicros: {
										type: 'string',
										description:
											'Output only. The effective CPV (cost-per-view) bid. Returned as a string.',
									},
									effectivePercentCpcBidMicros: {
										type: 'string',
										description:
											'Output only. The effective Percent CPC bid amount. Returned as a string.',
									},
									effectiveCpcBidSource: {
										type: 'string',
										description:
											'Output only. Source of the effective CPC bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.',
									},
									effectiveCpmBidSource: {
										type: 'string',
										description:
											'Output only. Source of the effective CPM bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.',
									},
									effectiveCpvBidSource: {
										type: 'string',
										description:
											'Output only. Source of the effective CPV bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.',
									},
									effectivePercentCpcBidSource: {
										type: 'string',
										description:
											'Output only. Source of the effective Percent CPC bid. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.',
									},
									positionEstimates: {
										type: 'object',
										description:
											'Output only. Estimates for criterion bids at various positions.',
										properties: {
											firstPageCpcMicros: {
												type: 'string',
												description:
													'Output only. The estimate of the CPC bid required for ad to be shown on first page of search results. Returned as a string.',
											},
											firstPositionCpcMicros: {
												type: 'string',
												description:
													'Output only. The estimate of the CPC bid required for ad to be displayed in first position, at the top of the first page of search results. Returned as a string.',
											},
											topOfPageCpcMicros: {
												type: 'string',
												description:
													'Output only. The estimate of the CPC bid required for ad to be displayed at the top of the first page of search results. Returned as a string.',
											},
											estimatedAddClicksAtFirstPositionCpc: {
												type: 'string',
												description:
													'Output only. Estimate of how many clicks per week you might get by changing your keyword bid to the value in firstPositionCpcMicros. Returned as a string.',
											},
											estimatedAddCostAtFirstPositionCpc: {
												type: 'string',
												description:
													'Output only. Estimate of how your cost per week might change when changing your keyword bid to the value in firstPositionCpcMicros. Returned as a string.',
											},
										},
										required: [],
									},
									finalUrls: {
										type: 'array',
										description:
											'The list of possible final URLs after all cross-domain redirects for the ad.',
										items: {
											type: 'string',
											description: 'A single final url.',
										},
									},
									finalMobileUrls: {
										type: 'array',
										description:
											'The list of possible final mobile URLs after all cross-domain redirects.',
										items: {
											type: 'string',
											description: 'A single final mobile url.',
										},
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'URL template for appending params to final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									primaryStatus: {
										type: 'string',
										description:
											'The primary status. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, PAUSED, REMOVED, PENDING, NOT_ELIGIBLE.',
									},
									primaryStatusReasons: {
										type: 'array',
										description:
											'Output only. The primary status reasons for the ad group criterion.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_PENDING, CAMPAIGN_CRITERION_NEGATIVE, CAMPAIGN_PAUSED, CAMPAIGN_REMOVED, CAMPAIGN_ENDED, AD_GROUP_PAUSED, AD_GROUP_REMOVED, AD_GROUP_CRITERION_DISAPPROVED, AD_GROUP_CRITERION_RARELY_SERVED, AD_GROUP_CRITERION_LOW_QUALITY, AD_GROUP_CRITERION_UNDER_REVIEW, AD_GROUP_CRITERION_PENDING_REVIEW, AD_GROUP_CRITERION_BELOW_FIRST_PAGE_BID, AD_GROUP_CRITERION_NEGATIVE, AD_GROUP_CRITERION_RESTRICTED, AD_GROUP_CRITERION_PAUSED, AD_GROUP_CRITERION_PAUSED_DUE_TO_LOW_ACTIVITY, AD_GROUP_CRITERION_REMOVED.',
										},
									},
									keyword: {
										type: 'object',
										description:
											'Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											text: {
												type: 'string',
												description:
													'The text of the keyword (at most 80 characters and 10 words).',
											},
											matchType: {
												type: 'string',
												description:
													'The match type of the keyword. One of UNSPECIFIED, UNKNOWN, EXACT, PHRASE, BROAD.',
											},
										},
										required: [],
									},
									placement: {
										type: 'object',
										description:
											'Immutable. Placement. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											url: {
												type: 'string',
												description:
													'URL of the placement. For example, "http://www.domain.com".',
											},
										},
										required: [],
									},
									mobileAppCategory: {
										type: 'object',
										description:
											'The mobile app category. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											mobileAppCategoryConstant: {
												type: 'string',
												description:
													'The mobile app category constant resource name.',
											},
										},
										required: [],
									},
									mobileApplication: {
										type: 'object',
										description:
											'The mobile application. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											appId: {
												type: 'string',
												description:
													'A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application\'s package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.',
											},
											name: {
												type: 'string',
												description: 'Name of this mobile application.',
											},
										},
										required: [],
									},
									listingGroup: {
										type: 'object',
										description:
											'Immutable. Listing group. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description:
													'Type of the listing group. One of UNSPECIFIED, UNKNOWN, SUBDIVISION, UNIT.',
											},
											caseValue: {
												type: 'object',
												description:
													'Dimension value with which this listing group is refining its parent. Undefined for the root group.',
												properties: {
													hotelId: {
														type: 'object',
														description:
															'Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the hotel ID.',
															},
														},
														required: [],
													},
													hotelClass: {
														type: 'object',
														description:
															'Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'Long value of the hotel class. Returned as a string.',
															},
														},
														required: [],
													},
													hotelCountryRegion: {
														type: 'object',
														description:
															'Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															countryRegionCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													hotelState: {
														type: 'object',
														description:
															'State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															stateCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													hotelCity: {
														type: 'object',
														description:
															'City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															cityCriterion: {
																type: 'string',
																description:
																	'The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													productCategory: {
														type: 'object',
														description:
															'Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															categoryId: {
																type: 'string',
																description:
																	'ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436 Returned as a string.',
															},
															level: {
																type: 'string',
																description:
																	'Level of the product category. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.',
															},
														},
														required: [],
													},
													productBrand: {
														type: 'object',
														description:
															'Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product brand.',
															},
														},
														required: [],
													},
													productChannel: {
														type: 'object',
														description:
															'Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															channel: {
																type: 'string',
																description:
																	'Value of the locality. One of UNSPECIFIED, UNKNOWN, ONLINE, LOCAL.',
															},
														},
														required: [],
													},
													productChannelExclusivity: {
														type: 'object',
														description:
															'Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															channelExclusivity: {
																type: 'string',
																description:
																	'Value of the availability. One of UNSPECIFIED, UNKNOWN, SINGLE_CHANNEL, MULTI_CHANNEL.',
															},
														},
														required: [],
													},
													productCondition: {
														type: 'object',
														description:
															'Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															condition: {
																type: 'string',
																description:
																	'Value of the condition. One of UNSPECIFIED, UNKNOWN, NEW, REFURBISHED, USED.',
															},
														},
														required: [],
													},
													productCustomAttribute: {
														type: 'object',
														description:
															'Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product custom attribute.',
															},
															index: {
																type: 'string',
																description:
																	'Indicates the index of the custom attribute. One of UNSPECIFIED, UNKNOWN, INDEX0, INDEX1, INDEX2, INDEX3, INDEX4.',
															},
														},
														required: [],
													},
													productItemId: {
														type: 'object',
														description:
															'Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description: 'Value of the id.',
															},
														},
														required: [],
													},
													productType: {
														type: 'object',
														description:
															'Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description: 'Value of the type.',
															},
															level: {
																type: 'string',
																description:
																	'Level of the type. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.',
															},
														},
														required: [],
													},
													productGrouping: {
														type: 'object',
														description:
															'Grouping of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product grouping.',
															},
														},
														required: [],
													},
													productLabels: {
														type: 'object',
														description:
															'Labels of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product labels.',
															},
														},
														required: [],
													},
													productLegacyCondition: {
														type: 'object',
														description:
															'Legacy condition of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product legacy condition.',
															},
														},
														required: [],
													},
													productTypeFull: {
														type: 'object',
														description:
															'Full type of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the product full type.',
															},
														},
														required: [],
													},
													activityId: {
														type: 'object',
														description:
															'Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity ID.',
															},
														},
														required: [],
													},
													activityRating: {
														type: 'object',
														description:
															'Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'Long value of the activity rating. Returned as a string.',
															},
														},
														required: [],
													},
													activityCountry: {
														type: 'object',
														description:
															'The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity country. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													activityState: {
														type: 'object',
														description:
															'The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity state. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
													activityCity: {
														type: 'object',
														description:
															'The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
														properties: {
															value: {
																type: 'string',
																description:
																	'String value of the activity city. The Geo Target Constant resource name.',
															},
														},
														required: [],
													},
												},
												required: [],
											},
											parentAdGroupCriterion: {
												type: 'string',
												description:
													'Resource name of ad group criterion which is the parent listing group subdivision. Null for the root group.',
											},
											path: {
												type: 'object',
												description:
													'The path of dimensions defining this listing group.',
												properties: {
													dimensions: {
														type: 'array',
														description:
															'The complete path of dimensions through the listing group hierarchy, from the root (excluding the root itself) to this listing group.',
														items: {
															type: 'object',
															properties: {
																hotelId: {
																	type: 'object',
																	description:
																		'Advertiser-specific hotel ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the hotel ID.',
																		},
																	},
																	required: [],
																},
																hotelClass: {
																	type: 'object',
																	description:
																		'Class of the hotel as a number of stars 1 to 5. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Long value of the hotel class. Returned as a string.',
																		},
																	},
																	required: [],
																},
																hotelCountryRegion: {
																	type: 'object',
																	description:
																		'Country or Region the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		countryRegionCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																hotelState: {
																	type: 'object',
																	description:
																		'State the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		stateCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																hotelCity: {
																	type: 'object',
																	description:
																		'City the hotel is located in. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		cityCriterion: {
																			type: 'string',
																			description:
																				'The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																productCategory: {
																	type: 'object',
																	description:
																		'Category of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		categoryId: {
																			type: 'string',
																			description:
																				'ID of the product category. This ID is equivalent to the googleProductCategory ID as described in this article: https://support.google.com/merchants/answer/6324436 Returned as a string.',
																		},
																		level: {
																			type: 'string',
																			description:
																				'Level of the product category. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.',
																		},
																	},
																	required: [],
																},
																productBrand: {
																	type: 'object',
																	description:
																		'Brand of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product brand.',
																		},
																	},
																	required: [],
																},
																productChannel: {
																	type: 'object',
																	description:
																		'Locality of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		channel: {
																			type: 'string',
																			description:
																				'Value of the locality. One of UNSPECIFIED, UNKNOWN, ONLINE, LOCAL.',
																		},
																	},
																	required: [],
																},
																productChannelExclusivity: {
																	type: 'object',
																	description:
																		'Availability of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		channelExclusivity: {
																			type: 'string',
																			description:
																				'Value of the availability. One of UNSPECIFIED, UNKNOWN, SINGLE_CHANNEL, MULTI_CHANNEL.',
																		},
																	},
																	required: [],
																},
																productCondition: {
																	type: 'object',
																	description:
																		'Condition of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		condition: {
																			type: 'string',
																			description:
																				'Value of the condition. One of UNSPECIFIED, UNKNOWN, NEW, REFURBISHED, USED.',
																		},
																	},
																	required: [],
																},
																productCustomAttribute: {
																	type: 'object',
																	description:
																		'Custom attribute of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product custom attribute.',
																		},
																		index: {
																			type: 'string',
																			description:
																				'Indicates the index of the custom attribute. One of UNSPECIFIED, UNKNOWN, INDEX0, INDEX1, INDEX2, INDEX3, INDEX4.',
																		},
																	},
																	required: [],
																},
																productItemId: {
																	type: 'object',
																	description:
																		'Item id of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Value of the id.',
																		},
																	},
																	required: [],
																},
																productType: {
																	type: 'object',
																	description:
																		'Type of a product offer. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Value of the type.',
																		},
																		level: {
																			type: 'string',
																			description:
																				'Level of the type. One of UNSPECIFIED, UNKNOWN, LEVEL1, LEVEL2, LEVEL3, LEVEL4, LEVEL5.',
																		},
																	},
																	required: [],
																},
																productGrouping: {
																	type: 'object',
																	description:
																		'Grouping of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product grouping.',
																		},
																	},
																	required: [],
																},
																productLabels: {
																	type: 'object',
																	description:
																		'Labels of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product labels.',
																		},
																	},
																	required: [],
																},
																productLegacyCondition: {
																	type: 'object',
																	description:
																		'Legacy condition of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product legacy condition.',
																		},
																	},
																	required: [],
																},
																productTypeFull: {
																	type: 'object',
																	description:
																		'Full type of a product offer. This listing dimension is deprecated and it is supported only in Display campaigns. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the product full type.',
																		},
																	},
																	required: [],
																},
																activityId: {
																	type: 'object',
																	description:
																		'Advertiser-specific activity ID. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity ID.',
																		},
																	},
																	required: [],
																},
																activityRating: {
																	type: 'object',
																	description:
																		'Rating of the activity as a number 1 to 5, where 5 is the best. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'Long value of the activity rating. Returned as a string.',
																		},
																	},
																	required: [],
																},
																activityCountry: {
																	type: 'object',
																	description:
																		'The country where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity country. The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																activityState: {
																	type: 'object',
																	description:
																		'The state where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity state. The Geo Target Constant resource name.',
																		},
																	},
																	required: [],
																},
																activityCity: {
																	type: 'object',
																	description:
																		'The city where the travel activity is available. Union field `dimension`: set only one of `hotelId`, `hotelClass`, `hotelCountryRegion`, `hotelState`, `hotelCity`, `productCategory`, `productBrand`, `productChannel`, `productChannelExclusivity`, `productCondition`, `productCustomAttribute`, `productItemId`, `productType`, `productGrouping`, `productLabels`, `productLegacyCondition`, `productTypeFull`, `activityId`, `activityRating`, `activityCountry`, `activityState`, `activityCity`, `unknownListingDimension`.',
																	properties: {
																		value: {
																			type: 'string',
																			description:
																				'String value of the activity city. The Geo Target Constant resource name.',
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
										required: [],
									},
									ageRange: {
										type: 'object',
										description:
											'Immutable. Age range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description:
													'Type of the age range. One of UNSPECIFIED, UNKNOWN, AGE_RANGE_18_24, AGE_RANGE_25_34, AGE_RANGE_35_44, AGE_RANGE_45_54, AGE_RANGE_55_64, AGE_RANGE_65_UP, AGE_RANGE_UNDETERMINED.',
											},
										},
										required: [],
									},
									gender: {
										type: 'object',
										description:
											'Immutable. Gender. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description:
													'Type of the gender. One of UNSPECIFIED, UNKNOWN, MALE, FEMALE, UNDETERMINED.',
											},
										},
										required: [],
									},
									incomeRange: {
										type: 'object',
										description:
											'Immutable. Income range. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description:
													'Type of the income range. One of UNSPECIFIED, UNKNOWN, INCOME_RANGE_0_50, INCOME_RANGE_50_60, INCOME_RANGE_60_70, INCOME_RANGE_70_80, INCOME_RANGE_80_90, INCOME_RANGE_90_UP, INCOME_RANGE_UNDETERMINED.',
											},
										},
										required: [],
									},
									parentalStatus: {
										type: 'object',
										description:
											'Immutable. Parental status. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description:
													'Type of the parental status. One of UNSPECIFIED, UNKNOWN, PARENT, NOT_A_PARENT, UNDETERMINED.',
											},
										},
										required: [],
									},
									userList: {
										type: 'object',
										description:
											'Immutable. User List. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											userList: {
												type: 'string',
												description: 'The User List resource name.',
											},
										},
										required: [],
									},
									youtubeVideo: {
										type: 'object',
										description:
											'Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											videoId: {
												type: 'string',
												description:
													'YouTube video id as it appears on the YouTube watch page.',
											},
										},
										required: [],
									},
									youtubeChannel: {
										type: 'object',
										description:
											'Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											channelId: {
												type: 'string',
												description:
													'The YouTube uploader channel id or the channel code of a YouTube channel.',
											},
										},
										required: [],
									},
									topic: {
										type: 'object',
										description:
											'Immutable. Topic. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											topicConstant: {
												type: 'string',
												description: 'The Topic Constant resource name.',
											},
											path: {
												type: 'array',
												description:
													'The category to target or exclude. Each subsequent element in the array describes a more specific sub-category. For example, "Pets & Animals", "Pets", "Dogs" represents the "Pets & Animals/Pets/Dogs" category.',
												items: {
													type: 'string',
													description: 'A single path.',
												},
											},
										},
										required: [],
									},
									userInterest: {
										type: 'object',
										description:
											'Immutable. User Interest. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											userInterestCategory: {
												type: 'string',
												description: 'The UserInterest resource name.',
											},
										},
										required: [],
									},
									webpage: {
										type: 'object',
										description:
											'Immutable. Webpage Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											criterionName: {
												type: 'string',
												description:
													'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
											},
											conditions: {
												type: 'array',
												description:
													"Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
												items: {
													type: 'object',
													properties: {
														operand: {
															type: 'string',
															description:
																'The operand. One of UNSPECIFIED, UNKNOWN, URL, CATEGORY, PAGE_TITLE, PAGE_CONTENT, CUSTOM_LABEL.',
														},
														operator: {
															type: 'string',
															description:
																'The operator. One of UNSPECIFIED, UNKNOWN, EQUALS, CONTAINS.',
														},
														argument: {
															type: 'string',
															description:
																'Argument of webpage targeting condition.',
														},
													},
													required: [],
												},
											},
											coveragePercentage: {
												type: 'number',
												description:
													'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
											},
											sample: {
												type: 'object',
												description:
													'List of sample urls that match the website target. This field is read-only.',
												properties: {
													sampleUrls: {
														type: 'array',
														description: 'Sample URLs of the webpage.',
														items: {
															type: 'string',
															description: 'A single sample url.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									appPaymentModel: {
										type: 'object',
										description:
											'Immutable. App Payment Model. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											type: {
												type: 'string',
												description:
													'Type of the app payment model. One of UNSPECIFIED, UNKNOWN, PAID.',
											},
										},
										required: [],
									},
									customAffinity: {
										type: 'object',
										description:
											'Immutable. Custom Affinity. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customAffinity: {
												type: 'string',
												description: 'The CustomInterest resource name.',
											},
										},
										required: [],
									},
									customIntent: {
										type: 'object',
										description:
											'Immutable. Custom Intent. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customIntent: {
												type: 'string',
												description: 'The CustomInterest resource name.',
											},
										},
										required: [],
									},
									customAudience: {
										type: 'object',
										description:
											'Immutable. Custom Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											customAudience: {
												type: 'string',
												description: 'The CustomAudience resource name.',
											},
										},
										required: [],
									},
									combinedAudience: {
										type: 'object',
										description:
											'Immutable. Combined Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											combinedAudience: {
												type: 'string',
												description: 'The CombinedAudience resource name.',
											},
										},
										required: [],
									},
									audience: {
										type: 'object',
										description:
											'Immutable. Audience. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											audience: {
												type: 'string',
												description: 'The Audience resource name.',
											},
										},
										required: [],
									},
									location: {
										type: 'object',
										description:
											'Immutable. Location. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											geoTargetConstant: {
												type: 'string',
												description:
													'The geo target constant resource name.',
											},
										},
										required: [],
									},
									language: {
										type: 'object',
										description:
											'Immutable. Language. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											languageConstant: {
												type: 'string',
												description: 'The language constant resource name.',
											},
										},
										required: [],
									},
									lifeEvent: {
										type: 'object',
										description:
											'Immutable. Life event campaign criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											lifeEventId: {
												type: 'string',
												description:
													'Taxonomy id of the life event. Returned as a string.',
											},
										},
										required: [],
									},
									videoLineup: {
										type: 'object',
										description:
											'Immutable. Video lineup criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											videoLineupId: {
												type: 'string',
												description:
													'ID for a Video lineup. Contact your Google business development representative for details. Returned as a string.',
											},
										},
										required: [],
									},
									extendedDemographic: {
										type: 'object',
										description:
											'Immutable. Extended demographic criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											extendedDemographicId: {
												type: 'string',
												description:
													'Taxonomy id of the extended demographic group. Returned as a string.',
											},
										},
										required: [],
									},
									brandList: {
										type: 'object',
										description:
											'Immutable. Brand list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'Shared set resource name of the brand list.',
											},
										},
										required: [],
									},
									verticalAdsItemGroupRuleList: {
										type: 'object',
										description:
											'Immutable. Vertical ads item group rule list criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'The shared set resource name of the vertical ads item group rule list.',
											},
										},
										required: [],
									},
									retailFilterBundle: {
										type: 'object',
										description:
											'The retail filter bundle. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											sharedSet: {
												type: 'string',
												description:
													'The resource name of the shared set that contains the retail filter. This field is required.',
											},
										},
										required: [],
									},
									entityBid: {
										type: 'object',
										description:
											'Immutable. Entity bid criterion. Union field `criterion`: set only one of `keyword`, `placement`, `mobileAppCategory`, `mobileApplication`, `listingGroup`, `ageRange`, `gender`, `incomeRange`, `parentalStatus`, `userList`, `youtubeVideo`, `youtubeChannel`, `topic`, `userInterest`, `webpage`, `appPaymentModel`, `customAffinity`, `customIntent`, `customAudience`, `combinedAudience`, `audience`, `location`, `language`, `lifeEvent`, `videoLineup`, `extendedDemographic`, `brandList`, `verticalAdsItemGroupRuleList`, `retailFilterBundle`, `entityBid`.',
										properties: {
											itemCode: {
												type: 'string',
												description:
													'The ID specifying a particular travel entity, such as a hotel, a thing to do, or an event.',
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
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateAdGroups',
		label: 'Mutate ad groups',
		description: 'Creates, updates, or removes ad groups in a Google Ads account.',
		context:
			'---\nname: mutateAdGroups\ndescription: Creates, updates, or removes ad groups in a Google Ads account.\n---\n\nCalls `AdGroupService.MutateAdGroups` (`POST /customers/{customerId}/adGroups:mutate`). One request carries one or more\noperations; each operation sets exactly one of `create`, `update`, or `remove`.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens.\n- `operations`: each operation object sets exactly one of `create`, `update`, or `remove`; `updateMask` accompanies\n  `update` only.\n  - `create`: an ad group without `resourceName`. Set `name`, `campaign` (`customers/{customerId}/campaigns/{campaignId}`)\n    and, where the campaign\'s bidding scheme needs it, a bid such as `cpcBidMicros`. `type` is immutable and must\n    match the campaign\'s channel (for example `SEARCH_STANDARD`, `DISPLAY_STANDARD`, `SHOPPING_PRODUCT_ADS`). `status`\n    defaults to `ENABLED`.\n  - `update`: an ad group with its `resourceName` plus the fields to change, and `updateMask` naming those fields in\n    camelCase (`status,cpcBidMicros`). Fields not listed in `updateMask` are left unchanged; a field listed and left\n    empty is cleared. Read the current values first with a GAQL query (`SELECT ad_group.id, ad_group.name,\n    ad_group.status, ad_group.cpc_bid_micros FROM ad_group WHERE ad_group.id = ...`) through the Google Ads Reports\n    app\'s search or searchStream endpoint, which run on the same connection.\n  - `remove`: the resource name `customers/{customerId}/adGroups/{adGroupId}`. Removal is permanent.\n- `partialFailure`, `validateOnly`: as in the other mutate endpoints of this app.\n- `responseContentType`: `MUTABLE_RESOURCE` returns the mutated ad group in `results[].adGroup`.\n\nBids are in micros (1,000,000 micros = 1 unit of the account currency). 64-bit integers are returned as strings.\n\n## Output\n\n`results` has one entry per operation with the `resourceName` of the ad group (the ad group ID is the last path\nsegment) and, with `MUTABLE_RESOURCE`, the `adGroup` object with its mutable fields.\n\n## Example\n\nPause an ad group:\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    {\n      "update": { "resourceName": "customers/1234567890/adGroups/444", "status": "PAUSED" },\n      "updateMask": "status"\n    }\n  ],\n  "responseContentType": "MUTABLE_RESOURCE"\n}\n```\n\n## Limitations\n\n- `type` and `campaign` are immutable and cannot be changed after creation.\n- Removed ad groups cannot be restored.\n- Keywords and other targeting inside an ad group are managed with the mutateAdGroupCriteria endpoint.\n- The request runs on Google Ads API v25.\n\nSee [AdGroupService.MutateAdGroups](https://developers.google.com/google-ads/api/reference/rpc/v25/AdGroupService/MutateAdGroups?transport=rest)\nand the [AdGroup resource](https://developers.google.com/google-ads/api/reference/rpc/v25/AdGroup?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. The ID of the customer whose ad groups are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				operations: {
					type: 'array',
					description:
						'Required. The list of operations to perform on individual ad groups. Each operation sets exactly one of `create`, `update`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.',
					items: {
						type: 'object',
						properties: {
							create: {
								type: 'object',
								description:
									'Create operation: a new ad group without `resourceName`. Union field `operation`: set only one of `create`, `update`, `remove`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customerId}/adGroups/{adGroupId}`.',
									},
									name: {
										type: 'string',
										description:
											'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
									},
									status: {
										type: 'string',
										description: 'The status of the ad group.',
										default: '',
										enum: ['', 'ENABLED', 'PAUSED', 'REMOVED'],
									},
									type: {
										type: 'string',
										description: 'Immutable. The type of the ad group.',
										default: '',
										enum: [
											'',
											'SEARCH_STANDARD',
											'DISPLAY_STANDARD',
											'SHOPPING_PRODUCT_ADS',
											'HOTEL_ADS',
											'SHOPPING_SMART_ADS',
											'VIDEO_BUMPER',
											'VIDEO_TRUE_VIEW_IN_STREAM',
											'VIDEO_TRUE_VIEW_IN_DISPLAY',
											'VIDEO_NON_SKIPPABLE_IN_STREAM',
											'SEARCH_DYNAMIC_ADS',
											'SHOPPING_COMPARISON_LISTING_ADS',
											'PROMOTED_HOTEL_ADS',
											'VIDEO_RESPONSIVE',
											'VIDEO_EFFICIENT_REACH',
											'SMART_CAMPAIGN_ADS',
											'TRAVEL_ADS',
											'YOUTUBE_AUDIO',
										],
									},
									adRotationMode: {
										type: 'string',
										description: 'The ad rotation mode of the ad group.',
										default: '',
										enum: ['', 'OPTIMIZE', 'ROTATE_FOREVER'],
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									campaign: {
										type: 'string',
										description:
											'Immutable. The campaign to which the ad group belongs.',
									},
									cpcBidMicros: {
										type: 'number',
										description:
											"The maximum CPC (cost-per-click) bid. This field is used when the ad group's effective bidding strategy is Manual CPC. This field is not applicable and will be ignored if the ad group's campaign is using a portfolio bidding strategy.",
									},
									cpmBidMicros: {
										type: 'number',
										description:
											'The maximum CPM (cost-per-thousand viewable impressions) bid.',
									},
									targetCpaMicros: {
										type: 'number',
										description:
											"The target CPA (cost-per-acquisition). If the ad group's campaign bidding strategy is TargetCpa or MaximizeConversions (with its targetCpa field set), then this field overrides the target CPA specified in the campaign's bidding strategy. Otherwise, this value is ignored.",
									},
									cpvBidMicros: {
										type: 'number',
										description: 'The CPV (cost-per-view) bid.',
									},
									targetCpmMicros: {
										type: 'number',
										description:
											'Average amount in micros that the advertiser is willing to pay for every thousand times the ad is shown.',
									},
									targetRoas: {
										type: 'number',
										description:
											"The target ROAS (return-on-ad-spend) for this ad group. This field lets you override the target ROAS specified in the campaign's bidding strategy, but only if the campaign is using a standard (not portfolio) `TargetRoas` strategy or a standard `MaximizeConversionValue` strategy with its `targetRoas` field set. If the campaign is using a portfolio bidding strategy, this field cannot be set and attempting to do so will result in an error. For any other bidding strategies, this value is ignored. To see the actual target ROAS being used by the ad group, considering potential overrides, query the `effectiveTargetRoas` and `effectiveTargetRoasSource` fields.",
									},
									percentCpcBidMicros: {
										type: 'number',
										description:
											'The percent cpc bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].',
									},
									fixedCpmMicros: {
										type: 'number',
										description:
											'The fixed amount in micros that the advertiser pays for every thousand impressions of the ad.',
									},
									targetCpvMicros: {
										type: 'number',
										description:
											'Average amount in micros that the advertiser is willing to pay for every ad view.',
									},
									targetCpcMicros: {
										type: 'number',
										description:
											'Average amount in micros that the advertiser is willing to pay for every ad click. Overrides the target CPC configured at the campaign level.',
									},
									optimizedTargetingEnabled: {
										type: 'boolean',
										description:
											'True if optimized targeting is enabled. Optimized Targeting is the replacement for Audience Expansion.',
									},
									excludeDemographicExpansion: {
										type: 'boolean',
										description:
											'When this value is true, demographics will be excluded from the types of targeting which are expanded when optimizedTargetingEnabled is true. When optimizedTargetingEnabled is false, this field is ignored. Default is false.',
									},
									displayCustomBidDimension: {
										type: 'string',
										description:
											'Lets advertisers specify a targeting dimension on which to place absolute bids. This is only applicable for campaigns that target only the display network and not search.',
										default: '',
										enum: [
											'',
											'KEYWORD',
											'AUDIENCE',
											'TOPIC',
											'GENDER',
											'AGE_RANGE',
											'PLACEMENT',
											'PARENTAL_STATUS',
											'INCOME_RANGE',
										],
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'URL template for appending params to Final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									targetingSetting: {
										type: 'object',
										description: 'Setting for targeting related features.',
										properties: {
											targetRestrictions: {
												type: 'array',
												description:
													'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
												items: {
													type: 'object',
													properties: {
														targetingDimension: {
															type: 'string',
															description:
																'The targeting dimension that these settings apply to.',
															default: '',
															enum: [
																'',
																'KEYWORD',
																'AUDIENCE',
																'TOPIC',
																'GENDER',
																'AGE_RANGE',
																'PLACEMENT',
																'PARENTAL_STATUS',
																'INCOME_RANGE',
															],
														},
														bidOnly: {
															type: 'boolean',
															description:
																'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
														},
													},
													required: [],
												},
											},
											targetRestrictionOperations: {
												type: 'array',
												description:
													'The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.',
												items: {
													type: 'object',
													properties: {
														operator: {
															type: 'string',
															description:
																'Type of list operation to perform.',
															default: '',
															enum: ['', 'ADD', 'REMOVE'],
														},
														value: {
															type: 'object',
															description:
																'The target restriction being added to or removed from the list.',
															properties: {
																targetingDimension: {
																	type: 'string',
																	description:
																		'The targeting dimension that these settings apply to.',
																	default: '',
																	enum: [
																		'',
																		'KEYWORD',
																		'AUDIENCE',
																		'TOPIC',
																		'GENDER',
																		'AGE_RANGE',
																		'PLACEMENT',
																		'PARENTAL_STATUS',
																		'INCOME_RANGE',
																	],
																},
																bidOnly: {
																	type: 'boolean',
																	description:
																		'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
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
									audienceSetting: {
										type: 'object',
										description:
											'Immutable. Setting for audience related features.',
										properties: {
											useAudienceGrouped: {
												type: 'boolean',
												description:
													'Immutable. If true, this ad group uses an Audience resource for audience targeting. If false, this ad group may use audience segment criteria instead.',
											},
										},
										required: [],
									},
									excludedParentAssetFieldTypes: {
										type: 'string',
										description:
											'The asset field types that should be excluded from this ad group. Asset links with these field types will not be inherited by this ad group from the upper levels.',
										default: '',
										enum: [
											'',
											'HEADLINE',
											'DESCRIPTION',
											'MANDATORY_AD_TEXT',
											'MARKETING_IMAGE',
											'MEDIA_BUNDLE',
											'YOUTUBE_VIDEO',
											'BOOK_ON_GOOGLE',
											'LEAD_FORM',
											'PROMOTION',
											'CALLOUT',
											'STRUCTURED_SNIPPET',
											'SITELINK',
											'MOBILE_APP',
											'HOTEL_CALLOUT',
											'CALL',
											'PRICE',
											'LONG_HEADLINE',
											'BUSINESS_NAME',
											'SQUARE_MARKETING_IMAGE',
											'PORTRAIT_MARKETING_IMAGE',
											'LOGO',
											'LANDSCAPE_LOGO',
											'VIDEO',
											'CALL_TO_ACTION_SELECTION',
											'AD_IMAGE',
											'BUSINESS_LOGO',
											'HOTEL_PROPERTY',
											'DEMAND_GEN_CAROUSEL_CARD',
											'BUSINESS_MESSAGE',
											'TALL_PORTRAIT_MARKETING_IMAGE',
											'RELATED_YOUTUBE_VIDEOS',
											'LANDING_PAGE_PREVIEW',
											'LONG_DESCRIPTION',
											'CALL_TO_ACTION',
											'CLASSIC_DISPLAY_IMAGE',
											'TEXT_DISCLAIMER',
										],
									},
									excludedParentAssetSetTypes: {
										type: 'string',
										description:
											'The asset set types that should be excluded from this ad group. Asset set links with these types will not be inherited by this ad group from the upper levels. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this ad group, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this ad group. Only LOCATION_SYNC is currently supported.',
										default: '',
										enum: [
											'',
											'PAGE_FEED',
											'DYNAMIC_EDUCATION',
											'MERCHANT_CENTER_FEED',
											'DYNAMIC_REAL_ESTATE',
											'DYNAMIC_CUSTOM',
											'DYNAMIC_HOTELS_AND_RENTALS',
											'DYNAMIC_FLIGHTS',
											'DYNAMIC_TRAVEL',
											'DYNAMIC_LOCAL',
											'DYNAMIC_JOBS',
											'LOCATION_SYNC',
											'BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP',
											'CHAIN_DYNAMIC_LOCATION_GROUP',
											'STATIC_LOCATION_GROUP',
											'HOTEL_PROPERTY',
											'TRAVEL_FEED',
										],
									},
									demandGenAdGroupSettings: {
										type: 'object',
										description: 'Settings for Demand Gen ad groups.',
										properties: {
											channelControls: {
												type: 'object',
												description:
													'Channel controls for Demand Gen ad groups.',
												properties: {
													channelStrategy: {
														type: 'string',
														description:
															'The channel strategy. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.',
														default: '',
														enum: [
															'',
															'ALL_CHANNELS',
															'ALL_OWNED_AND_OPERATED_CHANNELS',
														],
													},
													selectedChannels: {
														type: 'object',
														description:
															'Explicitly selected channels. This field should be set with at least one true value when present. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.',
														properties: {
															youtubeInStream: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube In-Stream channel.',
															},
															youtubeInFeed: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube In-Feed channel.',
															},
															youtubeShorts: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube Shorts channel.',
															},
															discover: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Discover channel.',
															},
															gmail: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Gmail channel.',
															},
															display: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Display channel.',
															},
															maps: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Maps channel.',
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
									videoAdGroupSettings: {
										type: 'object',
										description: 'Settings for video ad groups.',
										properties: {
											videoAdSequence: {
												type: 'object',
												description:
													'The video ads sequence step settings containing step ID.',
												properties: {
													stepId: {
														type: 'number',
														description:
															'The ID of this sequence step from an existing `campaign.videoCampaignSettings.videoAdSequence` definition. Only one Ad Group can point to a given `stepId`.',
													},
												},
												required: [],
											},
										},
										required: [],
									},
									aiMaxAdGroupSetting: {
										type: 'object',
										description:
											'Settings for AI Max feature in standard search adgroups.',
										properties: {
											disableSearchTermMatching: {
												type: 'boolean',
												description:
													'Disable search term matching for this adgroup when AI Max is enabled. Search term matching uses broad match, asset-based, and landing page-based technology to improve reach.',
											},
										},
										required: [],
									},
									verticalAdsFormatSetting: {
										type: 'object',
										description:
											'Vertical ads setting feature to enable/disable ad group format controls in search campaigns. This setting requires AiMaxAdGroupSetting to be enabled and a travel feed to be attached to the campaign.',
										properties: {
											disableTextAds: {
												type: 'boolean',
												description:
													'If true, text ads will be disabled for this ad group.',
											},
											enableBookingLinks: {
												type: 'boolean',
												description:
													'If true, booking links will be enabled for this ad group.',
											},
											enableVerticalPromotionAds: {
												type: 'boolean',
												description:
													'If true, vertical promotion ads will be enabled for this ad group.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							update: {
								type: 'object',
								description:
									'Update operation: The ad group is expected to have a valid resource name. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customerId}/adGroups/{adGroupId}`.',
									},
									name: {
										type: 'string',
										description:
											'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
									},
									status: {
										type: 'string',
										description: 'The status of the ad group.',
										default: '',
										enum: ['', 'ENABLED', 'PAUSED', 'REMOVED'],
									},
									type: {
										type: 'string',
										description: 'Immutable. The type of the ad group.',
										default: '',
										enum: [
											'',
											'SEARCH_STANDARD',
											'DISPLAY_STANDARD',
											'SHOPPING_PRODUCT_ADS',
											'HOTEL_ADS',
											'SHOPPING_SMART_ADS',
											'VIDEO_BUMPER',
											'VIDEO_TRUE_VIEW_IN_STREAM',
											'VIDEO_TRUE_VIEW_IN_DISPLAY',
											'VIDEO_NON_SKIPPABLE_IN_STREAM',
											'SEARCH_DYNAMIC_ADS',
											'SHOPPING_COMPARISON_LISTING_ADS',
											'PROMOTED_HOTEL_ADS',
											'VIDEO_RESPONSIVE',
											'VIDEO_EFFICIENT_REACH',
											'SMART_CAMPAIGN_ADS',
											'TRAVEL_ADS',
											'YOUTUBE_AUDIO',
										],
									},
									adRotationMode: {
										type: 'string',
										description: 'The ad rotation mode of the ad group.',
										default: '',
										enum: ['', 'OPTIMIZE', 'ROTATE_FOREVER'],
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									campaign: {
										type: 'string',
										description:
											'Immutable. The campaign to which the ad group belongs.',
									},
									cpcBidMicros: {
										type: 'number',
										description:
											"The maximum CPC (cost-per-click) bid. This field is used when the ad group's effective bidding strategy is Manual CPC. This field is not applicable and will be ignored if the ad group's campaign is using a portfolio bidding strategy.",
									},
									cpmBidMicros: {
										type: 'number',
										description:
											'The maximum CPM (cost-per-thousand viewable impressions) bid.',
									},
									targetCpaMicros: {
										type: 'number',
										description:
											"The target CPA (cost-per-acquisition). If the ad group's campaign bidding strategy is TargetCpa or MaximizeConversions (with its targetCpa field set), then this field overrides the target CPA specified in the campaign's bidding strategy. Otherwise, this value is ignored.",
									},
									cpvBidMicros: {
										type: 'number',
										description: 'The CPV (cost-per-view) bid.',
									},
									targetCpmMicros: {
										type: 'number',
										description:
											'Average amount in micros that the advertiser is willing to pay for every thousand times the ad is shown.',
									},
									targetRoas: {
										type: 'number',
										description:
											"The target ROAS (return-on-ad-spend) for this ad group. This field lets you override the target ROAS specified in the campaign's bidding strategy, but only if the campaign is using a standard (not portfolio) `TargetRoas` strategy or a standard `MaximizeConversionValue` strategy with its `targetRoas` field set. If the campaign is using a portfolio bidding strategy, this field cannot be set and attempting to do so will result in an error. For any other bidding strategies, this value is ignored. To see the actual target ROAS being used by the ad group, considering potential overrides, query the `effectiveTargetRoas` and `effectiveTargetRoasSource` fields.",
									},
									percentCpcBidMicros: {
										type: 'number',
										description:
											'The percent cpc bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction].',
									},
									fixedCpmMicros: {
										type: 'number',
										description:
											'The fixed amount in micros that the advertiser pays for every thousand impressions of the ad.',
									},
									targetCpvMicros: {
										type: 'number',
										description:
											'Average amount in micros that the advertiser is willing to pay for every ad view.',
									},
									targetCpcMicros: {
										type: 'number',
										description:
											'Average amount in micros that the advertiser is willing to pay for every ad click. Overrides the target CPC configured at the campaign level.',
									},
									optimizedTargetingEnabled: {
										type: 'boolean',
										description:
											'True if optimized targeting is enabled. Optimized Targeting is the replacement for Audience Expansion.',
									},
									excludeDemographicExpansion: {
										type: 'boolean',
										description:
											'When this value is true, demographics will be excluded from the types of targeting which are expanded when optimizedTargetingEnabled is true. When optimizedTargetingEnabled is false, this field is ignored. Default is false.',
									},
									displayCustomBidDimension: {
										type: 'string',
										description:
											'Lets advertisers specify a targeting dimension on which to place absolute bids. This is only applicable for campaigns that target only the display network and not search.',
										default: '',
										enum: [
											'',
											'KEYWORD',
											'AUDIENCE',
											'TOPIC',
											'GENDER',
											'AGE_RANGE',
											'PLACEMENT',
											'PARENTAL_STATUS',
											'INCOME_RANGE',
										],
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'URL template for appending params to Final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									targetingSetting: {
										type: 'object',
										description: 'Setting for targeting related features.',
										properties: {
											targetRestrictions: {
												type: 'array',
												description:
													'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
												items: {
													type: 'object',
													properties: {
														targetingDimension: {
															type: 'string',
															description:
																'The targeting dimension that these settings apply to.',
															default: '',
															enum: [
																'',
																'KEYWORD',
																'AUDIENCE',
																'TOPIC',
																'GENDER',
																'AGE_RANGE',
																'PLACEMENT',
																'PARENTAL_STATUS',
																'INCOME_RANGE',
															],
														},
														bidOnly: {
															type: 'boolean',
															description:
																'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
														},
													},
													required: [],
												},
											},
											targetRestrictionOperations: {
												type: 'array',
												description:
													'The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.',
												items: {
													type: 'object',
													properties: {
														operator: {
															type: 'string',
															description:
																'Type of list operation to perform.',
															default: '',
															enum: ['', 'ADD', 'REMOVE'],
														},
														value: {
															type: 'object',
															description:
																'The target restriction being added to or removed from the list.',
															properties: {
																targetingDimension: {
																	type: 'string',
																	description:
																		'The targeting dimension that these settings apply to.',
																	default: '',
																	enum: [
																		'',
																		'KEYWORD',
																		'AUDIENCE',
																		'TOPIC',
																		'GENDER',
																		'AGE_RANGE',
																		'PLACEMENT',
																		'PARENTAL_STATUS',
																		'INCOME_RANGE',
																	],
																},
																bidOnly: {
																	type: 'boolean',
																	description:
																		'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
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
									audienceSetting: {
										type: 'object',
										description:
											'Immutable. Setting for audience related features.',
										properties: {
											useAudienceGrouped: {
												type: 'boolean',
												description:
													'Immutable. If true, this ad group uses an Audience resource for audience targeting. If false, this ad group may use audience segment criteria instead.',
											},
										},
										required: [],
									},
									excludedParentAssetFieldTypes: {
										type: 'string',
										description:
											'The asset field types that should be excluded from this ad group. Asset links with these field types will not be inherited by this ad group from the upper levels.',
										default: '',
										enum: [
											'',
											'HEADLINE',
											'DESCRIPTION',
											'MANDATORY_AD_TEXT',
											'MARKETING_IMAGE',
											'MEDIA_BUNDLE',
											'YOUTUBE_VIDEO',
											'BOOK_ON_GOOGLE',
											'LEAD_FORM',
											'PROMOTION',
											'CALLOUT',
											'STRUCTURED_SNIPPET',
											'SITELINK',
											'MOBILE_APP',
											'HOTEL_CALLOUT',
											'CALL',
											'PRICE',
											'LONG_HEADLINE',
											'BUSINESS_NAME',
											'SQUARE_MARKETING_IMAGE',
											'PORTRAIT_MARKETING_IMAGE',
											'LOGO',
											'LANDSCAPE_LOGO',
											'VIDEO',
											'CALL_TO_ACTION_SELECTION',
											'AD_IMAGE',
											'BUSINESS_LOGO',
											'HOTEL_PROPERTY',
											'DEMAND_GEN_CAROUSEL_CARD',
											'BUSINESS_MESSAGE',
											'TALL_PORTRAIT_MARKETING_IMAGE',
											'RELATED_YOUTUBE_VIDEOS',
											'LANDING_PAGE_PREVIEW',
											'LONG_DESCRIPTION',
											'CALL_TO_ACTION',
											'CLASSIC_DISPLAY_IMAGE',
											'TEXT_DISCLAIMER',
										],
									},
									excludedParentAssetSetTypes: {
										type: 'string',
										description:
											'The asset set types that should be excluded from this ad group. Asset set links with these types will not be inherited by this ad group from the upper levels. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this ad group, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this ad group. Only LOCATION_SYNC is currently supported.',
										default: '',
										enum: [
											'',
											'PAGE_FEED',
											'DYNAMIC_EDUCATION',
											'MERCHANT_CENTER_FEED',
											'DYNAMIC_REAL_ESTATE',
											'DYNAMIC_CUSTOM',
											'DYNAMIC_HOTELS_AND_RENTALS',
											'DYNAMIC_FLIGHTS',
											'DYNAMIC_TRAVEL',
											'DYNAMIC_LOCAL',
											'DYNAMIC_JOBS',
											'LOCATION_SYNC',
											'BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP',
											'CHAIN_DYNAMIC_LOCATION_GROUP',
											'STATIC_LOCATION_GROUP',
											'HOTEL_PROPERTY',
											'TRAVEL_FEED',
										],
									},
									demandGenAdGroupSettings: {
										type: 'object',
										description: 'Settings for Demand Gen ad groups.',
										properties: {
											channelControls: {
												type: 'object',
												description:
													'Channel controls for Demand Gen ad groups.',
												properties: {
													channelStrategy: {
														type: 'string',
														description:
															'The channel strategy. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.',
														default: '',
														enum: [
															'',
															'ALL_CHANNELS',
															'ALL_OWNED_AND_OPERATED_CHANNELS',
														],
													},
													selectedChannels: {
														type: 'object',
														description:
															'Explicitly selected channels. This field should be set with at least one true value when present. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.',
														properties: {
															youtubeInStream: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube In-Stream channel.',
															},
															youtubeInFeed: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube In-Feed channel.',
															},
															youtubeShorts: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube Shorts channel.',
															},
															discover: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Discover channel.',
															},
															gmail: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Gmail channel.',
															},
															display: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Display channel.',
															},
															maps: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Maps channel.',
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
									videoAdGroupSettings: {
										type: 'object',
										description: 'Settings for video ad groups.',
										properties: {
											videoAdSequence: {
												type: 'object',
												description:
													'The video ads sequence step settings containing step ID.',
												properties: {
													stepId: {
														type: 'number',
														description:
															'The ID of this sequence step from an existing `campaign.videoCampaignSettings.videoAdSequence` definition. Only one Ad Group can point to a given `stepId`.',
													},
												},
												required: [],
											},
										},
										required: [],
									},
									aiMaxAdGroupSetting: {
										type: 'object',
										description:
											'Settings for AI Max feature in standard search adgroups.',
										properties: {
											disableSearchTermMatching: {
												type: 'boolean',
												description:
													'Disable search term matching for this adgroup when AI Max is enabled. Search term matching uses broad match, asset-based, and landing page-based technology to improve reach.',
											},
										},
										required: [],
									},
									verticalAdsFormatSetting: {
										type: 'object',
										description:
											'Vertical ads setting feature to enable/disable ad group format controls in search campaigns. This setting requires AiMaxAdGroupSetting to be enabled and a travel feed to be attached to the campaign.',
										properties: {
											disableTextAds: {
												type: 'boolean',
												description:
													'If true, text ads will be disabled for this ad group.',
											},
											enableBookingLinks: {
												type: 'boolean',
												description:
													'If true, booking links will be enabled for this ad group.',
											},
											enableVerticalPromotionAds: {
												type: 'boolean',
												description:
													'If true, vertical promotion ads will be enabled for this ad group.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							remove: {
								type: 'string',
								description:
									'Remove operation: A resource name for the removed ad group is expected, in this format: `customers/{customerId}/adGroups/{adGroupId}` Union field `operation`: set only one of `create`, `update`, `remove`.',
							},
							updateMask: {
								type: 'string',
								description:
									'Fields of `update` to modify, as a comma-separated list of camelCase paths (for example `status,name`). Required with `update`; omit for `create` and `remove`. A field listed here and left empty in `update` is cleared.',
							},
						},
						required: [],
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
				responseContentType: {
					type: 'string',
					description:
						'The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.',
					default: '',
					enum: ['', 'RESOURCE_NAME_ONLY', 'MUTABLE_RESOURCE'],
				},
			},
			required: ['customerId', 'operations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						properties: {
							resourceName: {
								type: 'string',
								description: 'Returned for successful operations.',
							},
							adGroup: {
								type: 'object',
								description:
									'The mutated ad group with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the ad group. Ad group resource names have the form: `customers/{customerId}/adGroups/{adGroupId}`.',
									},
									id: {
										type: 'string',
										description:
											'Output only. The ID of the ad group. Returned as a string.',
									},
									name: {
										type: 'string',
										description:
											'The name of the ad group. This field is required and should not be empty when creating new ad groups. It must contain fewer than 255 UTF-8 full-width characters. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
									},
									status: {
										type: 'string',
										description:
											'The status of the ad group. One of UNSPECIFIED, UNKNOWN, ENABLED, PAUSED, REMOVED.',
									},
									type: {
										type: 'string',
										description:
											'Immutable. The type of the ad group. One of UNSPECIFIED, UNKNOWN, SEARCH_STANDARD, DISPLAY_STANDARD, SHOPPING_PRODUCT_ADS, HOTEL_ADS, SHOPPING_SMART_ADS, VIDEO_BUMPER, VIDEO_TRUE_VIEW_IN_STREAM, VIDEO_TRUE_VIEW_IN_DISPLAY, VIDEO_NON_SKIPPABLE_IN_STREAM, SEARCH_DYNAMIC_ADS, SHOPPING_COMPARISON_LISTING_ADS, PROMOTED_HOTEL_ADS, VIDEO_RESPONSIVE, VIDEO_EFFICIENT_REACH, SMART_CAMPAIGN_ADS, TRAVEL_ADS, YOUTUBE_AUDIO.',
									},
									adRotationMode: {
										type: 'string',
										description:
											'The ad rotation mode of the ad group. One of UNSPECIFIED, UNKNOWN, OPTIMIZE, ROTATE_FOREVER.',
									},
									baseAdGroup: {
										type: 'string',
										description:
											'Output only. For draft or experiment ad groups, this field is the resource name of the base ad group from which this ad group was created. If a draft or experiment ad group does not have a base ad group, then this field is null. For base ad groups, this field equals the ad group resource name. This field is read-only.',
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									campaign: {
										type: 'string',
										description:
											'Immutable. The campaign to which the ad group belongs.',
									},
									cpcBidMicros: {
										type: 'string',
										description:
											"The maximum CPC (cost-per-click) bid. This field is used when the ad group's effective bidding strategy is Manual CPC. This field is not applicable and will be ignored if the ad group's campaign is using a portfolio bidding strategy. Returned as a string.",
									},
									effectiveCpcBidMicros: {
										type: 'string',
										description:
											'Output only. Value will be same as that of the CPC (cost-per-click) bid value when the bidding strategy is one of manual cpc, enhanced cpc, page one promoted or target outrank share, otherwise the value will be null. Returned as a string.',
									},
									cpmBidMicros: {
										type: 'string',
										description:
											'The maximum CPM (cost-per-thousand viewable impressions) bid. Returned as a string.',
									},
									targetCpaMicros: {
										type: 'string',
										description:
											"The target CPA (cost-per-acquisition). If the ad group's campaign bidding strategy is TargetCpa or MaximizeConversions (with its targetCpa field set), then this field overrides the target CPA specified in the campaign's bidding strategy. Otherwise, this value is ignored. Returned as a string.",
									},
									cpvBidMicros: {
										type: 'string',
										description:
											'The CPV (cost-per-view) bid. Returned as a string.',
									},
									targetCpmMicros: {
										type: 'string',
										description:
											'Average amount in micros that the advertiser is willing to pay for every thousand times the ad is shown. Returned as a string.',
									},
									targetRoas: {
										type: 'number',
										description:
											"The target ROAS (return-on-ad-spend) for this ad group. This field lets you override the target ROAS specified in the campaign's bidding strategy, but only if the campaign is using a standard (not portfolio) `TargetRoas` strategy or a standard `MaximizeConversionValue` strategy with its `targetRoas` field set. If the campaign is using a portfolio bidding strategy, this field cannot be set and attempting to do so will result in an error. For any other bidding strategies, this value is ignored. To see the actual target ROAS being used by the ad group, considering potential overrides, query the `effectiveTargetRoas` and `effectiveTargetRoasSource` fields.",
									},
									percentCpcBidMicros: {
										type: 'string',
										description:
											'The percent cpc bid amount, expressed as a fraction of the advertised price for some good or service. The valid range for the fraction is [0,1) and the value stored here is 1,000,000 * [fraction]. Returned as a string.',
									},
									fixedCpmMicros: {
										type: 'string',
										description:
											'The fixed amount in micros that the advertiser pays for every thousand impressions of the ad. Returned as a string.',
									},
									targetCpvMicros: {
										type: 'string',
										description:
											'Average amount in micros that the advertiser is willing to pay for every ad view. Returned as a string.',
									},
									targetCpcMicros: {
										type: 'string',
										description:
											'Average amount in micros that the advertiser is willing to pay for every ad click. Overrides the target CPC configured at the campaign level. Returned as a string.',
									},
									optimizedTargetingEnabled: {
										type: 'boolean',
										description:
											'True if optimized targeting is enabled. Optimized Targeting is the replacement for Audience Expansion.',
									},
									excludeDemographicExpansion: {
										type: 'boolean',
										description:
											'When this value is true, demographics will be excluded from the types of targeting which are expanded when optimizedTargetingEnabled is true. When optimizedTargetingEnabled is false, this field is ignored. Default is false.',
									},
									displayCustomBidDimension: {
										type: 'string',
										description:
											'Lets advertisers specify a targeting dimension on which to place absolute bids. This is only applicable for campaigns that target only the display network and not search. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.',
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'URL template for appending params to Final URL. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									targetingSetting: {
										type: 'object',
										description: 'Setting for targeting related features.',
										properties: {
											targetRestrictions: {
												type: 'array',
												description:
													'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
												items: {
													type: 'object',
													properties: {
														targetingDimension: {
															type: 'string',
															description:
																'The targeting dimension that these settings apply to. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.',
														},
														bidOnly: {
															type: 'boolean',
															description:
																'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
														},
													},
													required: [],
												},
											},
											targetRestrictionOperations: {
												type: 'array',
												description:
													'The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.',
												items: {
													type: 'object',
													properties: {
														operator: {
															type: 'string',
															description:
																'Type of list operation to perform. One of UNSPECIFIED, UNKNOWN, ADD, REMOVE.',
														},
														value: {
															type: 'object',
															description:
																'The target restriction being added to or removed from the list.',
															properties: {
																targetingDimension: {
																	type: 'string',
																	description:
																		'The targeting dimension that these settings apply to. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.',
																},
																bidOnly: {
																	type: 'boolean',
																	description:
																		'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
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
									audienceSetting: {
										type: 'object',
										description:
											'Immutable. Setting for audience related features.',
										properties: {
											useAudienceGrouped: {
												type: 'boolean',
												description:
													'Immutable. If true, this ad group uses an Audience resource for audience targeting. If false, this ad group may use audience segment criteria instead.',
											},
										},
										required: [],
									},
									effectiveTargetCpaMicros: {
										type: 'string',
										description:
											'Output only. The effective target CPA (cost-per-acquisition). This field is read-only. Returned as a string.',
									},
									effectiveTargetCpaSource: {
										type: 'string',
										description:
											'Output only. Source of the effective target CPA. This field is read-only. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.',
									},
									effectiveTargetRoas: {
										type: 'number',
										description:
											'Output only. The effective target ROAS (return-on-ad-spend). This field is read-only.',
									},
									effectiveTargetRoasSource: {
										type: 'string',
										description:
											'Output only. Source of the effective target ROAS. This field is read-only. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.',
									},
									effectiveTargetCpc: {
										type: 'string',
										description:
											'Output only. The effective target CPC (cost-per-click). This field is read-only. Returned as a string.',
									},
									effectiveTargetCpcSource: {
										type: 'string',
										description:
											'Output only. Source of the effective target CPC. This field is read-only. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_BIDDING_STRATEGY, AD_GROUP, AD_GROUP_CRITERION.',
									},
									labels: {
										type: 'array',
										description:
											'Output only. The resource names of labels attached to this ad group.',
										items: { type: 'string', description: 'A single label.' },
									},
									excludedParentAssetFieldTypes: {
										type: 'array',
										description:
											'The asset field types that should be excluded from this ad group. Asset links with these field types will not be inherited by this ad group from the upper levels.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, HEADLINE, DESCRIPTION, MANDATORY_AD_TEXT, MARKETING_IMAGE, MEDIA_BUNDLE, YOUTUBE_VIDEO, BOOK_ON_GOOGLE, LEAD_FORM, PROMOTION, CALLOUT, STRUCTURED_SNIPPET, SITELINK, MOBILE_APP, HOTEL_CALLOUT, CALL, PRICE, LONG_HEADLINE, BUSINESS_NAME, SQUARE_MARKETING_IMAGE, PORTRAIT_MARKETING_IMAGE, LOGO, LANDSCAPE_LOGO, VIDEO, CALL_TO_ACTION_SELECTION, AD_IMAGE, BUSINESS_LOGO, HOTEL_PROPERTY, DEMAND_GEN_CAROUSEL_CARD, BUSINESS_MESSAGE, TALL_PORTRAIT_MARKETING_IMAGE, RELATED_YOUTUBE_VIDEOS, LANDING_PAGE_PREVIEW, LONG_DESCRIPTION, CALL_TO_ACTION, CLASSIC_DISPLAY_IMAGE, TEXT_DISCLAIMER.',
										},
									},
									excludedParentAssetSetTypes: {
										type: 'array',
										description:
											'The asset set types that should be excluded from this ad group. Asset set links with these types will not be inherited by this ad group from the upper levels. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this ad group, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this ad group. Only LOCATION_SYNC is currently supported.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, PAGE_FEED, DYNAMIC_EDUCATION, MERCHANT_CENTER_FEED, DYNAMIC_REAL_ESTATE, DYNAMIC_CUSTOM, DYNAMIC_HOTELS_AND_RENTALS, DYNAMIC_FLIGHTS, DYNAMIC_TRAVEL, DYNAMIC_LOCAL, DYNAMIC_JOBS, LOCATION_SYNC, BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, STATIC_LOCATION_GROUP, HOTEL_PROPERTY, TRAVEL_FEED.',
										},
									},
									primaryStatus: {
										type: 'string',
										description:
											'Output only. Provides aggregated view into why an ad group is not serving or not serving optimally. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, PAUSED, REMOVED, PENDING, NOT_ELIGIBLE, LIMITED.',
									},
									primaryStatusReasons: {
										type: 'array',
										description:
											'Output only. Provides reasons for why an ad group is not serving or not serving optimally.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_REMOVED, CAMPAIGN_PAUSED, CAMPAIGN_PENDING, CAMPAIGN_ENDED, AD_GROUP_PAUSED, AD_GROUP_REMOVED, AD_GROUP_INCOMPLETE, KEYWORDS_PAUSED, NO_KEYWORDS, AD_GROUP_ADS_PAUSED, NO_AD_GROUP_ADS, HAS_ADS_DISAPPROVED, HAS_ADS_LIMITED_BY_POLICY, MOST_ADS_UNDER_REVIEW, CAMPAIGN_DRAFT, AD_GROUP_PAUSED_DUE_TO_LOW_ACTIVITY.',
										},
									},
									demandGenAdGroupSettings: {
										type: 'object',
										description: 'Settings for Demand Gen ad groups.',
										properties: {
											channelControls: {
												type: 'object',
												description:
													'Channel controls for Demand Gen ad groups.',
												properties: {
													channelConfig: {
														type: 'string',
														description:
															'The channel config. One of UNSPECIFIED, UNKNOWN, CHANNEL_STRATEGY, SELECTED_CHANNELS.',
													},
													channelStrategy: {
														type: 'string',
														description:
															'The channel strategy. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`. One of UNSPECIFIED, UNKNOWN, ALL_CHANNELS, ALL_OWNED_AND_OPERATED_CHANNELS.',
													},
													selectedChannels: {
														type: 'object',
														description:
															'Explicitly selected channels. This field should be set with at least one true value when present. Union field `channelConfiguration`: set only one of `channelStrategy`, `selectedChannels`.',
														properties: {
															youtubeInStream: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube In-Stream channel.',
															},
															youtubeInFeed: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube In-Feed channel.',
															},
															youtubeShorts: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the YouTube Shorts channel.',
															},
															discover: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Discover channel.',
															},
															gmail: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Gmail channel.',
															},
															display: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Display channel.',
															},
															maps: {
																type: 'boolean',
																description:
																	'Whether to enable ads on the Maps channel.',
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
									videoAdGroupSettings: {
										type: 'object',
										description: 'Settings for video ad groups.',
										properties: {
											videoAdSequence: {
												type: 'object',
												description:
													'The video ads sequence step settings containing step ID.',
												properties: {
													stepId: {
														type: 'string',
														description:
															'The ID of this sequence step from an existing `campaign.videoCampaignSettings.videoAdSequence` definition. Only one Ad Group can point to a given `stepId`. Returned as a string.',
													},
												},
												required: [],
											},
										},
										required: [],
									},
									aiMaxAdGroupSetting: {
										type: 'object',
										description:
											'Settings for AI Max feature in standard search adgroups.',
										properties: {
											disableSearchTermMatching: {
												type: 'boolean',
												description:
													'Disable search term matching for this adgroup when AI Max is enabled. Search term matching uses broad match, asset-based, and landing page-based technology to improve reach.',
											},
										},
										required: [],
									},
									verticalAdsFormatSetting: {
										type: 'object',
										description:
											'Vertical ads setting feature to enable/disable ad group format controls in search campaigns. This setting requires AiMaxAdGroupSetting to be enabled and a travel feed to be attached to the campaign.',
										properties: {
											disableTextAds: {
												type: 'boolean',
												description:
													'If true, text ads will be disabled for this ad group.',
											},
											enableBookingLinks: {
												type: 'boolean',
												description:
													'If true, booking links will be enabled for this ad group.',
											},
											enableVerticalPromotionAds: {
												type: 'boolean',
												description:
													'If true, vertical promotion ads will be enabled for this ad group.',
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
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateCampaignBudgets',
		label: 'Mutate campaign budgets',
		description: 'Creates, updates, or removes campaign budgets in a Google Ads account.',
		context:
			'---\nname: mutateCampaignBudgets\ndescription: Creates, updates, or removes campaign budgets in a Google Ads account.\n---\n\nCalls `CampaignBudgetService.MutateCampaignBudgets` (`POST /customers/{customerId}/campaignBudgets:mutate`). One\nrequest carries one or more operations; each operation sets exactly one of `create`, `update`, or `remove`.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens.\n- `operations`: each operation object sets exactly one of `create`, `update`, or `remove`; `updateMask` accompanies\n  `update` only.\n  - `create`: a budget without `resourceName`. Set `amountMicros` (daily budget, `period` `DAILY`, the default) or\n    `totalAmountMicros` (`period` `CUSTOM_PERIOD`), never both. `explicitlyShared` defaults to `true` and then\n    requires a `name`; a non-shared budget (`false`) takes its name from the single campaign that uses it.\n    `deliveryMethod` defaults to `STANDARD`.\n  - `update`: a budget with its `resourceName` plus the fields to change, and `updateMask` naming those fields in\n    camelCase (`amountMicros,name`). `period` and `type` are immutable; a shared budget cannot become non-shared.\n    Read the current values first with a GAQL query (`SELECT campaign_budget.id, campaign_budget.amount_micros, ...\n    FROM campaign_budget WHERE campaign_budget.id = ...`) through the Google Ads Reports app\'s search or\n    searchStream endpoint.\n  - `remove`: the resource name `customers/{customerId}/campaignBudgets/{budgetId}`. A budget still used by a\n    campaign cannot be removed.\n- `partialFailure`, `validateOnly`: as in the other mutate endpoints of this app.\n- `responseContentType`: `MUTABLE_RESOURCE` returns the mutated budget in `results[].campaignBudget`.\n\nAmounts are in micros (1,000,000 micros = 1 unit of the account currency). 64-bit integers are returned as strings.\n\n## Output\n\n`results` has one entry per operation with the `resourceName` of the budget (the budget ID is the last path segment)\nand, with `MUTABLE_RESOURCE`, the `campaignBudget` object with its mutable fields. Output-only fields such as `status`,\n`referenceCount` and the `recommendedBudget*` values are read with a GAQL query through the Google Ads Reports app.\n\n## Example\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    {\n      "create": {\n        "name": "Spring sale budget",\n        "amountMicros": 5000000,\n        "deliveryMethod": "STANDARD",\n        "explicitlyShared": false\n      }\n    }\n  ],\n  "responseContentType": "MUTABLE_RESOURCE"\n}\n```\n\nThe returned `resourceName` is what a campaign\'s `campaignBudget` field expects (see the mutateCampaigns endpoint).\n\n## Limitations\n\n- `amountMicros` and `totalAmountMicros` are mutually exclusive.\n- Removal fails while any campaign references the budget.\n- The request runs on Google Ads API v25.\n\nSee [CampaignBudgetService.MutateCampaignBudgets](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignBudgetService/MutateCampaignBudgets?transport=rest)\nand the [CampaignBudget resource](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignBudget?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. The ID of the customer whose campaign budgets are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				operations: {
					type: 'array',
					description:
						'Required. The list of operations to perform on individual campaign budgets. Each operation sets exactly one of `create`, `update`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.',
					items: {
						type: 'object',
						properties: {
							create: {
								type: 'object',
								description:
									'Create operation: a new campaign budget without `resourceName`. Note that `explicitlyShared` defaults to `true` if unspecified. A non-shared budget can be updated to explicitly shared, but an explicitly shared budget cannot become non-shared. Union field `operation`: set only one of `create`, `update`, `remove`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customerId}/campaignBudgets/{campaignBudgetId}`.',
									},
									name: {
										type: 'string',
										description:
											"The name of the campaign budget. When creating a campaign budget through CampaignBudgetService, every explicitly shared campaign budget must have a non-null, non-empty name. Campaign budgets that are not explicitly shared derive their name from the attached campaign's name. The length of this string must be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).",
									},
									amountMicros: {
										type: 'number',
										description:
											"The average daily amount to be spent by the campaign. This field is used when the CampaignBudget `period` is set to `DAILY`, which is the default. Amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. The effective monthly spend is capped at 30.4 times this daily amount. This field is mutually exclusive with 'totalAmountMicros'. Only one of 'amountMicros' or 'totalAmountMicros' should be set.",
									},
									totalAmountMicros: {
										type: 'number',
										description:
											"The total amount to be spent by the campaign over its entire duration. This field is used *only* when the CampaignBudget `period` is set to `CUSTOM_PERIOD`. It represents the budget cap for the campaign's lifetime, rather than a daily limit. The amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. This field is mutually exclusive with 'amountMicros'. Only one of 'totalAmountMicros' or 'amountMicros' should be set.",
									},
									deliveryMethod: {
										type: 'string',
										description:
											'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
										default: '',
										enum: ['', 'STANDARD', 'ACCELERATED'],
									},
									explicitlyShared: {
										type: 'boolean',
										description:
											"Specifies whether the budget is explicitly shared. Defaults to true if unspecified in a create operation. If true, the budget was created with the purpose of sharing across one or more campaigns. If false, the budget was created with the intention of only being used with a single campaign. The budget's name and status will stay in sync with the campaign's name and status. Attempting to share the budget with a second campaign will result in an error. A non-shared budget can become an explicitly shared. The same operation must also assign the budget a name. A shared campaign budget can never become non-shared.",
									},
									period: {
										type: 'string',
										description:
											'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
										default: '',
										enum: ['', 'DAILY', 'CUSTOM_PERIOD'],
									},
									type: {
										type: 'string',
										description: 'Immutable. The type of the campaign budget.',
										default: '',
										enum: [
											'',
											'STANDARD',
											'FIXED_CPA',
											'SMART_CAMPAIGN',
											'LOCAL_SERVICES',
										],
									},
									alignedBiddingStrategyId: {
										type: 'number',
										description:
											'ID of the portfolio bidding strategy that this shared campaign budget is aligned with. When a bidding strategy and a campaign budget are aligned, they are attached to the same set of campaigns. After a campaign budget is aligned with a bidding strategy, campaigns that are added to the campaign budget must also use the aligned bidding strategy.',
									},
								},
								required: [],
							},
							update: {
								type: 'object',
								description:
									'Update operation: The campaign budget is expected to have a valid resource name, and `updateMask` must be populated with the fields to modify. Note that `explicitlyShared` defaults to `true` if unspecified. A non-shared budget can be updated to explicitly shared, but an explicitly shared budget cannot become non-shared. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customerId}/campaignBudgets/{campaignBudgetId}`.',
									},
									name: {
										type: 'string',
										description:
											"The name of the campaign budget. When creating a campaign budget through CampaignBudgetService, every explicitly shared campaign budget must have a non-null, non-empty name. Campaign budgets that are not explicitly shared derive their name from the attached campaign's name. The length of this string must be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).",
									},
									amountMicros: {
										type: 'number',
										description:
											"The average daily amount to be spent by the campaign. This field is used when the CampaignBudget `period` is set to `DAILY`, which is the default. Amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. The effective monthly spend is capped at 30.4 times this daily amount. This field is mutually exclusive with 'totalAmountMicros'. Only one of 'amountMicros' or 'totalAmountMicros' should be set.",
									},
									totalAmountMicros: {
										type: 'number',
										description:
											"The total amount to be spent by the campaign over its entire duration. This field is used *only* when the CampaignBudget `period` is set to `CUSTOM_PERIOD`. It represents the budget cap for the campaign's lifetime, rather than a daily limit. The amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. This field is mutually exclusive with 'amountMicros'. Only one of 'totalAmountMicros' or 'amountMicros' should be set.",
									},
									deliveryMethod: {
										type: 'string',
										description:
											'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation.',
										default: '',
										enum: ['', 'STANDARD', 'ACCELERATED'],
									},
									explicitlyShared: {
										type: 'boolean',
										description:
											"Specifies whether the budget is explicitly shared. Defaults to true if unspecified in a create operation. If true, the budget was created with the purpose of sharing across one or more campaigns. If false, the budget was created with the intention of only being used with a single campaign. The budget's name and status will stay in sync with the campaign's name and status. Attempting to share the budget with a second campaign will result in an error. A non-shared budget can become an explicitly shared. The same operation must also assign the budget a name. A shared campaign budget can never become non-shared.",
									},
									period: {
										type: 'string',
										description:
											'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified.',
										default: '',
										enum: ['', 'DAILY', 'CUSTOM_PERIOD'],
									},
									type: {
										type: 'string',
										description: 'Immutable. The type of the campaign budget.',
										default: '',
										enum: [
											'',
											'STANDARD',
											'FIXED_CPA',
											'SMART_CAMPAIGN',
											'LOCAL_SERVICES',
										],
									},
									alignedBiddingStrategyId: {
										type: 'number',
										description:
											'ID of the portfolio bidding strategy that this shared campaign budget is aligned with. When a bidding strategy and a campaign budget are aligned, they are attached to the same set of campaigns. After a campaign budget is aligned with a bidding strategy, campaigns that are added to the campaign budget must also use the aligned bidding strategy.',
									},
								},
								required: [],
							},
							remove: {
								type: 'string',
								description:
									'Remove operation: A resource name for the removed budget is expected, in this format: `customers/{customerId}/campaignBudgets/{budgetId}` Union field `operation`: set only one of `create`, `update`, `remove`.',
							},
							updateMask: {
								type: 'string',
								description:
									'Fields of `update` to modify, as a comma-separated list of camelCase paths (for example `status,name`). Required with `update`; omit for `create` and `remove`. A field listed here and left empty in `update` is cleared.',
							},
						},
						required: [],
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
				responseContentType: {
					type: 'string',
					description:
						'The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.',
					default: '',
					enum: ['', 'RESOURCE_NAME_ONLY', 'MUTABLE_RESOURCE'],
				},
			},
			required: ['customerId', 'operations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						properties: {
							resourceName: {
								type: 'string',
								description: 'Returned for successful operations.',
							},
							campaignBudget: {
								type: 'object',
								description:
									'The mutated campaign budget with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign budget. Campaign budget resource names have the form: `customers/{customerId}/campaignBudgets/{campaignBudgetId}`.',
									},
									id: {
										type: 'string',
										description:
											'Output only. The ID of the campaign budget. A campaign budget is created using the CampaignBudgetService create operation and is assigned a budget ID. A budget ID can be shared across different campaigns; the system will then allocate the campaign budget among different campaigns to get optimum results. Returned as a string.',
									},
									name: {
										type: 'string',
										description:
											"The name of the campaign budget. When creating a campaign budget through CampaignBudgetService, every explicitly shared campaign budget must have a non-null, non-empty name. Campaign budgets that are not explicitly shared derive their name from the attached campaign's name. The length of this string must be between 1 and 255, inclusive, in UTF-8 bytes, (trimmed).",
									},
									amountMicros: {
										type: 'string',
										description:
											"The average daily amount to be spent by the campaign. This field is used when the CampaignBudget `period` is set to `DAILY`, which is the default. Amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. The effective monthly spend is capped at 30.4 times this daily amount. This field is mutually exclusive with 'totalAmountMicros'. Only one of 'amountMicros' or 'totalAmountMicros' should be set. Returned as a string.",
									},
									totalAmountMicros: {
										type: 'string',
										description:
											"The total amount to be spent by the campaign over its entire duration. This field is used *only* when the CampaignBudget `period` is set to `CUSTOM_PERIOD`. It represents the budget cap for the campaign's lifetime, rather than a daily limit. The amount is specified in micros in the account's local currency. One million micros is equivalent to one currency unit. This field is mutually exclusive with 'amountMicros'. Only one of 'totalAmountMicros' or 'amountMicros' should be set. Returned as a string.",
									},
									status: {
										type: 'string',
										description:
											'Output only. The status of this campaign budget. This field is read-only. One of UNSPECIFIED, UNKNOWN, ENABLED, REMOVED.',
									},
									deliveryMethod: {
										type: 'string',
										description:
											'The delivery method that determines the rate at which the campaign budget is spent. Defaults to STANDARD if unspecified in a create operation. One of UNSPECIFIED, UNKNOWN, STANDARD, ACCELERATED.',
									},
									explicitlyShared: {
										type: 'boolean',
										description:
											"Specifies whether the budget is explicitly shared. Defaults to true if unspecified in a create operation. If true, the budget was created with the purpose of sharing across one or more campaigns. If false, the budget was created with the intention of only being used with a single campaign. The budget's name and status will stay in sync with the campaign's name and status. Attempting to share the budget with a second campaign will result in an error. A non-shared budget can become an explicitly shared. The same operation must also assign the budget a name. A shared campaign budget can never become non-shared.",
									},
									referenceCount: {
										type: 'string',
										description:
											'Output only. The number of campaigns actively using the budget. This field is read-only. Returned as a string.',
									},
									hasRecommendedBudget: {
										type: 'boolean',
										description:
											'Output only. Indicates whether there is a recommended budget for this campaign budget. This field is read-only.',
									},
									recommendedBudgetAmountMicros: {
										type: 'string',
										description:
											'Output only. The recommended budget amount. If no recommendation is available, this will be set to the budget amount. Amount is specified in micros, where one million is equivalent to one currency unit. This field is read-only. Returned as a string.',
									},
									period: {
										type: 'string',
										description:
											'Immutable. Period over which to spend the budget. Defaults to DAILY if not specified. One of UNSPECIFIED, UNKNOWN, DAILY, CUSTOM_PERIOD.',
									},
									recommendedBudgetEstimatedChangeWeeklyClicks: {
										type: 'string',
										description:
											'Output only. The estimated change in weekly clicks if the recommended budget is applied. This field is read-only. Returned as a string.',
									},
									recommendedBudgetEstimatedChangeWeeklyCostMicros: {
										type: 'string',
										description:
											'Output only. The estimated change in weekly cost in micros if the recommended budget is applied. One million is equivalent to one currency unit. This field is read-only. Returned as a string.',
									},
									recommendedBudgetEstimatedChangeWeeklyInteractions: {
										type: 'string',
										description:
											'Output only. The estimated change in weekly interactions if the recommended budget is applied. This field is read-only. Returned as a string.',
									},
									recommendedBudgetEstimatedChangeWeeklyViews: {
										type: 'string',
										description:
											'Output only. The estimated change in weekly views if the recommended budget is applied. This field is read-only. Returned as a string.',
									},
									type: {
										type: 'string',
										description:
											'Immutable. The type of the campaign budget. One of UNSPECIFIED, UNKNOWN, STANDARD, FIXED_CPA, SMART_CAMPAIGN, LOCAL_SERVICES.',
									},
									alignedBiddingStrategyId: {
										type: 'string',
										description:
											'ID of the portfolio bidding strategy that this shared campaign budget is aligned with. When a bidding strategy and a campaign budget are aligned, they are attached to the same set of campaigns. After a campaign budget is aligned with a bidding strategy, campaigns that are added to the campaign budget must also use the aligned bidding strategy. Returned as a string.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateCampaignLabels',
		label: 'Mutate campaign labels',
		description: 'Assigns labels to campaigns or removes label assignments.',
		context:
			'---\nname: mutateCampaignLabels\ndescription: Assigns labels to campaigns or removes label assignments.\n---\n\nCalls `CampaignLabelService.MutateCampaignLabels` (`POST /customers/{customerId}/campaignLabels:mutate`). A campaign\nlabel is the relationship between a campaign and a label. One request carries one or more operations; each operation\nsets exactly one of `create` or `remove`. There is no `update`: the relationship is immutable.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens.\n- `operations`: each operation object sets exactly one of `create` or `remove`.\n  - `create`: `campaign` (`customers/{customerId}/campaigns/{campaignId}`) and `label`\n    (`customers/{customerId}/labels/{labelId}`).\n  - `remove`: the resource name `customers/{customerId}/campaignLabels/{campaignId}~{labelId}`.\n- `partialFailure`: run the valid operations and report the invalid ones in `partialFailureError`.\n- `validateOnly`: validate without executing; the response has no `results`.\n\nThis call has no `responseContentType`: the result is always the resource name only.\n\n## Output\n\n`results` has one entry per operation with the `resourceName` of the relationship\n(`customers/{customerId}/campaignLabels/{campaignId}~{labelId}`). Labels are listed with a GAQL query (`SELECT label.id,\nlabel.name FROM label`) and campaign-label assignments with `SELECT campaign_label.campaign, campaign_label.label FROM\ncampaign_label` through the Google Ads Reports app\'s search or searchStream endpoint, which run on the same connection.\n\n## Example\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    { "create": { "campaign": "customers/1234567890/campaigns/111", "label": "customers/1234567890/labels/333" } },\n    { "remove": "customers/1234567890/campaignLabels/222~333" }\n  ]\n}\n```\n\n## Limitations\n\n- Labels themselves are created with `LabelService` (available through the mutateGoogleAds endpoint with a\n  `labelOperation`), not here.\n- The request runs on Google Ads API v25.\n\nSee [CampaignLabelService.MutateCampaignLabels](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignLabelService/MutateCampaignLabels?transport=rest)\nand the [CampaignLabel resource](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignLabel?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. ID of the customer whose campaign-label relationships are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				operations: {
					type: 'array',
					description:
						'Required. The list of operations to perform on campaign-label relationships. Each operation sets exactly one of `create`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.',
					items: {
						type: 'object',
						properties: {
							create: {
								type: 'object',
								description:
									'Create operation: a new campaign label without `resourceName`. Union field `operation`: set only one of `create`, `remove`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. Name of the resource. Campaign label resource names have the form: `customers/{customerId}/campaignLabels/{campaignId}~{labelId}`.',
									},
									campaign: {
										type: 'string',
										description:
											'Immutable. The campaign to which the label is attached.',
									},
									label: {
										type: 'string',
										description:
											'Immutable. The label assigned to the campaign.',
									},
								},
								required: [],
							},
							remove: {
								type: 'string',
								description:
									'Remove operation: A resource name for the campaign-label relationship being removed, in this format: `customers/{customerId}/campaignLabels/{campaignId}~{labelId}` Union field `operation`: set only one of `create`, `remove`.',
							},
						},
						required: [],
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
			},
			required: ['customerId', 'operations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						properties: {
							resourceName: {
								type: 'string',
								description: 'Returned for successful operations.',
							},
						},
						required: [],
					},
				},
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateCampaigns',
		label: 'Mutate campaigns',
		description: 'Creates, updates, or removes campaigns in a Google Ads account.',
		context:
			'---\nname: mutateCampaigns\ndescription: Creates, updates, or removes campaigns in a Google Ads account.\n---\n\nCalls `CampaignService.MutateCampaigns` (`POST /customers/{customerId}/campaigns:mutate`). One request carries one or\nmore operations; each operation sets exactly one of `create`, `update`, or `remove`.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens (`123-456-7890` becomes `1234567890`).\n- `operations`: each operation object sets exactly one of `create`, `update`, or `remove`; `updateMask` accompanies\n  `update` only.\n  - `create`: a campaign without `resourceName`. Set `name`, `advertisingChannelType`, `campaignBudget` (the resource\n    name of an existing campaign budget, `customers/{customerId}/campaignBudgets/{budgetId}`), and exactly one\n    bidding scheme (`manualCpc`, `maximizeConversions`, `targetCpa`, `targetRoas`, `targetSpend`, ... or a portfolio\n    `biddingStrategy`). Strategies whose message has no fields (`manualCpa`, `manualCpm`, `manualCpv`, `targetCpv`,\n    and `targetSpend` or `maximizeConversions` without limits) are selected by sending an empty object, for example\n    `"targetSpend": {}`; the empty object is passed through to the API as is. Set `status` to `PAUSED` to avoid\n    serving immediately. Channel-specific settings\n    (`shoppingSetting`, `dynamicSearchAdsSetting`, `appCampaignSetting`, `videoCampaignSettings`, ...) apply only to\n    the matching channel type and sub type.\n  - `update`: a campaign with its `resourceName` plus the fields to change, and `updateMask` naming those fields in\n    camelCase (for example `status,name,networkSettings.targetSearchNetwork`). Fields not listed in `updateMask` are\n    left unchanged; a field listed and left empty is cleared. Fields marked "Immutable" in their help\n    (`advertisingChannelType`, `startDateTime` after the campaign started, ...) cannot be changed. Read the current\n    values first with a GAQL query (`SELECT campaign.id, campaign.name, campaign.status, ... FROM campaign WHERE\n    campaign.id = ...`) through the Google Ads Reports app\'s search or searchStream endpoint, which run on the same\n    connection.\n  - `remove`: the resource name `customers/{customerId}/campaigns/{campaignId}`. Removal is permanent: the campaign\n    gets status `REMOVED` and cannot be re-enabled.\n- `partialFailure`: run the valid operations and report the invalid ones in `partialFailureError` instead of failing\n  the whole request.\n- `validateOnly`: validate without executing; the response has no `results`.\n- `responseContentType`: `MUTABLE_RESOURCE` returns the mutated campaign (mutable fields only) in `results[].campaign`;\n  the default `RESOURCE_NAME_ONLY` returns just `results[].resourceName`.\n\nDates use the account time zone: `startDateTime` and `endDateTime` are strings in `YYYY-MM-DD HH:MM:SS` format\n(`startDate`/`endDate` in `YYYY-MM-DD` are the legacy fields). Money amounts are in micros (1,000,000 micros = 1\nunit of the account currency) and 64-bit integers are returned as strings.\n\n## Output\n\n`results` has one entry per operation with the `resourceName` of the affected campaign (the campaign ID is the last\npath segment) and, with `MUTABLE_RESOURCE`, the `campaign` object. `partialFailureError` is present only in partial\nfailure mode. The full campaign resource, including metrics, is read with a GAQL query through the Google Ads Reports\napp\'s search or searchStream endpoint.\n\n## Example\n\nCreate a paused Search campaign on an existing budget:\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    {\n      "create": {\n        "name": "Spring sale",\n        "status": "PAUSED",\n        "advertisingChannelType": "SEARCH",\n        "campaignBudget": "customers/1234567890/campaignBudgets/111",\n        "manualCpc": { "enhancedCpcEnabled": false },\n        "networkSettings": { "targetGoogleSearch": true, "targetSearchNetwork": false },\n        "containsEuPoliticalAdvertising": "DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING"\n      }\n    }\n  ],\n  "responseContentType": "MUTABLE_RESOURCE"\n}\n```\n\nPause a campaign and rename another one in a single atomic request:\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    {\n      "update": { "resourceName": "customers/1234567890/campaigns/111", "status": "PAUSED" },\n      "updateMask": "status"\n    },\n    {\n      "update": { "resourceName": "customers/1234567890/campaigns/222", "name": "Spring sale 2026" },\n      "updateMask": "name"\n    }\n  ],\n  "responseContentType": "MUTABLE_RESOURCE"\n}\n```\n\n## Limitations\n\n- Creating a campaign requires an existing campaign budget; create it first with the mutateCampaignBudgets endpoint\n  (or use the mutateGoogleAds endpoint with a temp resource name to create both atomically).\n- A `create` must include `containsEuPoliticalAdvertising` (`CONTAINS_EU_POLITICAL_ADVERTISING` or\n  `DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING`); Google rejects the request with "The required field was not present"\n  otherwise, although the v25 reference describes the field only as a self-declaration.\n- Removed campaigns cannot be restored or updated.\n- A manager (MCC) account cannot own campaigns; `customerId` must be a client account under the connection\'s\n  `login-customer-id`.\n- The request runs on Google Ads API v25.\n\nSee [CampaignService.MutateCampaigns](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignService/MutateCampaigns?transport=rest),\n[CampaignOperation](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignOperation?transport=rest)\nand the [Campaign resource](https://developers.google.com/google-ads/api/reference/rpc/v25/Campaign?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. The ID of the customer whose campaigns are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				operations: {
					type: 'array',
					description:
						'Required. The list of operations to perform on individual campaigns. Each operation sets exactly one of `create`, `update`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.',
					items: {
						type: 'object',
						properties: {
							create: {
								type: 'object',
								description:
									'Create operation: a new campaign without `resourceName`. Union field `operation`: set only one of `create`, `update`, `remove`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customerId}/campaigns/{campaignId}`.',
									},
									name: {
										type: 'string',
										description:
											'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
									},
									status: {
										type: 'string',
										description:
											'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
										default: '',
										enum: ['', 'ENABLED', 'PAUSED', 'REMOVED'],
									},
									adServingOptimizationStatus: {
										type: 'string',
										description:
											'The ad serving optimization status of the campaign.',
										default: '',
										enum: [
											'',
											'OPTIMIZE',
											'CONVERSION_OPTIMIZE',
											'ROTATE',
											'ROTATE_INDEFINITELY',
											'UNAVAILABLE',
										],
									},
									advertisingChannelType: {
										type: 'string',
										description:
											'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
										default: '',
										enum: [
											'',
											'SEARCH',
											'DISPLAY',
											'SHOPPING',
											'HOTEL',
											'VIDEO',
											'MULTI_CHANNEL',
											'LOCAL',
											'SMART',
											'PERFORMANCE_MAX',
											'LOCAL_SERVICES',
											'TRAVEL',
											'DEMAND_GEN',
										],
									},
									advertisingChannelSubType: {
										type: 'string',
										description:
											'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
										default: '',
										enum: [
											'',
											'SEARCH_MOBILE_APP',
											'DISPLAY_MOBILE_APP',
											'SEARCH_EXPRESS',
											'DISPLAY_EXPRESS',
											'SHOPPING_SMART_ADS',
											'DISPLAY_GMAIL_AD',
											'DISPLAY_SMART_CAMPAIGN',
											'VIDEO_ACTION',
											'VIDEO_NON_SKIPPABLE',
											'APP_CAMPAIGN',
											'APP_CAMPAIGN_FOR_ENGAGEMENT',
											'LOCAL_CAMPAIGN',
											'SHOPPING_COMPARISON_LISTING_ADS',
											'SMART_CAMPAIGN',
											'VIDEO_SEQUENCE',
											'APP_CAMPAIGN_FOR_PRE_REGISTRATION',
											'VIDEO_REACH_TARGET_FREQUENCY',
											'TRAVEL_ACTIVITIES',
											'YOUTUBE_AUDIO',
										],
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									localServicesCampaignSettings: {
										type: 'object',
										description:
											'The Local Services Campaign related settings.',
										properties: {
											categoryBids: {
												type: 'array',
												description:
													'Categorical level bids associated with MANUAL_CPA bidding strategy.',
												items: {
													type: 'object',
													properties: {
														categoryId: {
															type: 'string',
															description:
																'Category for which the bid will be associated with. For example, xcat:serviceAreaBusinessPlumber.',
														},
														manualCpaBidMicros: {
															type: 'number',
															description:
																"Manual CPA bid for the category. Bid must be greater than the reserve price associated for that category. Value is in micros and in the advertiser's currency.",
														},
														targetCpaBidMicros: {
															type: 'number',
															description:
																"Target CPA bid for the category. Value is in micros and in the advertiser's currency.",
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									travelCampaignSettings: {
										type: 'object',
										description: 'Settings for Travel campaign.',
										properties: {
											travelAccountId: {
												type: 'number',
												description:
													'Immutable. The Travel account ID associated with the Travel campaign.',
											},
										},
										required: [],
									},
									demandGenCampaignSettings: {
										type: 'object',
										description: 'Settings for Demand Gen campaign.',
										properties: {
											upgradedTargeting: {
												type: 'boolean',
												description:
													'Immutable. Specifies whether this campaign uses upgraded targeting options. When this field is set to `true`, you can use location and language targeting at the ad group level as opposed to the standard campaign-level targeting. This field defaults to `true`, and can only be set when creating a campaign.',
											},
										},
										required: [],
									},
									videoCampaignSettings: {
										type: 'object',
										description: 'Settings for Video campaign.',
										properties: {
											videoAdSequence: {
												type: 'object',
												description:
													'Container for video ads sequencing definition.',
												properties: {
													steps: {
														type: 'array',
														description:
															'The list of sequence steps and data associated with them.',
														items: {
															type: 'object',
															properties: {
																videoAdSequenceStepId: {
																	type: 'number',
																	description:
																		'The ID of this sequence step.',
																},
																assetId: {
																	type: 'number',
																	description:
																		'The ID of the Asset for this step. The asset must be type YOUTUBE_VIDEO.',
																},
																adGroupType: {
																	type: 'string',
																	description:
																		'The ad group type for this step (denoting the video format).',
																	default: '',
																	enum: [
																		'',
																		'SEARCH_STANDARD',
																		'DISPLAY_STANDARD',
																		'SHOPPING_PRODUCT_ADS',
																		'HOTEL_ADS',
																		'SHOPPING_SMART_ADS',
																		'VIDEO_BUMPER',
																		'VIDEO_TRUE_VIEW_IN_STREAM',
																		'VIDEO_TRUE_VIEW_IN_DISPLAY',
																		'VIDEO_NON_SKIPPABLE_IN_STREAM',
																		'SEARCH_DYNAMIC_ADS',
																		'SHOPPING_COMPARISON_LISTING_ADS',
																		'PROMOTED_HOTEL_ADS',
																		'VIDEO_RESPONSIVE',
																		'VIDEO_EFFICIENT_REACH',
																		'SMART_CAMPAIGN_ADS',
																		'TRAVEL_ADS',
																		'YOUTUBE_AUDIO',
																	],
																},
																previousStepId: {
																	type: 'number',
																	description:
																		'The ID of the previous step. This field is required for all steps except the first one. It must point to a step that appears in the step definition list before this step.',
																},
																previousStepInteractionType: {
																	type: 'string',
																	description:
																		"Type of interaction *on the previous step* required in order for the user to advance to this step. As with the previous step ID, it's required for every step except for the first one.",
																	default: '',
																	enum: [
																		'',
																		'PAID_VIEW',
																		'SKIP',
																		'IMPRESSION',
																		'ENGAGED_IMPRESSION',
																	],
																},
															},
															required: [],
														},
													},
													minimumDuration: {
														type: 'string',
														description:
															'Users are eligible to repeat sequence after this period. Defaults to WEEK if not specified.',
														default: '',
														enum: ['', 'WEEK', 'MONTH'],
													},
												},
												required: [],
											},
											reservationAdCategorySelfDisclosure: {
												type: 'object',
												description:
													'Ad category self-disclosure for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.',
												properties: {
													gambling: {
														type: 'boolean',
														description:
															'The campaign is expected to contain gambling-related ads.',
													},
													alcohol: {
														type: 'boolean',
														description:
															'The campaign is expected to contain alcohol-related ads.',
													},
													politics: {
														type: 'boolean',
														description:
															'The campaign is expected to contain politics-related ads.',
													},
												},
												required: [],
											},
											videoAdInventoryControl: {
												type: 'object',
												description:
													'Inventory control for video responsive ads in reach campaigns. Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.',
												properties: {
													allowInStream: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for in-stream video ads.',
													},
													allowInFeed: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for in-feed video ads.',
													},
													allowShorts: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used as shorts format.',
													},
													allowNonSkippableInStream: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for non-skippable in-stream ads. This is only available for campaigns that allow mixing of non-skippable with other formats (Video reach campaign with Target Frequency bidding strategy goal).',
													},
												},
												required: [],
											},
											videoAdFormatControl: {
												type: 'object',
												description:
													'Format-restricting control enabling usage of video responsive ads in format defined Video campaigns (for example, non-skippable). Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.',
												properties: {
													formatRestriction: {
														type: 'string',
														description:
															'All contained responsive ads are expected to respect this restriction.',
														default: '',
														enum: ['', 'NON_SKIPPABLE_IN_STREAM'],
													},
													nonSkippableInStreamRestrictions: {
														type: 'object',
														description:
															'Restrictions for non-skippable format.',
														properties: {
															minDuration: {
																type: 'string',
																description:
																	'The minimum allowed duration for non-skippable ads.',
																default: '',
																enum: [
																	'',
																	'MIN_DURATION_FIVE_SECONDS',
																	'MIN_DURATION_SEVEN_SECONDS',
																	'MIN_DURATION_SIXTEEN_SECONDS',
																	'MIN_DURATION_THIRTY_ONE_SECONDS',
																],
															},
															maxDuration: {
																type: 'string',
																description:
																	'The maximum allowed duration for non-skippable ads.',
																default: '',
																enum: [
																	'',
																	'MAX_DURATION_FIFTEEN_SECONDS',
																	'MAX_DURATION_THIRTY_SECONDS',
																	'MAX_DURATION_SIXTY_SECONDS',
																],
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
									pmaxCampaignSettings: {
										type: 'object',
										description: 'Settings for Performance Max campaign.',
										properties: {
											brandTargetingOverrides: {
												type: 'object',
												description:
													'Overrides of brand targeting for various ad types.',
												properties: {
													ignoreExclusionsForShoppingAds: {
														type: 'boolean',
														description:
															'If true, brand exclusions are ignored for Shopping ads.',
													},
												},
												required: [],
											},
											localServicesPmaxCampaignSettings: {
												type: 'object',
												description:
													'The Local Services Campaign related settings. Only updates are available for existing Local Services Pmax campaigns.',
												properties: {
													navigationalQueryLeadsEnabled: {
														type: 'boolean',
														description:
															'Whether to use navigational query filter.',
													},
													foundingYear: {
														type: 'number',
														description:
															'Founding year of the business.',
													},
													countryCode: {
														type: 'string',
														description:
															'Immutable. Country code of the Local Services Ad. Set once during Ad Creation and used to determine verification requirements and validate location criterion selection; upper-case, two-letter codes as defined by ISO-3166.',
													},
													phoneNumbers: {
														type: 'array',
														description:
															'List of phone numbers associated with the provider.',
														items: {
															type: 'object',
															properties: {
																phoneNumber: {
																	type: 'string',
																	description:
																		'The phone number.',
																},
																countryCode: {
																	type: 'string',
																	description:
																		'Upper-case, two-letter codes as defined by ISO-3166.',
																},
																phoneNumberType: {
																	type: 'string',
																	description:
																		'The type of the phone number.',
																	default: '',
																	enum: [
																		'',
																		'DESTINATION_PHONE_NUMBER_FOR_ADS',
																		'DESTINATION_PHONE_NUMBER_FOR_SMS_ONLY',
																		'DESTINATION_PHONE_NUMBER_FOR_WHATSAPP_ONLY',
																	],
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
									realTimeBiddingSetting: {
										type: 'object',
										description:
											'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
										properties: {
											optIn: {
												type: 'boolean',
												description:
													'Whether the campaign is opted in to real-time bidding.',
											},
										},
										required: [],
									},
									networkSettings: {
										type: 'object',
										description: 'The network settings for the campaign.',
										properties: {
											targetGoogleSearch: {
												type: 'boolean',
												description:
													'Whether ads will be served with google.com search results.',
											},
											targetSearchNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on sites in the Google Search Partners Network (requires `targetGoogleSearch` to also be `true`).',
											},
											targetContentNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
											},
											targetPartnerSearchNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on the partner network. This is available only to some select partner accounts. Unless you have been instructed to use this field, it likely does not apply to your account. This does not control whether ads will be served on Google Search Partners Network; use `targetSearchNetwork` for that instead.',
											},
											targetYoutube: {
												type: 'boolean',
												description:
													'Whether ads will be served on YouTube.',
											},
											targetGoogleTvNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on the Google TV network.',
											},
										},
										required: [],
									},
									hotelSetting: {
										type: 'object',
										description: 'The hotel setting for the campaign.',
										properties: {
											hotelCenterId: {
												type: 'number',
												description: 'The linked Hotel Center account.',
											},
											disableHotelSetting: {
												type: 'boolean',
												description:
													'Disable the optional hotel setting. This field is currently supported only for Demand Gen campaigns.',
											},
										},
										required: [],
									},
									dynamicSearchAdsSetting: {
										type: 'object',
										description:
											'The setting for controlling Dynamic Search Ads (DSA).',
										properties: {
											domainName: {
												type: 'string',
												description:
													'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
											},
											languageCode: {
												type: 'string',
												description:
													'Required. The language code specifying the language of the domain, for example, "en".',
											},
											useSuppliedUrlsOnly: {
												type: 'boolean',
												description:
													'Whether the campaign uses advertiser supplied URLs exclusively.',
											},
										},
										required: [],
									},
									shoppingSetting: {
										type: 'object',
										description:
											'The setting for controlling Shopping campaigns.',
										properties: {
											merchantId: {
												type: 'number',
												description:
													'ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
											},
											feedLabel: {
												type: 'string',
												description:
													'Feed label of products to include in the campaign. Valid feed labels may contain a maximum of 20 characters including uppercase letters, numbers, hyphens, and underscores. If you previously used the deprecated `salesCountry` in the two-letter country code (`XX`) format, the `feedLabel` field should be used instead. For more information see the [feed label](https://support.google.com/merchants/answer/12453549) support article.',
											},
											campaignPriority: {
												type: 'number',
												description:
													'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive.',
											},
											enableLocal: {
												type: 'boolean',
												description: 'Whether to include local products.',
											},
											useVehicleInventory: {
												type: 'boolean',
												description:
													'Immutable. Whether to target Vehicle Listing inventory. This field is no longer supported. Use Performance Max or Shopping campaigns with `listingType` to target Vehicle Listing inventory.',
											},
											advertisingPartnerIds: {
												type: 'array',
												description:
													'The list of Google Ads accounts IDs of advertising partners cooperating within the campaign. This feature is currently available only for accounts having an advertising partner link. Once set, the field is immutable. This feature is currently supported only for Performance Max, Shopping, Search and Demand Gen campaign types.',
												items: {
													type: 'number',
													description: 'A single advertising partner id.',
												},
											},
											disableProductFeed: {
												type: 'boolean',
												description:
													'Disable the optional product feed. This field is currently supported only for Demand Gen campaigns. See https://support.google.com/google-ads/answer/13721750 to learn more about this feature.',
											},
											ignoreBrandExclusionInShoppingAds: {
												type: 'boolean',
												description:
													'If true, brand exclusions are ignored for Shopping ads. Only supported for Shopping campaigns.',
											},
										},
										required: [],
									},
									targetingSetting: {
										type: 'object',
										description: 'Setting for targeting related features.',
										properties: {
											targetRestrictions: {
												type: 'array',
												description:
													'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
												items: {
													type: 'object',
													properties: {
														targetingDimension: {
															type: 'string',
															description:
																'The targeting dimension that these settings apply to.',
															default: '',
															enum: [
																'',
																'KEYWORD',
																'AUDIENCE',
																'TOPIC',
																'GENDER',
																'AGE_RANGE',
																'PLACEMENT',
																'PARENTAL_STATUS',
																'INCOME_RANGE',
															],
														},
														bidOnly: {
															type: 'boolean',
															description:
																'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
														},
													},
													required: [],
												},
											},
											targetRestrictionOperations: {
												type: 'array',
												description:
													'The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.',
												items: {
													type: 'object',
													properties: {
														operator: {
															type: 'string',
															description:
																'Type of list operation to perform.',
															default: '',
															enum: ['', 'ADD', 'REMOVE'],
														},
														value: {
															type: 'object',
															description:
																'The target restriction being added to or removed from the list.',
															properties: {
																targetingDimension: {
																	type: 'string',
																	description:
																		'The targeting dimension that these settings apply to.',
																	default: '',
																	enum: [
																		'',
																		'KEYWORD',
																		'AUDIENCE',
																		'TOPIC',
																		'GENDER',
																		'AGE_RANGE',
																		'PLACEMENT',
																		'PARENTAL_STATUS',
																		'INCOME_RANGE',
																	],
																},
																bidOnly: {
																	type: 'boolean',
																	description:
																		'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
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
									audienceSetting: {
										type: 'object',
										description:
											'Immutable. Setting for audience related features.',
										properties: {
											useAudienceGrouped: {
												type: 'boolean',
												description:
													'Immutable. If true, this campaign uses an Audience resource for audience targeting. If false, this campaign may use audience segment criteria instead.',
											},
										},
										required: [],
									},
									geoTargetTypeSetting: {
										type: 'object',
										description: 'The setting for ads geotargeting.',
										properties: {
											positiveGeoTargetType: {
												type: 'string',
												description:
													'The setting used for positive geotargeting in this particular campaign.',
												default: '',
												enum: [
													'',
													'PRESENCE_OR_INTEREST',
													'SEARCH_INTEREST',
													'PRESENCE',
												],
											},
											negativeGeoTargetType: {
												type: 'string',
												description:
													'The setting used for negative geotargeting in this particular campaign.',
												default: '',
												enum: ['', 'PRESENCE_OR_INTEREST', 'PRESENCE'],
											},
										},
										required: [],
									},
									localCampaignSetting: {
										type: 'object',
										description: 'The setting for local campaign.',
										properties: {
											locationSourceType: {
												type: 'string',
												description:
													'The location source type for this local campaign.',
												default: '',
												enum: ['', 'GOOGLE_MY_BUSINESS', 'AFFILIATE'],
											},
										},
										required: [],
									},
									appCampaignSetting: {
										type: 'object',
										description: 'The setting related to App Campaign.',
										properties: {
											biddingStrategyGoalType: {
												type: 'string',
												description:
													'Represents the goal which the bidding strategy of this app campaign should optimize towards.',
												default: '',
												enum: [
													'',
													'OPTIMIZE_INSTALLS_TARGET_INSTALL_COST',
													'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_INSTALL_COST',
													'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_CONVERSION_COST',
													'OPTIMIZE_RETURN_ON_ADVERTISING_SPEND',
													'OPTIMIZE_PRE_REGISTRATION_CONVERSION_VOLUME',
													'OPTIMIZE_INSTALLS_WITHOUT_TARGET_INSTALL_COST',
													'OPTIMIZE_IN_APP_CONVERSIONS_WITHOUT_TARGET_CPA',
													'OPTIMIZE_TOTAL_VALUE_WITHOUT_TARGET_ROAS',
												],
											},
											appId: {
												type: 'string',
												description:
													'Immutable. A string that uniquely identifies a mobile application.',
											},
											appStore: {
												type: 'string',
												description:
													'Immutable. The application store that distributes this specific app.',
												default: '',
												enum: ['', 'APPLE_APP_STORE', 'GOOGLE_APP_STORE'],
											},
										},
										required: [],
									},
									campaignBudget: {
										type: 'string',
										description:
											'The resource name of the campaign budget of the campaign.',
									},
									campaignGroup: {
										type: 'string',
										description:
											'The resource name of the campaign group that this campaign belongs to.',
									},
									startDateTime: {
										type: 'string',
										description:
											'The date and time when campaign started in serving. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 00:00:00 for daily granularity, time granularity is only supported for some campaign types.',
									},
									endDateTime: {
										type: 'string',
										description:
											'The last day and time of the campaign in serving customer\'s timezone in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 23:59:59 for daily granularity, time granularity is only supported for some campaign types. On create, defaults to running indefinitely. To set an existing campaign to run indefinitely, clear this field.',
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'Suffix used to append query parameters to landing pages that are served with parallel tracking. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									frequencyCaps: {
										type: 'array',
										description:
											"A list that limits how often each user will see this campaign's ads.",
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'object',
													description:
														'The key of a particular frequency cap. There can be no more than one frequency cap with the same key.',
													properties: {
														level: {
															type: 'string',
															description:
																'The level on which the cap is to be applied (for example, ad group ad, ad group). The cap is applied to all the entities of this level.',
															default: '',
															enum: [
																'',
																'AD_GROUP_AD',
																'AD_GROUP',
																'CAMPAIGN',
															],
														},
														eventType: {
															type: 'string',
															description:
																'The type of event that the cap applies to (for example, impression).',
															default: '',
															enum: ['', 'IMPRESSION', 'VIDEO_VIEW'],
														},
														timeUnit: {
															type: 'string',
															description:
																'Unit of time the cap is defined at (for example, day, week).',
															default: '',
															enum: ['', 'DAY', 'WEEK', 'MONTH'],
														},
														timeLength: {
															type: 'number',
															description:
																'Number of time units the cap lasts.',
														},
													},
													required: [],
												},
												cap: {
													type: 'number',
													description:
														'Maximum number of events allowed during the time range by this cap.',
												},
											},
											required: [],
										},
									},
									vanityPharma: {
										type: 'object',
										description:
											'Describes how unbranded pharma ads will be displayed.',
										properties: {
											vanityPharmaDisplayUrlMode: {
												type: 'string',
												description:
													'The display mode for vanity pharma URLs.',
												default: '',
												enum: [
													'',
													'MANUFACTURER_WEBSITE_URL',
													'WEBSITE_DESCRIPTION',
												],
											},
											vanityPharmaText: {
												type: 'string',
												description:
													'The text that will be displayed in display URL of the text ad when website description is the selected display mode for vanity pharma URLs.',
												default: '',
												enum: [
													'',
													'PRESCRIPTION_TREATMENT_WEBSITE_EN',
													'PRESCRIPTION_TREATMENT_WEBSITE_ES',
													'PRESCRIPTION_DEVICE_WEBSITE_EN',
													'PRESCRIPTION_DEVICE_WEBSITE_ES',
													'MEDICAL_DEVICE_WEBSITE_EN',
													'MEDICAL_DEVICE_WEBSITE_ES',
													'PREVENTATIVE_TREATMENT_WEBSITE_EN',
													'PREVENTATIVE_TREATMENT_WEBSITE_ES',
													'PRESCRIPTION_CONTRACEPTION_WEBSITE_EN',
													'PRESCRIPTION_CONTRACEPTION_WEBSITE_ES',
													'PRESCRIPTION_VACCINE_WEBSITE_EN',
													'PRESCRIPTION_VACCINE_WEBSITE_ES',
												],
											},
										},
										required: [],
									},
									selectiveOptimization: {
										type: 'object',
										description:
											'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards. This feature only applies to app campaigns that use MULTI_CHANNEL as AdvertisingChannelType and APP_CAMPAIGN or APP_CAMPAIGN_FOR_ENGAGEMENT as AdvertisingChannelSubType.',
										properties: {
											conversionActions: {
												type: 'array',
												description:
													'The selected set of resource names for conversion actions for optimizing this campaign.',
												items: {
													type: 'string',
													description: 'A single conversion action.',
												},
											},
										},
										required: [],
									},
									optimizationGoalSetting: {
										type: 'object',
										description:
											'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
										properties: {
											optimizationGoalTypes: {
												type: 'string',
												description: 'The list of optimization goal types.',
												default: '',
												enum: [
													'',
													'CALL_CLICKS',
													'DRIVING_DIRECTIONS',
													'APP_PRE_REGISTRATION',
												],
											},
										},
										required: [],
									},
									paymentMode: {
										type: 'string',
										description: 'Payment mode for the campaign.',
										default: '',
										enum: [
											'',
											'CLICKS',
											'CONVERSION_VALUE',
											'CONVERSIONS',
											'GUEST_STAY',
										],
									},
									excludedParentAssetFieldTypes: {
										type: 'string',
										description:
											'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
										default: '',
										enum: [
											'',
											'HEADLINE',
											'DESCRIPTION',
											'MANDATORY_AD_TEXT',
											'MARKETING_IMAGE',
											'MEDIA_BUNDLE',
											'YOUTUBE_VIDEO',
											'BOOK_ON_GOOGLE',
											'LEAD_FORM',
											'PROMOTION',
											'CALLOUT',
											'STRUCTURED_SNIPPET',
											'SITELINK',
											'MOBILE_APP',
											'HOTEL_CALLOUT',
											'CALL',
											'PRICE',
											'LONG_HEADLINE',
											'BUSINESS_NAME',
											'SQUARE_MARKETING_IMAGE',
											'PORTRAIT_MARKETING_IMAGE',
											'LOGO',
											'LANDSCAPE_LOGO',
											'VIDEO',
											'CALL_TO_ACTION_SELECTION',
											'AD_IMAGE',
											'BUSINESS_LOGO',
											'HOTEL_PROPERTY',
											'DEMAND_GEN_CAROUSEL_CARD',
											'BUSINESS_MESSAGE',
											'TALL_PORTRAIT_MARKETING_IMAGE',
											'RELATED_YOUTUBE_VIDEOS',
											'LANDING_PAGE_PREVIEW',
											'LONG_DESCRIPTION',
											'CALL_TO_ACTION',
											'CLASSIC_DISPLAY_IMAGE',
											'TEXT_DISCLAIMER',
										],
									},
									excludedParentAssetSetTypes: {
										type: 'string',
										description:
											'The asset set types that should be excluded from this campaign. Asset set links with these types will not be inherited by this campaign from the upper level. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this campaign, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this campaign. Only LOCATION_SYNC is currently supported.',
										default: '',
										enum: [
											'',
											'PAGE_FEED',
											'DYNAMIC_EDUCATION',
											'MERCHANT_CENTER_FEED',
											'DYNAMIC_REAL_ESTATE',
											'DYNAMIC_CUSTOM',
											'DYNAMIC_HOTELS_AND_RENTALS',
											'DYNAMIC_FLIGHTS',
											'DYNAMIC_TRAVEL',
											'DYNAMIC_LOCAL',
											'DYNAMIC_JOBS',
											'LOCATION_SYNC',
											'BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP',
											'CHAIN_DYNAMIC_LOCATION_GROUP',
											'STATIC_LOCATION_GROUP',
											'HOTEL_PROPERTY',
											'TRAVEL_FEED',
										],
									},
									hotelPropertyAssetSet: {
										type: 'string',
										description:
											'Immutable. The resource name for a set of hotel properties for Performance Max for travel goals campaigns.',
									},
									listingType: {
										type: 'string',
										description:
											'Immutable. Listing type of ads served for this campaign. Field is restricted for usage with Performance Max and Shopping campaigns.',
										default: '',
										enum: ['', 'VEHICLES'],
									},
									assetAutomationSettings: {
										type: 'array',
										description:
											'Contains the opt-in/out status of each AssetAutomationType. See documentation of each asset automation type enum for default opt in/out behavior.',
										items: {
											type: 'object',
											properties: {
												assetAutomationType: {
													type: 'string',
													description:
														'The asset automation type advertiser would like to opt-in/out.',
													default: '',
													enum: [
														'',
														'TEXT_ASSET_AUTOMATION',
														'GENERATE_VERTICAL_YOUTUBE_VIDEOS',
														'GENERATE_SHORTER_YOUTUBE_VIDEOS',
														'GENERATE_LANDING_PAGE_PREVIEW',
														'GENERATE_LANDING_PAGE_TEXT',
														'GENERATE_ENHANCED_YOUTUBE_VIDEOS',
														'GENERATE_IMAGE_ENHANCEMENT',
														'GENERATE_IMAGE_EXTRACTION',
														'GENERATE_DESIGN_VERSIONS_FOR_IMAGES',
														'FINAL_URL_EXPANSION_TEXT_ASSET_AUTOMATION',
														'GENERATE_VIDEOS_FROM_OTHER_ASSETS',
														'GENERATE_ANIMATED_IMAGES_FROM_OTHER_ASSETS',
														'AUTOMATED_VIDEO_CRAWL',
													],
												},
												assetAutomationStatus: {
													type: 'string',
													description:
														'The opt-in/out status of asset automation type.',
													default: '',
													enum: ['', 'OPTED_IN', 'OPTED_OUT'],
												},
												automatedVideoCrawlSetting: {
													type: 'object',
													description:
														'Settings for automated video crawling.',
													properties: {
														automatedVideoCrawlInfos: {
															type: 'array',
															description:
																'The list of info to be included for crawling.',
															items: {
																type: 'object',
																properties: {
																	url: {
																		type: 'string',
																		description:
																			'The URL to be included for crawling.',
																	},
																	sourcePlatform: {
																		type: 'string',
																		description:
																			'The type of source this info block represents.',
																		default: '',
																		enum: [
																			'',
																			'LANDING_PAGE',
																			'SOCIAL',
																			'YOUTUBE',
																		],
																	},
																	enabled: {
																		type: 'boolean',
																		description:
																			'Whether the user has checked this source and opted in for automated video crawling.',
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
									keywordMatchType: {
										type: 'string',
										description:
											'Keyword match type of Campaign. Set to BROAD to set broad matching for all keywords in a campaign.',
										default: '',
										enum: ['', 'BROAD'],
									},
									brandGuidelinesEnabled: {
										type: 'boolean',
										description:
											'Immutable. Whether Brand Guidelines are enabled for this Campaign. Only applicable to Performance Max campaigns. If enabled, business name and logo assets must be linked as CampaignAssets instead of AssetGroupAssets. Writable only at campaign creation. Set to true to enable Brand Guidelines when creating a new Performance Max campaign. Immutable after creation. This field cannot be modified using standard update operations after the campaign has been created. For existing campaigns: To enable Brand Guidelines on a campaign after it has been created, use the CampaignService.EnablePMaxBrandGuidelines method, which is a separate operation. It is not possible to disable Brand Guidelines for an existing campaign. Incompatible with Travel Goals: This feature is not supported for Performance Max campaigns with Travel Goals. Attempting to set this field to true for a Travel Goals campaign will result in an error.',
									},
									brandGuidelines: {
										type: 'object',
										description:
											'These settings control how your brand appears in automatically generated assets and formats within this campaign. Note: These settings can only be used for Performance Max campaigns that have Brand Guidelines enabled.',
										properties: {
											mainColor: {
												type: 'string',
												description:
													'The main brand color, entered as a hex code (e.g., #00ff00). You must provide the mainColor if you provide an accentColor.',
											},
											accentColor: {
												type: 'string',
												description:
													'The accent brand color, entered as a hex code (e.g., #00ff00). You must provide the accentColor if you provide a mainColor.',
											},
											predefinedFontFamily: {
												type: 'string',
												description:
													"The brand's font family, one of the supported Google Fonts. The value is case sensitive.",
												default: '',
												enum: [
													'',
													'Open Sans',
													'Roboto',
													'Montserrat',
													'Poppins',
													'Lato',
													'Oswald',
													'Playfair Display',
													'Roboto Slab',
												],
											},
										},
										required: [],
									},
									textGuidelines: {
										type: 'object',
										description:
											'Settings to control automatically generated text assets. Only available in Performance Max and Search campaigns (Brand Guidelines does not need to be enabled).',
										properties: {
											termExclusions: {
												type: 'array',
												description:
													'Exact words or phrases that will be excluded from generated text assets. At most 25 exclusions may be provided. Valid exclusions may contain a maximum of 30 characters.',
												items: {
													type: 'string',
													description: 'A single term exclusion.',
												},
											},
											messagingRestrictions: {
												type: 'array',
												description:
													'Freeform instructions that will be used to guide text asset generation using LLM inference. At most 40 restrictions may be provided.',
												items: {
													type: 'object',
													properties: {
														restrictionText: {
															type: 'string',
															description:
																'Freeform instructions to guide text asset generation using LLM inference. Valid instructions may contain a maximum of 300 characters.',
														},
														restrictionType: {
															type: 'string',
															description:
																'Determines how the guideline is applied. Only `RESTRICTION_BASED_EXCLUSION` is currently supported.',
															default: '',
															enum: [
																'',
																'RESTRICTION_BASED_EXCLUSION',
															],
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									thirdPartyIntegrationPartners: {
										type: 'object',
										description: 'Third-Party integration partners.',
										properties: {
											viewabilityIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for YouTube viewability verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														viewabilityIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for YouTube viewability verification.',
															default: '',
															enum: [
																'',
																'DOUBLE_VERIFY',
																'INTEGRAL_AD_SCIENCE',
																'ZEFR',
															],
														},
														viewabilityIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube viewability verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											brandLiftIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for Brand Lift verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														brandLiftIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for Brand Lift verification.',
															default: '',
															enum: [
																'',
																'KANTAR_MILLWARD_BROWN',
																'DYNATA',
																'INTAGE',
																'MACROMILL',
															],
														},
														brandLiftIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube Brand Lift verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											brandSafetyIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for brand safety verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														brandSafetyIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for brand safety verification.',
															default: '',
															enum: [
																'',
																'DOUBLE_VERIFY',
																'INTEGRAL_AD_SCIENCE',
																'ZEFR',
															],
														},
														brandSafetyIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube brand safety verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											reachIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for reach verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														reachIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for reach verification.',
															default: '',
															enum: [
																'',
																'NIELSEN',
																'COMSCORE',
																'KANTAR_MILLWARD_BROWN',
																'VIDEO_RESEARCH',
																'GEMIUS',
																'MEDIA_SCOPE',
																'AUDIENCE_PROJECT',
																'VIDEO_AMP',
																'ISPOT_TV',
															],
														},
														reachIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube Reach verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											conversionAttributionIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for YouTube conversion attribution verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														conversionAttributionIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for YouTube conversion attribution verification.',
															default: '',
															enum: ['', 'TRANSUNION'],
														},
														conversionAttributionIntegrationPartnerData:
															{
																type: 'object',
																description:
																	'Third party partner data for YouTube conversion attribution verification.',
																properties: {
																	clientId: {
																		type: 'string',
																		description:
																			'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																	},
																	thirdPartyPlacementId: {
																		type: 'string',
																		description:
																			'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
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
									aiMaxSetting: {
										type: 'object',
										description:
											'Settings for AI Max in Search and Shopping campaigns.',
										properties: {
											enableAiMax: {
												type: 'boolean',
												description:
													'Controls whether or not AI Max features are served for this campaign. Individual AI Max features are enabled or disabled by their respective settings. But if enableAiMax is set to false or cleared, then no AI Max features will serve for this campaign, regardless of the other settings. Supported in Search and Shopping campaigns. For Search campaigns, Search Term Matching is enabled by default when AI Max is enabled, and can be disabled at the ad group level. For Shopping campaigns, Text customization is always enabled when AI Max is enabled.',
											},
										},
										required: [],
									},
									containsEuPoliticalAdvertising: {
										type: 'string',
										description:
											'The advertiser should self-declare whether this campaign contains political advertising content targeted towards the European Union. Required when creating a campaign: Google rejects a create without it ("The required field was not present").',
										default: '',
										enum: [
											'',
											'CONTAINS_EU_POLITICAL_ADVERTISING',
											'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
										],
									},
									viewThroughConversionOptimizationEnabled: {
										type: 'boolean',
										description:
											'Whether VTC (View-through Conversion) optimization is enabled for this campaign. Only allowed for certain Demand Gen and App Campaigns.',
									},
									biddingStrategy: {
										type: 'string',
										description:
											'The resource name of the portfolio bidding strategy used by the campaign. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
									},
									commission: {
										type: 'object',
										description:
											'Commission is an automatic bidding strategy in which the advertiser pays a certain portion of the conversion value. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											commissionRateMicros: {
												type: 'number',
												description:
													'Commission rate defines the portion of the conversion value that the advertiser will be billed. A commission rate of x should be passed into this field as (x * 1,000,000). For example, 106,000 represents a commission rate of 0.106 (10.6%).',
											},
										},
										required: [],
									},
									manualCpa: {
										type: 'object',
										description:
											'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									manualCpc: {
										type: 'object',
										description:
											'Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											enhancedCpcEnabled: {
												type: 'boolean',
												description:
													'Whether bids are to be enhanced based on conversion optimizer data.',
											},
										},
										required: [],
									},
									manualCpm: {
										type: 'object',
										description:
											'Manual impression-based bidding where user pays per thousand impressions. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									manualCpv: {
										type: 'object',
										description:
											'View based bidding where user pays per video view. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									maximizeConversions: {
										type: 'object',
										description:
											'The maximize conversions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											targetCpaMicros: {
												type: 'number',
												description:
													"The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
											},
										},
										required: [],
									},
									maximizeConversionValue: {
										type: 'object',
										description:
											'Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetRoas: {
												type: 'number',
												description:
													'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											targetRoasTolerancePercentMillis: {
												type: 'number',
												description:
													'The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS.',
											},
										},
										required: [],
									},
									targetCpa: {
										type: 'object',
										description:
											'Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetCpaMicros: {
												type: 'number',
												description:
													'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
										},
										required: [],
									},
									targetImpressionShare: {
										type: 'object',
										description:
											'Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											location: {
												type: 'string',
												description:
													'The targeted location on the search results page.',
												default: '',
												enum: [
													'',
													'ANYWHERE_ON_PAGE',
													'TOP_OF_PAGE',
													'ABSOLUTE_TOP_OF_PAGE',
												],
											},
											locationFractionMicros: {
												type: 'number',
												description:
													'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
											},
										},
										required: [],
									},
									targetRoas: {
										type: 'object',
										description:
											'Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS). Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetRoas: {
												type: 'number',
												description:
													'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
											targetRoasTolerancePercentMillis: {
												type: 'number',
												description:
													'The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. This field is only mutable for portfolio bidding strategies.',
											},
										},
										required: [],
									},
									targetSpend: {
										type: 'object',
										description:
											'Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
											},
										},
										required: [],
									},
									percentCpc: {
										type: 'object',
										description:
											'Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bidCeiling undefined.',
											},
											enhancedCpcEnabled: {
												type: 'boolean',
												description:
													'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpcBidCeilingMicros, but the average bid amount for a campaign should not.',
											},
										},
										required: [],
									},
									targetCpm: {
										type: 'object',
										description:
											'A bidding strategy that automatically optimizes cost per thousand impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetFrequencyGoal: {
												type: 'object',
												description:
													'Target Frequency bidding goal details.',
												properties: {
													targetCount: {
														type: 'number',
														description:
															'Target Frequency count representing how many times you want to reach a single user.',
													},
													timeUnit: {
														type: 'string',
														description:
															'Time window expressing the period over which you want to reach the specified target_count.',
														default: '',
														enum: ['', 'WEEKLY', 'MONTHLY'],
													},
												},
												required: [],
											},
										},
										required: [],
									},
									fixedCpm: {
										type: 'object',
										description:
											'A manual bidding strategy with a fixed CPM. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											goal: {
												type: 'string',
												description:
													'Fixed CPM bidding goal. Determines the exact bidding optimization parameters.',
												default: '',
												enum: ['', 'REACH', 'TARGET_FREQUENCY'],
											},
											targetFrequencyInfo: {
												type: 'object',
												description:
													'Target frequency bidding goal details.',
												properties: {
													targetCount: {
														type: 'number',
														description:
															'Target frequency count represents the number of times an advertiser wants to show the ad to target a single user.',
													},
													timeUnit: {
														type: 'string',
														description:
															'Time window expressing the period over which you want to reach the specified target_count.',
														default: '',
														enum: ['', 'MONTHLY'],
													},
												},
												required: [],
											},
										},
										required: [],
									},
									targetCpv: {
										type: 'object',
										description:
											'Target CPV (cost per view) bidding strategy. An automated bidding strategy that sets bids to optimize performance given the target CPV you set. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									targetCpc: {
										type: 'object',
										description:
											'An automated bidding strategy that sets bids to help get as many clicks as possible at the target cost-per-click (CPC) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetCpcMicros: {
												type: 'number',
												description:
													'Average CPC target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							update: {
								type: 'object',
								description:
									'Update operation: The campaign is expected to have a valid resource name. Union field `operation`: set only one of `create`, `update`, `remove`. Set `resourceName` and only the fields to change, and list those fields in `updateMask`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customerId}/campaigns/{campaignId}`.',
									},
									name: {
										type: 'string',
										description:
											'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
									},
									status: {
										type: 'string',
										description:
											'The status of the campaign. When a new campaign is added, the status defaults to ENABLED.',
										default: '',
										enum: ['', 'ENABLED', 'PAUSED', 'REMOVED'],
									},
									adServingOptimizationStatus: {
										type: 'string',
										description:
											'The ad serving optimization status of the campaign.',
										default: '',
										enum: [
											'',
											'OPTIMIZE',
											'CONVERSION_OPTIMIZE',
											'ROTATE',
											'ROTATE_INDEFINITELY',
											'UNAVAILABLE',
										],
									},
									advertisingChannelType: {
										type: 'string',
										description:
											'Immutable. The primary serving target for ads within the campaign. The targeting options can be refined in `network_settings`. This field is required and should not be empty when creating new campaigns. Can be set only when creating campaigns. After the campaign is created, the field can not be changed.',
										default: '',
										enum: [
											'',
											'SEARCH',
											'DISPLAY',
											'SHOPPING',
											'HOTEL',
											'VIDEO',
											'MULTI_CHANNEL',
											'LOCAL',
											'SMART',
											'PERFORMANCE_MAX',
											'LOCAL_SERVICES',
											'TRAVEL',
											'DEMAND_GEN',
										],
									},
									advertisingChannelSubType: {
										type: 'string',
										description:
											'Immutable. Optional refinement to `advertising_channel_type`. Must be a valid sub-type of the parent channel type. Can be set only when creating campaigns. After campaign is created, the field can not be changed.',
										default: '',
										enum: [
											'',
											'SEARCH_MOBILE_APP',
											'DISPLAY_MOBILE_APP',
											'SEARCH_EXPRESS',
											'DISPLAY_EXPRESS',
											'SHOPPING_SMART_ADS',
											'DISPLAY_GMAIL_AD',
											'DISPLAY_SMART_CAMPAIGN',
											'VIDEO_ACTION',
											'VIDEO_NON_SKIPPABLE',
											'APP_CAMPAIGN',
											'APP_CAMPAIGN_FOR_ENGAGEMENT',
											'LOCAL_CAMPAIGN',
											'SHOPPING_COMPARISON_LISTING_ADS',
											'SMART_CAMPAIGN',
											'VIDEO_SEQUENCE',
											'APP_CAMPAIGN_FOR_PRE_REGISTRATION',
											'VIDEO_REACH_TARGET_FREQUENCY',
											'TRAVEL_ACTIVITIES',
											'YOUTUBE_AUDIO',
										],
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									localServicesCampaignSettings: {
										type: 'object',
										description:
											'The Local Services Campaign related settings.',
										properties: {
											categoryBids: {
												type: 'array',
												description:
													'Categorical level bids associated with MANUAL_CPA bidding strategy.',
												items: {
													type: 'object',
													properties: {
														categoryId: {
															type: 'string',
															description:
																'Category for which the bid will be associated with. For example, xcat:serviceAreaBusinessPlumber.',
														},
														manualCpaBidMicros: {
															type: 'number',
															description:
																"Manual CPA bid for the category. Bid must be greater than the reserve price associated for that category. Value is in micros and in the advertiser's currency.",
														},
														targetCpaBidMicros: {
															type: 'number',
															description:
																"Target CPA bid for the category. Value is in micros and in the advertiser's currency.",
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									travelCampaignSettings: {
										type: 'object',
										description: 'Settings for Travel campaign.',
										properties: {
											travelAccountId: {
												type: 'number',
												description:
													'Immutable. The Travel account ID associated with the Travel campaign.',
											},
										},
										required: [],
									},
									demandGenCampaignSettings: {
										type: 'object',
										description: 'Settings for Demand Gen campaign.',
										properties: {
											upgradedTargeting: {
												type: 'boolean',
												description:
													'Immutable. Specifies whether this campaign uses upgraded targeting options. When this field is set to `true`, you can use location and language targeting at the ad group level as opposed to the standard campaign-level targeting. This field defaults to `true`, and can only be set when creating a campaign.',
											},
										},
										required: [],
									},
									videoCampaignSettings: {
										type: 'object',
										description: 'Settings for Video campaign.',
										properties: {
											videoAdSequence: {
												type: 'object',
												description:
													'Container for video ads sequencing definition.',
												properties: {
													steps: {
														type: 'array',
														description:
															'The list of sequence steps and data associated with them.',
														items: {
															type: 'object',
															properties: {
																videoAdSequenceStepId: {
																	type: 'number',
																	description:
																		'The ID of this sequence step.',
																},
																assetId: {
																	type: 'number',
																	description:
																		'The ID of the Asset for this step. The asset must be type YOUTUBE_VIDEO.',
																},
																adGroupType: {
																	type: 'string',
																	description:
																		'The ad group type for this step (denoting the video format).',
																	default: '',
																	enum: [
																		'',
																		'SEARCH_STANDARD',
																		'DISPLAY_STANDARD',
																		'SHOPPING_PRODUCT_ADS',
																		'HOTEL_ADS',
																		'SHOPPING_SMART_ADS',
																		'VIDEO_BUMPER',
																		'VIDEO_TRUE_VIEW_IN_STREAM',
																		'VIDEO_TRUE_VIEW_IN_DISPLAY',
																		'VIDEO_NON_SKIPPABLE_IN_STREAM',
																		'SEARCH_DYNAMIC_ADS',
																		'SHOPPING_COMPARISON_LISTING_ADS',
																		'PROMOTED_HOTEL_ADS',
																		'VIDEO_RESPONSIVE',
																		'VIDEO_EFFICIENT_REACH',
																		'SMART_CAMPAIGN_ADS',
																		'TRAVEL_ADS',
																		'YOUTUBE_AUDIO',
																	],
																},
																previousStepId: {
																	type: 'number',
																	description:
																		'The ID of the previous step. This field is required for all steps except the first one. It must point to a step that appears in the step definition list before this step.',
																},
																previousStepInteractionType: {
																	type: 'string',
																	description:
																		"Type of interaction *on the previous step* required in order for the user to advance to this step. As with the previous step ID, it's required for every step except for the first one.",
																	default: '',
																	enum: [
																		'',
																		'PAID_VIEW',
																		'SKIP',
																		'IMPRESSION',
																		'ENGAGED_IMPRESSION',
																	],
																},
															},
															required: [],
														},
													},
													minimumDuration: {
														type: 'string',
														description:
															'Users are eligible to repeat sequence after this period. Defaults to WEEK if not specified.',
														default: '',
														enum: ['', 'WEEK', 'MONTH'],
													},
												},
												required: [],
											},
											reservationAdCategorySelfDisclosure: {
												type: 'object',
												description:
													'Ad category self-disclosure for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.',
												properties: {
													gambling: {
														type: 'boolean',
														description:
															'The campaign is expected to contain gambling-related ads.',
													},
													alcohol: {
														type: 'boolean',
														description:
															'The campaign is expected to contain alcohol-related ads.',
													},
													politics: {
														type: 'boolean',
														description:
															'The campaign is expected to contain politics-related ads.',
													},
												},
												required: [],
											},
											videoAdInventoryControl: {
												type: 'object',
												description:
													'Inventory control for video responsive ads in reach campaigns. Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.',
												properties: {
													allowInStream: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for in-stream video ads.',
													},
													allowInFeed: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for in-feed video ads.',
													},
													allowShorts: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used as shorts format.',
													},
													allowNonSkippableInStream: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for non-skippable in-stream ads. This is only available for campaigns that allow mixing of non-skippable with other formats (Video reach campaign with Target Frequency bidding strategy goal).',
													},
												},
												required: [],
											},
											videoAdFormatControl: {
												type: 'object',
												description:
													'Format-restricting control enabling usage of video responsive ads in format defined Video campaigns (for example, non-skippable). Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.',
												properties: {
													formatRestriction: {
														type: 'string',
														description:
															'All contained responsive ads are expected to respect this restriction.',
														default: '',
														enum: ['', 'NON_SKIPPABLE_IN_STREAM'],
													},
													nonSkippableInStreamRestrictions: {
														type: 'object',
														description:
															'Restrictions for non-skippable format.',
														properties: {
															minDuration: {
																type: 'string',
																description:
																	'The minimum allowed duration for non-skippable ads.',
																default: '',
																enum: [
																	'',
																	'MIN_DURATION_FIVE_SECONDS',
																	'MIN_DURATION_SEVEN_SECONDS',
																	'MIN_DURATION_SIXTEEN_SECONDS',
																	'MIN_DURATION_THIRTY_ONE_SECONDS',
																],
															},
															maxDuration: {
																type: 'string',
																description:
																	'The maximum allowed duration for non-skippable ads.',
																default: '',
																enum: [
																	'',
																	'MAX_DURATION_FIFTEEN_SECONDS',
																	'MAX_DURATION_THIRTY_SECONDS',
																	'MAX_DURATION_SIXTY_SECONDS',
																],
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
									pmaxCampaignSettings: {
										type: 'object',
										description: 'Settings for Performance Max campaign.',
										properties: {
											brandTargetingOverrides: {
												type: 'object',
												description:
													'Overrides of brand targeting for various ad types.',
												properties: {
													ignoreExclusionsForShoppingAds: {
														type: 'boolean',
														description:
															'If true, brand exclusions are ignored for Shopping ads.',
													},
												},
												required: [],
											},
											localServicesPmaxCampaignSettings: {
												type: 'object',
												description:
													'The Local Services Campaign related settings. Only updates are available for existing Local Services Pmax campaigns.',
												properties: {
													navigationalQueryLeadsEnabled: {
														type: 'boolean',
														description:
															'Whether to use navigational query filter.',
													},
													foundingYear: {
														type: 'number',
														description:
															'Founding year of the business.',
													},
													countryCode: {
														type: 'string',
														description:
															'Immutable. Country code of the Local Services Ad. Set once during Ad Creation and used to determine verification requirements and validate location criterion selection; upper-case, two-letter codes as defined by ISO-3166.',
													},
													phoneNumbers: {
														type: 'array',
														description:
															'List of phone numbers associated with the provider.',
														items: {
															type: 'object',
															properties: {
																phoneNumber: {
																	type: 'string',
																	description:
																		'The phone number.',
																},
																countryCode: {
																	type: 'string',
																	description:
																		'Upper-case, two-letter codes as defined by ISO-3166.',
																},
																phoneNumberType: {
																	type: 'string',
																	description:
																		'The type of the phone number.',
																	default: '',
																	enum: [
																		'',
																		'DESTINATION_PHONE_NUMBER_FOR_ADS',
																		'DESTINATION_PHONE_NUMBER_FOR_SMS_ONLY',
																		'DESTINATION_PHONE_NUMBER_FOR_WHATSAPP_ONLY',
																	],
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
									realTimeBiddingSetting: {
										type: 'object',
										description:
											'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
										properties: {
											optIn: {
												type: 'boolean',
												description:
													'Whether the campaign is opted in to real-time bidding.',
											},
										},
										required: [],
									},
									networkSettings: {
										type: 'object',
										description: 'The network settings for the campaign.',
										properties: {
											targetGoogleSearch: {
												type: 'boolean',
												description:
													'Whether ads will be served with google.com search results.',
											},
											targetSearchNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on sites in the Google Search Partners Network (requires `targetGoogleSearch` to also be `true`).',
											},
											targetContentNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
											},
											targetPartnerSearchNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on the partner network. This is available only to some select partner accounts. Unless you have been instructed to use this field, it likely does not apply to your account. This does not control whether ads will be served on Google Search Partners Network; use `targetSearchNetwork` for that instead.',
											},
											targetYoutube: {
												type: 'boolean',
												description:
													'Whether ads will be served on YouTube.',
											},
											targetGoogleTvNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on the Google TV network.',
											},
										},
										required: [],
									},
									hotelSetting: {
										type: 'object',
										description: 'The hotel setting for the campaign.',
										properties: {
											hotelCenterId: {
												type: 'number',
												description: 'The linked Hotel Center account.',
											},
											disableHotelSetting: {
												type: 'boolean',
												description:
													'Disable the optional hotel setting. This field is currently supported only for Demand Gen campaigns.',
											},
										},
										required: [],
									},
									dynamicSearchAdsSetting: {
										type: 'object',
										description:
											'The setting for controlling Dynamic Search Ads (DSA).',
										properties: {
											domainName: {
												type: 'string',
												description:
													'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
											},
											languageCode: {
												type: 'string',
												description:
													'Required. The language code specifying the language of the domain, for example, "en".',
											},
											useSuppliedUrlsOnly: {
												type: 'boolean',
												description:
													'Whether the campaign uses advertiser supplied URLs exclusively.',
											},
										},
										required: [],
									},
									shoppingSetting: {
										type: 'object',
										description:
											'The setting for controlling Shopping campaigns.',
										properties: {
											merchantId: {
												type: 'number',
												description:
													'ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns.',
											},
											feedLabel: {
												type: 'string',
												description:
													'Feed label of products to include in the campaign. Valid feed labels may contain a maximum of 20 characters including uppercase letters, numbers, hyphens, and underscores. If you previously used the deprecated `salesCountry` in the two-letter country code (`XX`) format, the `feedLabel` field should be used instead. For more information see the [feed label](https://support.google.com/merchants/answer/12453549) support article.',
											},
											campaignPriority: {
												type: 'number',
												description:
													'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive.',
											},
											enableLocal: {
												type: 'boolean',
												description: 'Whether to include local products.',
											},
											useVehicleInventory: {
												type: 'boolean',
												description:
													'Immutable. Whether to target Vehicle Listing inventory. This field is no longer supported. Use Performance Max or Shopping campaigns with `listingType` to target Vehicle Listing inventory.',
											},
											advertisingPartnerIds: {
												type: 'array',
												description:
													'The list of Google Ads accounts IDs of advertising partners cooperating within the campaign. This feature is currently available only for accounts having an advertising partner link. Once set, the field is immutable. This feature is currently supported only for Performance Max, Shopping, Search and Demand Gen campaign types.',
												items: {
													type: 'number',
													description: 'A single advertising partner id.',
												},
											},
											disableProductFeed: {
												type: 'boolean',
												description:
													'Disable the optional product feed. This field is currently supported only for Demand Gen campaigns. See https://support.google.com/google-ads/answer/13721750 to learn more about this feature.',
											},
											ignoreBrandExclusionInShoppingAds: {
												type: 'boolean',
												description:
													'If true, brand exclusions are ignored for Shopping ads. Only supported for Shopping campaigns.',
											},
										},
										required: [],
									},
									targetingSetting: {
										type: 'object',
										description: 'Setting for targeting related features.',
										properties: {
											targetRestrictions: {
												type: 'array',
												description:
													'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
												items: {
													type: 'object',
													properties: {
														targetingDimension: {
															type: 'string',
															description:
																'The targeting dimension that these settings apply to.',
															default: '',
															enum: [
																'',
																'KEYWORD',
																'AUDIENCE',
																'TOPIC',
																'GENDER',
																'AGE_RANGE',
																'PLACEMENT',
																'PARENTAL_STATUS',
																'INCOME_RANGE',
															],
														},
														bidOnly: {
															type: 'boolean',
															description:
																'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
														},
													},
													required: [],
												},
											},
											targetRestrictionOperations: {
												type: 'array',
												description:
													'The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.',
												items: {
													type: 'object',
													properties: {
														operator: {
															type: 'string',
															description:
																'Type of list operation to perform.',
															default: '',
															enum: ['', 'ADD', 'REMOVE'],
														},
														value: {
															type: 'object',
															description:
																'The target restriction being added to or removed from the list.',
															properties: {
																targetingDimension: {
																	type: 'string',
																	description:
																		'The targeting dimension that these settings apply to.',
																	default: '',
																	enum: [
																		'',
																		'KEYWORD',
																		'AUDIENCE',
																		'TOPIC',
																		'GENDER',
																		'AGE_RANGE',
																		'PLACEMENT',
																		'PARENTAL_STATUS',
																		'INCOME_RANGE',
																	],
																},
																bidOnly: {
																	type: 'boolean',
																	description:
																		'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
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
									audienceSetting: {
										type: 'object',
										description:
											'Immutable. Setting for audience related features.',
										properties: {
											useAudienceGrouped: {
												type: 'boolean',
												description:
													'Immutable. If true, this campaign uses an Audience resource for audience targeting. If false, this campaign may use audience segment criteria instead.',
											},
										},
										required: [],
									},
									geoTargetTypeSetting: {
										type: 'object',
										description: 'The setting for ads geotargeting.',
										properties: {
											positiveGeoTargetType: {
												type: 'string',
												description:
													'The setting used for positive geotargeting in this particular campaign.',
												default: '',
												enum: [
													'',
													'PRESENCE_OR_INTEREST',
													'SEARCH_INTEREST',
													'PRESENCE',
												],
											},
											negativeGeoTargetType: {
												type: 'string',
												description:
													'The setting used for negative geotargeting in this particular campaign.',
												default: '',
												enum: ['', 'PRESENCE_OR_INTEREST', 'PRESENCE'],
											},
										},
										required: [],
									},
									localCampaignSetting: {
										type: 'object',
										description: 'The setting for local campaign.',
										properties: {
											locationSourceType: {
												type: 'string',
												description:
													'The location source type for this local campaign.',
												default: '',
												enum: ['', 'GOOGLE_MY_BUSINESS', 'AFFILIATE'],
											},
										},
										required: [],
									},
									appCampaignSetting: {
										type: 'object',
										description: 'The setting related to App Campaign.',
										properties: {
											biddingStrategyGoalType: {
												type: 'string',
												description:
													'Represents the goal which the bidding strategy of this app campaign should optimize towards.',
												default: '',
												enum: [
													'',
													'OPTIMIZE_INSTALLS_TARGET_INSTALL_COST',
													'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_INSTALL_COST',
													'OPTIMIZE_IN_APP_CONVERSIONS_TARGET_CONVERSION_COST',
													'OPTIMIZE_RETURN_ON_ADVERTISING_SPEND',
													'OPTIMIZE_PRE_REGISTRATION_CONVERSION_VOLUME',
													'OPTIMIZE_INSTALLS_WITHOUT_TARGET_INSTALL_COST',
													'OPTIMIZE_IN_APP_CONVERSIONS_WITHOUT_TARGET_CPA',
													'OPTIMIZE_TOTAL_VALUE_WITHOUT_TARGET_ROAS',
												],
											},
											appId: {
												type: 'string',
												description:
													'Immutable. A string that uniquely identifies a mobile application.',
											},
											appStore: {
												type: 'string',
												description:
													'Immutable. The application store that distributes this specific app.',
												default: '',
												enum: ['', 'APPLE_APP_STORE', 'GOOGLE_APP_STORE'],
											},
										},
										required: [],
									},
									campaignBudget: {
										type: 'string',
										description:
											'The resource name of the campaign budget of the campaign.',
									},
									campaignGroup: {
										type: 'string',
										description:
											'The resource name of the campaign group that this campaign belongs to.',
									},
									startDateTime: {
										type: 'string',
										description:
											'The date and time when campaign started in serving. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 00:00:00 for daily granularity, time granularity is only supported for some campaign types.',
									},
									endDateTime: {
										type: 'string',
										description:
											'The last day and time of the campaign in serving customer\'s timezone in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 23:59:59 for daily granularity, time granularity is only supported for some campaign types. On create, defaults to running indefinitely. To set an existing campaign to run indefinitely, clear this field.',
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'Suffix used to append query parameters to landing pages that are served with parallel tracking. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									frequencyCaps: {
										type: 'array',
										description:
											"A list that limits how often each user will see this campaign's ads.",
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'object',
													description:
														'The key of a particular frequency cap. There can be no more than one frequency cap with the same key.',
													properties: {
														level: {
															type: 'string',
															description:
																'The level on which the cap is to be applied (for example, ad group ad, ad group). The cap is applied to all the entities of this level.',
															default: '',
															enum: [
																'',
																'AD_GROUP_AD',
																'AD_GROUP',
																'CAMPAIGN',
															],
														},
														eventType: {
															type: 'string',
															description:
																'The type of event that the cap applies to (for example, impression).',
															default: '',
															enum: ['', 'IMPRESSION', 'VIDEO_VIEW'],
														},
														timeUnit: {
															type: 'string',
															description:
																'Unit of time the cap is defined at (for example, day, week).',
															default: '',
															enum: ['', 'DAY', 'WEEK', 'MONTH'],
														},
														timeLength: {
															type: 'number',
															description:
																'Number of time units the cap lasts.',
														},
													},
													required: [],
												},
												cap: {
													type: 'number',
													description:
														'Maximum number of events allowed during the time range by this cap.',
												},
											},
											required: [],
										},
									},
									vanityPharma: {
										type: 'object',
										description:
											'Describes how unbranded pharma ads will be displayed.',
										properties: {
											vanityPharmaDisplayUrlMode: {
												type: 'string',
												description:
													'The display mode for vanity pharma URLs.',
												default: '',
												enum: [
													'',
													'MANUFACTURER_WEBSITE_URL',
													'WEBSITE_DESCRIPTION',
												],
											},
											vanityPharmaText: {
												type: 'string',
												description:
													'The text that will be displayed in display URL of the text ad when website description is the selected display mode for vanity pharma URLs.',
												default: '',
												enum: [
													'',
													'PRESCRIPTION_TREATMENT_WEBSITE_EN',
													'PRESCRIPTION_TREATMENT_WEBSITE_ES',
													'PRESCRIPTION_DEVICE_WEBSITE_EN',
													'PRESCRIPTION_DEVICE_WEBSITE_ES',
													'MEDICAL_DEVICE_WEBSITE_EN',
													'MEDICAL_DEVICE_WEBSITE_ES',
													'PREVENTATIVE_TREATMENT_WEBSITE_EN',
													'PREVENTATIVE_TREATMENT_WEBSITE_ES',
													'PRESCRIPTION_CONTRACEPTION_WEBSITE_EN',
													'PRESCRIPTION_CONTRACEPTION_WEBSITE_ES',
													'PRESCRIPTION_VACCINE_WEBSITE_EN',
													'PRESCRIPTION_VACCINE_WEBSITE_ES',
												],
											},
										},
										required: [],
									},
									selectiveOptimization: {
										type: 'object',
										description:
											'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards. This feature only applies to app campaigns that use MULTI_CHANNEL as AdvertisingChannelType and APP_CAMPAIGN or APP_CAMPAIGN_FOR_ENGAGEMENT as AdvertisingChannelSubType.',
										properties: {
											conversionActions: {
												type: 'array',
												description:
													'The selected set of resource names for conversion actions for optimizing this campaign.',
												items: {
													type: 'string',
													description: 'A single conversion action.',
												},
											},
										},
										required: [],
									},
									optimizationGoalSetting: {
										type: 'object',
										description:
											'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
										properties: {
											optimizationGoalTypes: {
												type: 'string',
												description: 'The list of optimization goal types.',
												default: '',
												enum: [
													'',
													'CALL_CLICKS',
													'DRIVING_DIRECTIONS',
													'APP_PRE_REGISTRATION',
												],
											},
										},
										required: [],
									},
									paymentMode: {
										type: 'string',
										description: 'Payment mode for the campaign.',
										default: '',
										enum: [
											'',
											'CLICKS',
											'CONVERSION_VALUE',
											'CONVERSIONS',
											'GUEST_STAY',
										],
									},
									excludedParentAssetFieldTypes: {
										type: 'string',
										description:
											'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
										default: '',
										enum: [
											'',
											'HEADLINE',
											'DESCRIPTION',
											'MANDATORY_AD_TEXT',
											'MARKETING_IMAGE',
											'MEDIA_BUNDLE',
											'YOUTUBE_VIDEO',
											'BOOK_ON_GOOGLE',
											'LEAD_FORM',
											'PROMOTION',
											'CALLOUT',
											'STRUCTURED_SNIPPET',
											'SITELINK',
											'MOBILE_APP',
											'HOTEL_CALLOUT',
											'CALL',
											'PRICE',
											'LONG_HEADLINE',
											'BUSINESS_NAME',
											'SQUARE_MARKETING_IMAGE',
											'PORTRAIT_MARKETING_IMAGE',
											'LOGO',
											'LANDSCAPE_LOGO',
											'VIDEO',
											'CALL_TO_ACTION_SELECTION',
											'AD_IMAGE',
											'BUSINESS_LOGO',
											'HOTEL_PROPERTY',
											'DEMAND_GEN_CAROUSEL_CARD',
											'BUSINESS_MESSAGE',
											'TALL_PORTRAIT_MARKETING_IMAGE',
											'RELATED_YOUTUBE_VIDEOS',
											'LANDING_PAGE_PREVIEW',
											'LONG_DESCRIPTION',
											'CALL_TO_ACTION',
											'CLASSIC_DISPLAY_IMAGE',
											'TEXT_DISCLAIMER',
										],
									},
									excludedParentAssetSetTypes: {
										type: 'string',
										description:
											'The asset set types that should be excluded from this campaign. Asset set links with these types will not be inherited by this campaign from the upper level. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this campaign, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this campaign. Only LOCATION_SYNC is currently supported.',
										default: '',
										enum: [
											'',
											'PAGE_FEED',
											'DYNAMIC_EDUCATION',
											'MERCHANT_CENTER_FEED',
											'DYNAMIC_REAL_ESTATE',
											'DYNAMIC_CUSTOM',
											'DYNAMIC_HOTELS_AND_RENTALS',
											'DYNAMIC_FLIGHTS',
											'DYNAMIC_TRAVEL',
											'DYNAMIC_LOCAL',
											'DYNAMIC_JOBS',
											'LOCATION_SYNC',
											'BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP',
											'CHAIN_DYNAMIC_LOCATION_GROUP',
											'STATIC_LOCATION_GROUP',
											'HOTEL_PROPERTY',
											'TRAVEL_FEED',
										],
									},
									hotelPropertyAssetSet: {
										type: 'string',
										description:
											'Immutable. The resource name for a set of hotel properties for Performance Max for travel goals campaigns.',
									},
									listingType: {
										type: 'string',
										description:
											'Immutable. Listing type of ads served for this campaign. Field is restricted for usage with Performance Max and Shopping campaigns.',
										default: '',
										enum: ['', 'VEHICLES'],
									},
									assetAutomationSettings: {
										type: 'array',
										description:
											'Contains the opt-in/out status of each AssetAutomationType. See documentation of each asset automation type enum for default opt in/out behavior.',
										items: {
											type: 'object',
											properties: {
												assetAutomationType: {
													type: 'string',
													description:
														'The asset automation type advertiser would like to opt-in/out.',
													default: '',
													enum: [
														'',
														'TEXT_ASSET_AUTOMATION',
														'GENERATE_VERTICAL_YOUTUBE_VIDEOS',
														'GENERATE_SHORTER_YOUTUBE_VIDEOS',
														'GENERATE_LANDING_PAGE_PREVIEW',
														'GENERATE_LANDING_PAGE_TEXT',
														'GENERATE_ENHANCED_YOUTUBE_VIDEOS',
														'GENERATE_IMAGE_ENHANCEMENT',
														'GENERATE_IMAGE_EXTRACTION',
														'GENERATE_DESIGN_VERSIONS_FOR_IMAGES',
														'FINAL_URL_EXPANSION_TEXT_ASSET_AUTOMATION',
														'GENERATE_VIDEOS_FROM_OTHER_ASSETS',
														'GENERATE_ANIMATED_IMAGES_FROM_OTHER_ASSETS',
														'AUTOMATED_VIDEO_CRAWL',
													],
												},
												assetAutomationStatus: {
													type: 'string',
													description:
														'The opt-in/out status of asset automation type.',
													default: '',
													enum: ['', 'OPTED_IN', 'OPTED_OUT'],
												},
												automatedVideoCrawlSetting: {
													type: 'object',
													description:
														'Settings for automated video crawling.',
													properties: {
														automatedVideoCrawlInfos: {
															type: 'array',
															description:
																'The list of info to be included for crawling.',
															items: {
																type: 'object',
																properties: {
																	url: {
																		type: 'string',
																		description:
																			'The URL to be included for crawling.',
																	},
																	sourcePlatform: {
																		type: 'string',
																		description:
																			'The type of source this info block represents.',
																		default: '',
																		enum: [
																			'',
																			'LANDING_PAGE',
																			'SOCIAL',
																			'YOUTUBE',
																		],
																	},
																	enabled: {
																		type: 'boolean',
																		description:
																			'Whether the user has checked this source and opted in for automated video crawling.',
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
									keywordMatchType: {
										type: 'string',
										description:
											'Keyword match type of Campaign. Set to BROAD to set broad matching for all keywords in a campaign.',
										default: '',
										enum: ['', 'BROAD'],
									},
									brandGuidelinesEnabled: {
										type: 'boolean',
										description:
											'Immutable. Whether Brand Guidelines are enabled for this Campaign. Only applicable to Performance Max campaigns. If enabled, business name and logo assets must be linked as CampaignAssets instead of AssetGroupAssets. Writable only at campaign creation. Set to true to enable Brand Guidelines when creating a new Performance Max campaign. Immutable after creation. This field cannot be modified using standard update operations after the campaign has been created. For existing campaigns: To enable Brand Guidelines on a campaign after it has been created, use the CampaignService.EnablePMaxBrandGuidelines method, which is a separate operation. It is not possible to disable Brand Guidelines for an existing campaign. Incompatible with Travel Goals: This feature is not supported for Performance Max campaigns with Travel Goals. Attempting to set this field to true for a Travel Goals campaign will result in an error.',
									},
									brandGuidelines: {
										type: 'object',
										description:
											'These settings control how your brand appears in automatically generated assets and formats within this campaign. Note: These settings can only be used for Performance Max campaigns that have Brand Guidelines enabled.',
										properties: {
											mainColor: {
												type: 'string',
												description:
													'The main brand color, entered as a hex code (e.g., #00ff00). You must provide the mainColor if you provide an accentColor.',
											},
											accentColor: {
												type: 'string',
												description:
													'The accent brand color, entered as a hex code (e.g., #00ff00). You must provide the accentColor if you provide a mainColor.',
											},
											predefinedFontFamily: {
												type: 'string',
												description:
													"The brand's font family, one of the supported Google Fonts. The value is case sensitive.",
												default: '',
												enum: [
													'',
													'Open Sans',
													'Roboto',
													'Montserrat',
													'Poppins',
													'Lato',
													'Oswald',
													'Playfair Display',
													'Roboto Slab',
												],
											},
										},
										required: [],
									},
									textGuidelines: {
										type: 'object',
										description:
											'Settings to control automatically generated text assets. Only available in Performance Max and Search campaigns (Brand Guidelines does not need to be enabled).',
										properties: {
											termExclusions: {
												type: 'array',
												description:
													'Exact words or phrases that will be excluded from generated text assets. At most 25 exclusions may be provided. Valid exclusions may contain a maximum of 30 characters.',
												items: {
													type: 'string',
													description: 'A single term exclusion.',
												},
											},
											messagingRestrictions: {
												type: 'array',
												description:
													'Freeform instructions that will be used to guide text asset generation using LLM inference. At most 40 restrictions may be provided.',
												items: {
													type: 'object',
													properties: {
														restrictionText: {
															type: 'string',
															description:
																'Freeform instructions to guide text asset generation using LLM inference. Valid instructions may contain a maximum of 300 characters.',
														},
														restrictionType: {
															type: 'string',
															description:
																'Determines how the guideline is applied. Only `RESTRICTION_BASED_EXCLUSION` is currently supported.',
															default: '',
															enum: [
																'',
																'RESTRICTION_BASED_EXCLUSION',
															],
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									thirdPartyIntegrationPartners: {
										type: 'object',
										description: 'Third-Party integration partners.',
										properties: {
											viewabilityIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for YouTube viewability verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														viewabilityIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for YouTube viewability verification.',
															default: '',
															enum: [
																'',
																'DOUBLE_VERIFY',
																'INTEGRAL_AD_SCIENCE',
																'ZEFR',
															],
														},
														viewabilityIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube viewability verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											brandLiftIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for Brand Lift verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														brandLiftIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for Brand Lift verification.',
															default: '',
															enum: [
																'',
																'KANTAR_MILLWARD_BROWN',
																'DYNATA',
																'INTAGE',
																'MACROMILL',
															],
														},
														brandLiftIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube Brand Lift verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											brandSafetyIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for brand safety verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														brandSafetyIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for brand safety verification.',
															default: '',
															enum: [
																'',
																'DOUBLE_VERIFY',
																'INTEGRAL_AD_SCIENCE',
																'ZEFR',
															],
														},
														brandSafetyIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube brand safety verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											reachIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for reach verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														reachIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for reach verification.',
															default: '',
															enum: [
																'',
																'NIELSEN',
																'COMSCORE',
																'KANTAR_MILLWARD_BROWN',
																'VIDEO_RESEARCH',
																'GEMIUS',
																'MEDIA_SCOPE',
																'AUDIENCE_PROJECT',
																'VIDEO_AMP',
																'ISPOT_TV',
															],
														},
														reachIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube Reach verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											conversionAttributionIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for YouTube conversion attribution verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														conversionAttributionIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for YouTube conversion attribution verification.',
															default: '',
															enum: ['', 'TRANSUNION'],
														},
														conversionAttributionIntegrationPartnerData:
															{
																type: 'object',
																description:
																	'Third party partner data for YouTube conversion attribution verification.',
																properties: {
																	clientId: {
																		type: 'string',
																		description:
																			'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																	},
																	thirdPartyPlacementId: {
																		type: 'string',
																		description:
																			'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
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
									aiMaxSetting: {
										type: 'object',
										description:
											'Settings for AI Max in Search and Shopping campaigns.',
										properties: {
											enableAiMax: {
												type: 'boolean',
												description:
													'Controls whether or not AI Max features are served for this campaign. Individual AI Max features are enabled or disabled by their respective settings. But if enableAiMax is set to false or cleared, then no AI Max features will serve for this campaign, regardless of the other settings. Supported in Search and Shopping campaigns. For Search campaigns, Search Term Matching is enabled by default when AI Max is enabled, and can be disabled at the ad group level. For Shopping campaigns, Text customization is always enabled when AI Max is enabled.',
											},
										},
										required: [],
									},
									containsEuPoliticalAdvertising: {
										type: 'string',
										description:
											'The advertiser should self-declare whether this campaign contains political advertising content targeted towards the European Union.',
										default: '',
										enum: [
											'',
											'CONTAINS_EU_POLITICAL_ADVERTISING',
											'DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING',
										],
									},
									viewThroughConversionOptimizationEnabled: {
										type: 'boolean',
										description:
											'Whether VTC (View-through Conversion) optimization is enabled for this campaign. Only allowed for certain Demand Gen and App Campaigns.',
									},
									biddingStrategy: {
										type: 'string',
										description:
											'The resource name of the portfolio bidding strategy used by the campaign. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
									},
									commission: {
										type: 'object',
										description:
											'Commission is an automatic bidding strategy in which the advertiser pays a certain portion of the conversion value. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											commissionRateMicros: {
												type: 'number',
												description:
													'Commission rate defines the portion of the conversion value that the advertiser will be billed. A commission rate of x should be passed into this field as (x * 1,000,000). For example, 106,000 represents a commission rate of 0.106 (10.6%).',
											},
										},
										required: [],
									},
									manualCpa: {
										type: 'object',
										description:
											'Manual bidding strategy that allows advertiser to set the bid per advertiser-specified action. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									manualCpc: {
										type: 'object',
										description:
											'Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											enhancedCpcEnabled: {
												type: 'boolean',
												description:
													'Whether bids are to be enhanced based on conversion optimizer data.',
											},
										},
										required: [],
									},
									manualCpm: {
										type: 'object',
										description:
											'Manual impression-based bidding where user pays per thousand impressions. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									manualCpv: {
										type: 'object',
										description:
											'View based bidding where user pays per video view. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									maximizeConversions: {
										type: 'object',
										description:
											'The maximize conversions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											targetCpaMicros: {
												type: 'number',
												description:
													"The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget.",
											},
										},
										required: [],
									},
									maximizeConversionValue: {
										type: 'object',
										description:
											'Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetRoas: {
												type: 'number',
												description:
													'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system.',
											},
											targetRoasTolerancePercentMillis: {
												type: 'number',
												description:
													'The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS.',
											},
										},
										required: [],
									},
									targetCpa: {
										type: 'object',
										description:
											'Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetCpaMicros: {
												type: 'number',
												description:
													'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
										},
										required: [],
									},
									targetImpressionShare: {
										type: 'object',
										description:
											'Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											location: {
												type: 'string',
												description:
													'The targeted location on the search results page.',
												default: '',
												enum: [
													'',
													'ANYWHERE_ON_PAGE',
													'TOP_OF_PAGE',
													'ABSOLUTE_TOP_OF_PAGE',
												],
											},
											locationFractionMicros: {
												type: 'number',
												description:
													'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros.',
											},
										},
										required: [],
									},
									targetRoas: {
										type: 'object',
										description:
											'Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS). Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetRoas: {
												type: 'number',
												description:
													'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
											},
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
											cpcBidFloorMicros: {
												type: 'number',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies.',
											},
											targetRoasTolerancePercentMillis: {
												type: 'number',
												description:
													'The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. This field is only mutable for portfolio bidding strategies.',
											},
										},
										required: [],
									},
									targetSpend: {
										type: 'object',
										description:
											'Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy.',
											},
										},
										required: [],
									},
									percentCpc: {
										type: 'object',
										description:
											'Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'number',
												description:
													'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bidCeiling undefined.',
											},
											enhancedCpcEnabled: {
												type: 'boolean',
												description:
													'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpcBidCeilingMicros, but the average bid amount for a campaign should not.',
											},
										},
										required: [],
									},
									targetCpm: {
										type: 'object',
										description:
											'A bidding strategy that automatically optimizes cost per thousand impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetFrequencyGoal: {
												type: 'object',
												description:
													'Target Frequency bidding goal details.',
												properties: {
													targetCount: {
														type: 'number',
														description:
															'Target Frequency count representing how many times you want to reach a single user.',
													},
													timeUnit: {
														type: 'string',
														description:
															'Time window expressing the period over which you want to reach the specified target_count.',
														default: '',
														enum: ['', 'WEEKLY', 'MONTHLY'],
													},
												},
												required: [],
											},
										},
										required: [],
									},
									fixedCpm: {
										type: 'object',
										description:
											'A manual bidding strategy with a fixed CPM. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											goal: {
												type: 'string',
												description:
													'Fixed CPM bidding goal. Determines the exact bidding optimization parameters.',
												default: '',
												enum: ['', 'REACH', 'TARGET_FREQUENCY'],
											},
											targetFrequencyInfo: {
												type: 'object',
												description:
													'Target frequency bidding goal details.',
												properties: {
													targetCount: {
														type: 'number',
														description:
															'Target frequency count represents the number of times an advertiser wants to show the ad to target a single user.',
													},
													timeUnit: {
														type: 'string',
														description:
															'Time window expressing the period over which you want to reach the specified target_count.',
														default: '',
														enum: ['', 'MONTHLY'],
													},
												},
												required: [],
											},
										},
										required: [],
									},
									targetCpv: {
										type: 'object',
										description:
											'Target CPV (cost per view) bidding strategy. An automated bidding strategy that sets bids to optimize performance given the target CPV you set. This type has no fields: send an empty object `{}` to use it. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									targetCpc: {
										type: 'object',
										description:
											'An automated bidding strategy that sets bids to help get as many clicks as possible at the target cost-per-click (CPC) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetCpcMicros: {
												type: 'number',
												description:
													'Average CPC target. This target should be greater than or equal to minimum billable unit based on the currency for the account.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							remove: {
								type: 'string',
								description:
									'Remove operation: A resource name for the removed campaign is expected, in this format: `customers/{customerId}/campaigns/{campaignId}` Union field `operation`: set only one of `create`, `update`, `remove`.',
							},
							updateMask: {
								type: 'string',
								description:
									'Fields of `update` to modify, as a comma-separated list of camelCase paths (for example `status,name`). Required with `update`; omit for `create` and `remove`. A field listed here and left empty in `update` is cleared.',
							},
						},
						required: [],
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
				responseContentType: {
					type: 'string',
					description:
						'The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.',
					default: '',
					enum: ['', 'RESOURCE_NAME_ONLY', 'MUTABLE_RESOURCE'],
				},
			},
			required: ['customerId', 'operations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						properties: {
							resourceName: {
								type: 'string',
								description: 'Returned for successful operations.',
							},
							campaign: {
								type: 'object',
								description:
									'The mutated campaign with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign. Campaign resource names have the form: `customers/{customerId}/campaigns/{campaignId}`.',
									},
									id: {
										type: 'string',
										description:
											'Output only. The ID of the campaign. Returned as a string.',
									},
									name: {
										type: 'string',
										description:
											'The name of the campaign. This field is required and should not be empty when creating new campaigns. It must not contain any null (code point 0x0), NL line feed (code point 0xA) or carriage return (code point 0xD) characters.',
									},
									primaryStatus: {
										type: 'string',
										description:
											'Output only. The primary status of the campaign. Provides insight into why a campaign is not serving or not serving optimally. Modification to the campaign and its related entities might take a while to be reflected in this status. One of UNSPECIFIED, UNKNOWN, ELIGIBLE, PAUSED, REMOVED, ENDED, PENDING, MISCONFIGURED, LIMITED, LEARNING, NOT_ELIGIBLE.',
									},
									primaryStatusReasons: {
										type: 'array',
										description:
											'Output only. The primary status reasons of the campaign. Provides insight into why a campaign is not serving or not serving optimally. These reasons are aggregated to determine an overall CampaignPrimaryStatus.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, CAMPAIGN_REMOVED, CAMPAIGN_PAUSED, CAMPAIGN_PENDING, CAMPAIGN_ENDED, CAMPAIGN_DRAFT, BIDDING_STRATEGY_MISCONFIGURED, BIDDING_STRATEGY_LIMITED, BIDDING_STRATEGY_LEARNING, BIDDING_STRATEGY_CONSTRAINED, BUDGET_CONSTRAINED, BUDGET_MISCONFIGURED, SEARCH_VOLUME_LIMITED, AD_GROUPS_PAUSED, NO_AD_GROUPS, KEYWORDS_PAUSED, NO_KEYWORDS, AD_GROUP_ADS_PAUSED, NO_AD_GROUP_ADS, HAS_ADS_LIMITED_BY_POLICY, HAS_ADS_DISAPPROVED, MOST_ADS_UNDER_REVIEW, MISSING_LEAD_FORM_EXTENSION, MISSING_CALL_EXTENSION, LEAD_FORM_EXTENSION_UNDER_REVIEW, LEAD_FORM_EXTENSION_DISAPPROVED, CALL_EXTENSION_UNDER_REVIEW, CALL_EXTENSION_DISAPPROVED, NO_MOBILE_APPLICATION_AD_GROUP_CRITERIA, CAMPAIGN_GROUP_PAUSED, CAMPAIGN_GROUP_ALL_GROUP_BUDGETS_ENDED, APP_NOT_RELEASED, APP_PARTIALLY_RELEASED, HAS_ASSET_GROUPS_DISAPPROVED, HAS_ASSET_GROUPS_LIMITED_BY_POLICY, MOST_ASSET_GROUPS_UNDER_REVIEW, NO_ASSET_GROUPS, ASSET_GROUPS_PAUSED, MISSING_LOCATION_TARGETING, CAMPAIGN_NOT_BOOKED, BOOKING_HOLD_EXPIRING, BOOKING_HOLD_EXPIRED, BOOKING_CANCELLED.',
										},
									},
									status: {
										type: 'string',
										description:
											'The status of the campaign. When a new campaign is added, the status defaults to ENABLED. One of UNSPECIFIED, UNKNOWN, ENABLED, PAUSED, REMOVED.',
									},
									servingStatus: {
										type: 'string',
										description:
											'Output only. The ad serving status of the campaign. One of UNSPECIFIED, UNKNOWN, SERVING, NONE, ENDED, PENDING, SUSPENDED.',
									},
									biddingStrategySystemStatus: {
										type: 'string',
										description:
											'The bidding strategy system status. One of UNSPECIFIED, UNKNOWN, ENABLED, LEARNING_NEW, LEARNING_SETTING_CHANGE, LEARNING_BUDGET_CHANGE, LEARNING_COMPOSITION_CHANGE, LEARNING_CONVERSION_TYPE_CHANGE, LEARNING_CONVERSION_SETTING_CHANGE, LIMITED_BY_CPC_BID_CEILING, LIMITED_BY_CPC_BID_FLOOR, LIMITED_BY_DATA, LIMITED_BY_BUDGET, LIMITED_BY_LOW_PRIORITY_SPEND, LIMITED_BY_LOW_QUALITY, LIMITED_BY_INVENTORY, MISCONFIGURED_ZERO_ELIGIBILITY, MISCONFIGURED_CONVERSION_TYPES, MISCONFIGURED_CONVERSION_SETTINGS, MISCONFIGURED_SHARED_BUDGET, MISCONFIGURED_STRATEGY_TYPE, PAUSED, UNAVAILABLE, MULTIPLE_LEARNING, MULTIPLE_LIMITED, MULTIPLE_MISCONFIGURED, MULTIPLE.',
									},
									adServingOptimizationStatus: {
										type: 'string',
										description:
											'The ad serving optimization status. One of UNSPECIFIED, UNKNOWN, OPTIMIZE, CONVERSION_OPTIMIZE, ROTATE, ROTATE_INDEFINITELY, UNAVAILABLE.',
									},
									advertisingChannelType: {
										type: 'string',
										description:
											'The advertising channel type. One of UNSPECIFIED, UNKNOWN, SEARCH, DISPLAY, SHOPPING, HOTEL, VIDEO, MULTI_CHANNEL, LOCAL, SMART, PERFORMANCE_MAX, LOCAL_SERVICES, TRAVEL, DEMAND_GEN.',
									},
									advertisingChannelSubType: {
										type: 'string',
										description:
											'The advertising channel sub type. One of UNSPECIFIED, UNKNOWN, SEARCH_MOBILE_APP, DISPLAY_MOBILE_APP, SEARCH_EXPRESS, DISPLAY_EXPRESS, SHOPPING_SMART_ADS, DISPLAY_GMAIL_AD, DISPLAY_SMART_CAMPAIGN, VIDEO_ACTION, VIDEO_NON_SKIPPABLE, APP_CAMPAIGN, APP_CAMPAIGN_FOR_ENGAGEMENT, LOCAL_CAMPAIGN, SHOPPING_COMPARISON_LISTING_ADS, SMART_CAMPAIGN, VIDEO_SEQUENCE, APP_CAMPAIGN_FOR_PRE_REGISTRATION, VIDEO_REACH_TARGET_FREQUENCY, TRAVEL_ACTIVITIES, YOUTUBE_AUDIO.',
									},
									trackingUrlTemplate: {
										type: 'string',
										description:
											'The URL template for constructing a tracking URL. Must contain a ValueTrack parameter that inserts the final URL, for example {lpurl}?ref=make.',
									},
									urlCustomParameters: {
										type: 'array',
										description:
											'The list of mappings used to substitute custom parameter tags in a `trackingUrlTemplate`, `finalUrls`, or `mobileFinalUrls`.',
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'string',
													description:
														'The key matching the parameter tag name.',
												},
												value: {
													type: 'string',
													description: 'The value to be substituted.',
												},
											},
											required: [],
										},
									},
									localServicesCampaignSettings: {
										type: 'object',
										description:
											'The Local Services Campaign related settings.',
										properties: {
											categoryBids: {
												type: 'array',
												description:
													'Categorical level bids associated with MANUAL_CPA bidding strategy.',
												items: {
													type: 'object',
													properties: {
														categoryId: {
															type: 'string',
															description:
																'Category for which the bid will be associated with. For example, xcat:serviceAreaBusinessPlumber.',
														},
														manualCpaBidMicros: {
															type: 'string',
															description:
																"Manual CPA bid for the category. Bid must be greater than the reserve price associated for that category. Value is in micros and in the advertiser's currency. Returned as a string.",
														},
														targetCpaBidMicros: {
															type: 'string',
															description:
																"Target CPA bid for the category. Value is in micros and in the advertiser's currency. Returned as a string.",
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									travelCampaignSettings: {
										type: 'object',
										description: 'Settings for Travel campaign.',
										properties: {
											travelAccountId: {
												type: 'string',
												description:
													'Immutable. The Travel account ID associated with the Travel campaign. Returned as a string.',
											},
										},
										required: [],
									},
									demandGenCampaignSettings: {
										type: 'object',
										description: 'Settings for Demand Gen campaign.',
										properties: {
											upgradedTargeting: {
												type: 'boolean',
												description:
													'Immutable. Specifies whether this campaign uses upgraded targeting options. When this field is set to `true`, you can use location and language targeting at the ad group level as opposed to the standard campaign-level targeting. This field defaults to `true`, and can only be set when creating a campaign.',
											},
										},
										required: [],
									},
									videoCampaignSettings: {
										type: 'object',
										description: 'Settings for Video campaign.',
										properties: {
											videoAdSequence: {
												type: 'object',
												description:
													'Container for video ads sequencing definition.',
												properties: {
													steps: {
														type: 'array',
														description:
															'The list of sequence steps and data associated with them.',
														items: {
															type: 'object',
															properties: {
																videoAdSequenceStepId: {
																	type: 'string',
																	description:
																		'The ID of this sequence step. Returned as a string.',
																},
																assetId: {
																	type: 'string',
																	description:
																		'The ID of the Asset for this step. The asset must be type YOUTUBE_VIDEO. Returned as a string.',
																},
																adGroupType: {
																	type: 'string',
																	description:
																		'The ad group type. One of UNSPECIFIED, UNKNOWN, SEARCH_STANDARD, DISPLAY_STANDARD, SHOPPING_PRODUCT_ADS, HOTEL_ADS, SHOPPING_SMART_ADS, VIDEO_BUMPER, VIDEO_TRUE_VIEW_IN_STREAM, VIDEO_TRUE_VIEW_IN_DISPLAY, VIDEO_NON_SKIPPABLE_IN_STREAM, SEARCH_DYNAMIC_ADS, SHOPPING_COMPARISON_LISTING_ADS, PROMOTED_HOTEL_ADS, VIDEO_RESPONSIVE, VIDEO_EFFICIENT_REACH, SMART_CAMPAIGN_ADS, TRAVEL_ADS, YOUTUBE_AUDIO.',
																},
																previousStepId: {
																	type: 'string',
																	description:
																		'The ID of the previous step. This field is required for all steps except the first one. It must point to a step that appears in the step definition list before this step. Returned as a string.',
																},
																previousStepInteractionType: {
																	type: 'string',
																	description:
																		'The previous step interaction type. One of UNSPECIFIED, UNKNOWN, PAID_VIEW, SKIP, IMPRESSION, ENGAGED_IMPRESSION.',
																},
															},
															required: [],
														},
													},
													minimumDuration: {
														type: 'string',
														description:
															'The minimum duration. One of UNSPECIFIED, UNKNOWN, WEEK, MONTH.',
													},
												},
												required: [],
											},
											reservationAdCategorySelfDisclosure: {
												type: 'object',
												description:
													'Ad category self-disclosure for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.',
												properties: {
													gambling: {
														type: 'boolean',
														description:
															'The campaign is expected to contain gambling-related ads.',
													},
													alcohol: {
														type: 'boolean',
														description:
															'The campaign is expected to contain alcohol-related ads.',
													},
													politics: {
														type: 'boolean',
														description:
															'The campaign is expected to contain politics-related ads.',
													},
												},
												required: [],
											},
											bookingDetails: {
												type: 'object',
												description:
													'Output only. Booking information for campaigns with the FIXED_CPM or FIXED_SHARE_OF_VOICE bidding strategies.',
												properties: {
													status: {
														type: 'string',
														description:
															'Output only. The status of the booking. One of UNSPECIFIED, UNKNOWN, BOOKED, HELD, CAMPAIGN_ENDED, HOLD_EXPIRED, BOOKING_CANCELLED.',
													},
													holdExpirationDateTime: {
														type: 'string',
														description:
															'Output only. Time until which booked inventory will be held or has been held for this campaign. Available for status HELD and HOLD_EXPIRED. Format is "yyyy-MM-dd HH:mm:ss" in the customer\'s time zone.',
													},
													cancellationDateTime: {
														type: 'string',
														description:
															'Output only. Time when the booked inventory of this campaign will be cancelled or has been cancelled. Available for primary status NOT_ELIGIBLE if the campaign will be cancelled and for primary status reason BOOKING_CANCELLED. Format is "yyyy-MM-dd HH:mm:ss" in the customer\'s time zone.',
													},
												},
												required: [],
											},
											videoAdInventoryControl: {
												type: 'object',
												description:
													'Inventory control for video responsive ads in reach campaigns. Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.',
												properties: {
													allowInStream: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for in-stream video ads.',
													},
													allowInFeed: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for in-feed video ads.',
													},
													allowShorts: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used as shorts format.',
													},
													allowNonSkippableInStream: {
														type: 'boolean',
														description:
															'Determine if video responsive ads can be used for non-skippable in-stream ads. This is only available for campaigns that allow mixing of non-skippable with other formats (Video reach campaign with Target Frequency bidding strategy goal).',
													},
												},
												required: [],
											},
											videoAdFormatControl: {
												type: 'object',
												description:
													'Format-restricting control enabling usage of video responsive ads in format defined Video campaigns (for example, non-skippable). Union field `fluidityControl`: set only one of `videoAdInventoryControl`, `videoAdFormatControl`.',
												properties: {
													formatRestriction: {
														type: 'string',
														description:
															'The format restriction. One of UNSPECIFIED, UNKNOWN, NON_SKIPPABLE_IN_STREAM.',
													},
													nonSkippableInStreamRestrictions: {
														type: 'object',
														description:
															'Restrictions for non-skippable format.',
														properties: {
															minDuration: {
																type: 'string',
																description:
																	'The min duration. One of UNSPECIFIED, UNKNOWN, MIN_DURATION_FIVE_SECONDS, MIN_DURATION_SEVEN_SECONDS, MIN_DURATION_SIXTEEN_SECONDS, MIN_DURATION_THIRTY_ONE_SECONDS.',
															},
															maxDuration: {
																type: 'string',
																description:
																	'The max duration. One of UNSPECIFIED, UNKNOWN, MAX_DURATION_FIFTEEN_SECONDS, MAX_DURATION_THIRTY_SECONDS, MAX_DURATION_SIXTY_SECONDS.',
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
									pmaxCampaignSettings: {
										type: 'object',
										description: 'Settings for Performance Max campaign.',
										properties: {
											brandTargetingOverrides: {
												type: 'object',
												description:
													'Overrides of brand targeting for various ad types.',
												properties: {
													ignoreExclusionsForShoppingAds: {
														type: 'boolean',
														description:
															'If true, brand exclusions are ignored for Shopping ads.',
													},
												},
												required: [],
											},
											localServicesPmaxCampaignSettings: {
												type: 'object',
												description:
													'The Local Services Campaign related settings. Only updates are available for existing Local Services Pmax campaigns.',
												properties: {
													navigationalQueryLeadsEnabled: {
														type: 'boolean',
														description:
															'Whether to use navigational query filter.',
													},
													foundingYear: {
														type: 'string',
														description:
															'Founding year of the business. Returned as a string.',
													},
													countryCode: {
														type: 'string',
														description:
															'Immutable. Country code of the Local Services Ad. Set once during Ad Creation and used to determine verification requirements and validate location criterion selection; upper-case, two-letter codes as defined by ISO-3166.',
													},
													phoneNumbers: {
														type: 'array',
														description:
															'List of phone numbers associated with the provider.',
														items: {
															type: 'object',
															properties: {
																phoneNumber: {
																	type: 'string',
																	description:
																		'The phone number.',
																},
																countryCode: {
																	type: 'string',
																	description:
																		'Upper-case, two-letter codes as defined by ISO-3166.',
																},
																phoneNumberType: {
																	type: 'string',
																	description:
																		'The type of the phone number. One of UNSPECIFIED, UNKNOWN, DESTINATION_PHONE_NUMBER_FOR_ADS, DESTINATION_PHONE_NUMBER_FOR_SMS_ONLY, DESTINATION_PHONE_NUMBER_FOR_WHATSAPP_ONLY.',
																},
															},
															required: [],
														},
													},
												},
												required: [],
											},
											localServicesEnabled: {
												type: 'boolean',
												description:
													'Output only. Indicates whether the Performance Max campaign is a Local Services campaign.',
											},
										},
										required: [],
									},
									realTimeBiddingSetting: {
										type: 'object',
										description:
											'Settings for Real-Time Bidding, a feature only available for campaigns targeting the Ad Exchange network.',
										properties: {
											optIn: {
												type: 'boolean',
												description:
													'Whether the campaign is opted in to real-time bidding.',
											},
										},
										required: [],
									},
									networkSettings: {
										type: 'object',
										description: 'The network settings for the campaign.',
										properties: {
											targetGoogleSearch: {
												type: 'boolean',
												description:
													'Whether ads will be served with google.com search results.',
											},
											targetSearchNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on sites in the Google Search Partners Network (requires `targetGoogleSearch` to also be `true`).',
											},
											targetContentNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on specified placements in the Google Display Network. Placements are specified using the Placement criterion.',
											},
											targetPartnerSearchNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on the partner network. This is available only to some select partner accounts. Unless you have been instructed to use this field, it likely does not apply to your account. This does not control whether ads will be served on Google Search Partners Network; use `targetSearchNetwork` for that instead.',
											},
											targetYoutube: {
												type: 'boolean',
												description:
													'Whether ads will be served on YouTube.',
											},
											targetGoogleTvNetwork: {
												type: 'boolean',
												description:
													'Whether ads will be served on the Google TV network.',
											},
										},
										required: [],
									},
									hotelSetting: {
										type: 'object',
										description: 'The hotel setting for the campaign.',
										properties: {
											hotelCenterId: {
												type: 'string',
												description:
													'The linked Hotel Center account. Returned as a string.',
											},
											disableHotelSetting: {
												type: 'boolean',
												description:
													'Disable the optional hotel setting. This field is currently supported only for Demand Gen campaigns.',
											},
										},
										required: [],
									},
									dynamicSearchAdsSetting: {
										type: 'object',
										description:
											'The setting for controlling Dynamic Search Ads (DSA).',
										properties: {
											domainName: {
												type: 'string',
												description:
													'Required. The Internet domain name that this setting represents, for example, "google.com" or "www.google.com".',
											},
											languageCode: {
												type: 'string',
												description:
													'Required. The language code specifying the language of the domain, for example, "en".',
											},
											useSuppliedUrlsOnly: {
												type: 'boolean',
												description:
													'Whether the campaign uses advertiser supplied URLs exclusively.',
											},
										},
										required: [],
									},
									shoppingSetting: {
										type: 'object',
										description:
											'The setting for controlling Shopping campaigns.',
										properties: {
											merchantId: {
												type: 'string',
												description:
													'ID of the Merchant Center account. This field is required for create operations. This field is immutable for Shopping campaigns. Returned as a string.',
											},
											feedLabel: {
												type: 'string',
												description:
													'Feed label of products to include in the campaign. Valid feed labels may contain a maximum of 20 characters including uppercase letters, numbers, hyphens, and underscores. If you previously used the deprecated `salesCountry` in the two-letter country code (`XX`) format, the `feedLabel` field should be used instead. For more information see the [feed label](https://support.google.com/merchants/answer/12453549) support article.',
											},
											campaignPriority: {
												type: 'number',
												description:
													'Priority of the campaign. Campaigns with numerically higher priorities take precedence over those with lower priorities. This field is required for Shopping campaigns, with values between 0 and 2, inclusive.',
											},
											enableLocal: {
												type: 'boolean',
												description: 'Whether to include local products.',
											},
											useVehicleInventory: {
												type: 'boolean',
												description:
													'Immutable. Whether to target Vehicle Listing inventory. This field is no longer supported. Use Performance Max or Shopping campaigns with `listingType` to target Vehicle Listing inventory.',
											},
											advertisingPartnerIds: {
												type: 'array',
												description:
													'The list of Google Ads accounts IDs of advertising partners cooperating within the campaign. This feature is currently available only for accounts having an advertising partner link. Once set, the field is immutable. This feature is currently supported only for Performance Max, Shopping, Search and Demand Gen campaign types. Returned as a string.',
												items: {
													type: 'string',
													description: 'A single advertising partner id.',
												},
											},
											disableProductFeed: {
												type: 'boolean',
												description:
													'Disable the optional product feed. This field is currently supported only for Demand Gen campaigns. See https://support.google.com/google-ads/answer/13721750 to learn more about this feature.',
											},
											ignoreBrandExclusionInShoppingAds: {
												type: 'boolean',
												description:
													'If true, brand exclusions are ignored for Shopping ads. Only supported for Shopping campaigns.',
											},
										},
										required: [],
									},
									targetingSetting: {
										type: 'object',
										description: 'Setting for targeting related features.',
										properties: {
											targetRestrictions: {
												type: 'array',
												description:
													'The per-targeting-dimension setting to restrict the reach of your campaign or ad group.',
												items: {
													type: 'object',
													properties: {
														targetingDimension: {
															type: 'string',
															description:
																'The targeting dimension that these settings apply to. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.',
														},
														bidOnly: {
															type: 'boolean',
															description:
																'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
														},
													},
													required: [],
												},
											},
											targetRestrictionOperations: {
												type: 'array',
												description:
													'The list of operations changing the target restrictions. Adding a target restriction with a targeting dimension that already exists causes the existing target restriction to be replaced with the new value.',
												items: {
													type: 'object',
													properties: {
														operator: {
															type: 'string',
															description:
																'Type of list operation to perform. One of UNSPECIFIED, UNKNOWN, ADD, REMOVE.',
														},
														value: {
															type: 'object',
															description:
																'The target restriction being added to or removed from the list.',
															properties: {
																targetingDimension: {
																	type: 'string',
																	description:
																		'The targeting dimension that these settings apply to. One of UNSPECIFIED, UNKNOWN, KEYWORD, AUDIENCE, TOPIC, GENDER, AGE_RANGE, PLACEMENT, PARENTAL_STATUS, INCOME_RANGE.',
																},
																bidOnly: {
																	type: 'boolean',
																	description:
																		'Indicates whether to restrict your ads to show only for the criteria you have selected for this targetingDimension, or to target all values for this targetingDimension and show ads based on your targeting in other TargetingDimensions. A value of `true` means that these criteria will only apply bid modifiers, and not affect targeting. A value of `false` means that these criteria will restrict targeting as well as applying bid modifiers.',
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
									audienceSetting: {
										type: 'object',
										description:
											'Immutable. Setting for audience related features.',
										properties: {
											useAudienceGrouped: {
												type: 'boolean',
												description:
													'Immutable. If true, this campaign uses an Audience resource for audience targeting. If false, this campaign may use audience segment criteria instead.',
											},
										},
										required: [],
									},
									geoTargetTypeSetting: {
										type: 'object',
										description: 'The setting for ads geotargeting.',
										properties: {
											positiveGeoTargetType: {
												type: 'string',
												description:
													'The positive geo target type. One of UNSPECIFIED, UNKNOWN, PRESENCE_OR_INTEREST, SEARCH_INTEREST, PRESENCE.',
											},
											negativeGeoTargetType: {
												type: 'string',
												description:
													'The negative geo target type. One of UNSPECIFIED, UNKNOWN, PRESENCE_OR_INTEREST, PRESENCE.',
											},
										},
										required: [],
									},
									localCampaignSetting: {
										type: 'object',
										description: 'The setting for local campaign.',
										properties: {
											locationSourceType: {
												type: 'string',
												description:
													'The location source type for this local campaign. One of UNSPECIFIED, UNKNOWN, GOOGLE_MY_BUSINESS, AFFILIATE.',
											},
										},
										required: [],
									},
									appCampaignSetting: {
										type: 'object',
										description: 'The setting related to App Campaign.',
										properties: {
											biddingStrategyGoalType: {
												type: 'string',
												description:
													'The bidding strategy goal type. One of UNSPECIFIED, UNKNOWN, OPTIMIZE_INSTALLS_TARGET_INSTALL_COST, OPTIMIZE_IN_APP_CONVERSIONS_TARGET_INSTALL_COST, OPTIMIZE_IN_APP_CONVERSIONS_TARGET_CONVERSION_COST, OPTIMIZE_RETURN_ON_ADVERTISING_SPEND, OPTIMIZE_PRE_REGISTRATION_CONVERSION_VOLUME, OPTIMIZE_INSTALLS_WITHOUT_TARGET_INSTALL_COST, OPTIMIZE_IN_APP_CONVERSIONS_WITHOUT_TARGET_CPA, OPTIMIZE_TOTAL_VALUE_WITHOUT_TARGET_ROAS.',
											},
											appId: {
												type: 'string',
												description:
													'Immutable. A string that uniquely identifies a mobile application.',
											},
											appStore: {
												type: 'string',
												description:
													'Immutable. The application store that distributes this specific app. One of UNSPECIFIED, UNKNOWN, APPLE_APP_STORE, GOOGLE_APP_STORE.',
											},
										},
										required: [],
									},
									labels: {
										type: 'array',
										description:
											'Output only. The resource names of labels attached to this campaign.',
										items: { type: 'string', description: 'A single label.' },
									},
									experimentType: {
										type: 'string',
										description:
											'The experiment type. One of UNSPECIFIED, UNKNOWN, BASE, DRAFT, EXPERIMENT.',
									},
									baseCampaign: {
										type: 'string',
										description:
											'Output only. The resource name of the base campaign of a draft or experiment campaign. For base campaigns, this is equal to `resourceName`. This field is read-only.',
									},
									campaignBudget: {
										type: 'string',
										description:
											'The resource name of the campaign budget of the campaign.',
									},
									biddingStrategyType: {
										type: 'string',
										description:
											'Output only. The type of bidding strategy. A bidding strategy can be created by setting either the bidding scheme to create a standard bidding strategy or the `biddingStrategy` field to create a portfolio bidding strategy. This field is read-only. One of UNSPECIFIED, UNKNOWN, COMMISSION, ENHANCED_CPC, FIXED_CPM, FIXED_SHARE_OF_VOICE, INVALID, MANUAL_CPA, MANUAL_CPC, MANUAL_CPM, MANUAL_CPV, MAXIMIZE_CONVERSIONS, MAXIMIZE_CONVERSION_VALUE, PAGE_ONE_PROMOTED, PERCENT_CPC, TARGET_CPA, TARGET_CPC, TARGET_CPM, TARGET_CPV, TARGET_IMPRESSION_SHARE, TARGET_OUTRANK_SHARE, TARGET_ROAS, TARGET_SPEND.',
									},
									accessibleBiddingStrategy: {
										type: 'string',
										description:
											"Output only. Resource name of AccessibleBiddingStrategy, a read-only view of the unrestricted attributes of the attached portfolio bidding strategy identified by 'biddingStrategy'. Empty, if the campaign does not use a portfolio strategy. Unrestricted strategy attributes are available to all customers with whom the strategy is shared and are read from the AccessibleBiddingStrategy resource. In contrast, restricted attributes are only available to the owner customer of the strategy and their managers. Restricted attributes can only be read from the BiddingStrategy resource.",
									},
									campaignGroup: {
										type: 'string',
										description:
											'The resource name of the campaign group that this campaign belongs to.',
									},
									startDateTime: {
										type: 'string',
										description:
											'The date and time when campaign started in serving. The timestamp is in the customer\'s time zone and in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 00:00:00 for daily granularity, time granularity is only supported for some campaign types.',
									},
									endDateTime: {
										type: 'string',
										description:
											'The last day and time of the campaign in serving customer\'s timezone in "yyyy-MM-dd HH:mm:ss" format. Set the time component to 23:59:59 for daily granularity, time granularity is only supported for some campaign types. On create, defaults to running indefinitely. To set an existing campaign to run indefinitely, clear this field.',
									},
									finalUrlSuffix: {
										type: 'string',
										description:
											'Suffix used to append query parameters to landing pages that are served with parallel tracking. Format: key=value pairs joined with &, for example utm_source=google&utm_medium=cpc.',
									},
									frequencyCaps: {
										type: 'array',
										description:
											"A list that limits how often each user will see this campaign's ads.",
										items: {
											type: 'object',
											properties: {
												key: {
													type: 'object',
													description:
														'The key of a particular frequency cap. There can be no more than one frequency cap with the same key.',
													properties: {
														level: {
															type: 'string',
															description:
																'The level on which the cap is to be applied (for example, ad group ad, ad group). The cap is applied to all the entities of this level. One of UNSPECIFIED, UNKNOWN, AD_GROUP_AD, AD_GROUP, CAMPAIGN.',
														},
														eventType: {
															type: 'string',
															description:
																'The type of event that the cap applies to (for example, impression). One of UNSPECIFIED, UNKNOWN, IMPRESSION, VIDEO_VIEW.',
														},
														timeUnit: {
															type: 'string',
															description:
																'Unit of time the cap is defined at (for example, day, week). One of UNSPECIFIED, UNKNOWN, DAY, WEEK, MONTH.',
														},
														timeLength: {
															type: 'number',
															description:
																'Number of time units the cap lasts.',
														},
													},
													required: [],
												},
												cap: {
													type: 'number',
													description:
														'Maximum number of events allowed during the time range by this cap.',
												},
											},
											required: [],
										},
									},
									vanityPharma: {
										type: 'object',
										description:
											'Describes how unbranded pharma ads will be displayed.',
										properties: {
											vanityPharmaDisplayUrlMode: {
												type: 'string',
												description:
													'The vanity pharma display url mode. One of UNSPECIFIED, UNKNOWN, MANUFACTURER_WEBSITE_URL, WEBSITE_DESCRIPTION.',
											},
											vanityPharmaText: {
												type: 'string',
												description:
													'The text that will be displayed in display URL of the text ad when website description is the selected display mode for vanity pharma URLs. One of UNSPECIFIED, UNKNOWN, PRESCRIPTION_TREATMENT_WEBSITE_EN, PRESCRIPTION_TREATMENT_WEBSITE_ES, PRESCRIPTION_DEVICE_WEBSITE_EN, PRESCRIPTION_DEVICE_WEBSITE_ES, MEDICAL_DEVICE_WEBSITE_EN, MEDICAL_DEVICE_WEBSITE_ES, PREVENTATIVE_TREATMENT_WEBSITE_EN, PREVENTATIVE_TREATMENT_WEBSITE_ES, PRESCRIPTION_CONTRACEPTION_WEBSITE_EN, PRESCRIPTION_CONTRACEPTION_WEBSITE_ES, PRESCRIPTION_VACCINE_WEBSITE_EN, PRESCRIPTION_VACCINE_WEBSITE_ES.',
											},
										},
										required: [],
									},
									selectiveOptimization: {
										type: 'object',
										description:
											'Selective optimization setting for this campaign, which includes a set of conversion actions to optimize this campaign towards. This feature only applies to app campaigns that use MULTI_CHANNEL as AdvertisingChannelType and APP_CAMPAIGN or APP_CAMPAIGN_FOR_ENGAGEMENT as AdvertisingChannelSubType.',
										properties: {
											conversionActions: {
												type: 'array',
												description:
													'The selected set of resource names for conversion actions for optimizing this campaign.',
												items: {
													type: 'string',
													description: 'A single conversion action.',
												},
											},
										},
										required: [],
									},
									optimizationGoalSetting: {
										type: 'object',
										description:
											'Optimization goal setting for this campaign, which includes a set of optimization goal types.',
										properties: {
											optimizationGoalTypes: {
												type: 'array',
												description: 'The list of optimization goal types.',
												items: {
													type: 'string',
													description:
														'One value. One of UNSPECIFIED, UNKNOWN, CALL_CLICKS, DRIVING_DIRECTIONS, APP_PRE_REGISTRATION.',
												},
											},
										},
										required: [],
									},
									trackingSetting: {
										type: 'object',
										description:
											'Output only. Campaign-level settings for tracking information.',
										properties: {
											trackingUrl: {
												type: 'string',
												description:
													'Output only. The url used for dynamic tracking.',
											},
										},
										required: [],
									},
									paymentMode: {
										type: 'string',
										description:
											'Payment mode for the campaign. One of UNSPECIFIED, UNKNOWN, CLICKS, CONVERSION_VALUE, CONVERSIONS, GUEST_STAY.',
									},
									optimizationScore: {
										type: 'number',
										description:
											'Output only. Optimization score of the campaign. Optimization score is an estimate of how well a campaign is set to perform. It ranges from 0% (0.0) to 100% (1.0), with 100% indicating that the campaign is performing at full potential. This field is null for unscored campaigns. See "About optimization score" at https://support.google.com/google-ads/answer/9061546. This field is read-only.',
									},
									excludedParentAssetFieldTypes: {
										type: 'array',
										description:
											'The asset field types that should be excluded from this campaign. Asset links with these field types will not be inherited by this campaign from the upper level.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, HEADLINE, DESCRIPTION, MANDATORY_AD_TEXT, MARKETING_IMAGE, MEDIA_BUNDLE, YOUTUBE_VIDEO, BOOK_ON_GOOGLE, LEAD_FORM, PROMOTION, CALLOUT, STRUCTURED_SNIPPET, SITELINK, MOBILE_APP, HOTEL_CALLOUT, CALL, PRICE, LONG_HEADLINE, BUSINESS_NAME, SQUARE_MARKETING_IMAGE, PORTRAIT_MARKETING_IMAGE, LOGO, LANDSCAPE_LOGO, VIDEO, CALL_TO_ACTION_SELECTION, AD_IMAGE, BUSINESS_LOGO, HOTEL_PROPERTY, DEMAND_GEN_CAROUSEL_CARD, BUSINESS_MESSAGE, TALL_PORTRAIT_MARKETING_IMAGE, RELATED_YOUTUBE_VIDEOS, LANDING_PAGE_PREVIEW, LONG_DESCRIPTION, CALL_TO_ACTION, CLASSIC_DISPLAY_IMAGE, TEXT_DISCLAIMER.',
										},
									},
									excludedParentAssetSetTypes: {
										type: 'array',
										description:
											'The asset set types that should be excluded from this campaign. Asset set links with these types will not be inherited by this campaign from the upper level. Location group types (GMB_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, and STATIC_LOCATION_GROUP) are child types of LOCATION_SYNC. Therefore, if LOCATION_SYNC is set for this field, all location group asset sets are not allowed to be linked to this campaign, and all Location Extension (LE) and Affiliate Location Extensions (ALE) will not be served under this campaign. Only LOCATION_SYNC is currently supported.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, PAGE_FEED, DYNAMIC_EDUCATION, MERCHANT_CENTER_FEED, DYNAMIC_REAL_ESTATE, DYNAMIC_CUSTOM, DYNAMIC_HOTELS_AND_RENTALS, DYNAMIC_FLIGHTS, DYNAMIC_TRAVEL, DYNAMIC_LOCAL, DYNAMIC_JOBS, LOCATION_SYNC, BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, STATIC_LOCATION_GROUP, HOTEL_PROPERTY, TRAVEL_FEED.',
										},
									},
									performanceMaxUpgrade: {
										type: 'object',
										description:
											'Output only. Information about campaigns being upgraded to Performance Max.',
										properties: {
											performanceMaxCampaign: {
												type: 'string',
												description:
													'Output only. The resource name of the Performance Max campaign the campaign is upgraded to.',
											},
											preUpgradeCampaign: {
												type: 'string',
												description:
													'Output only. The resource name of the legacy campaign upgraded to Performance Max.',
											},
											status: {
												type: 'string',
												description:
													'The status. One of UNSPECIFIED, UNKNOWN, UPGRADE_IN_PROGRESS, UPGRADE_COMPLETE, UPGRADE_FAILED, UPGRADE_ELIGIBLE.',
											},
										},
										required: [],
									},
									hotelPropertyAssetSet: {
										type: 'string',
										description:
											'Immutable. The resource name for a set of hotel properties for Performance Max for travel goals campaigns.',
									},
									listingType: {
										type: 'string',
										description:
											'Immutable. Listing type of ads served for this campaign. Field is restricted for usage with Performance Max and Shopping campaigns. One of UNSPECIFIED, UNKNOWN, VEHICLES.',
									},
									assetAutomationSettings: {
										type: 'array',
										description:
											'Contains the opt-in/out status of each AssetAutomationType. See documentation of each asset automation type enum for default opt in/out behavior.',
										items: {
											type: 'object',
											properties: {
												assetAutomationType: {
													type: 'string',
													description:
														'The asset automation type. One of UNSPECIFIED, UNKNOWN, TEXT_ASSET_AUTOMATION, GENERATE_VERTICAL_YOUTUBE_VIDEOS, GENERATE_SHORTER_YOUTUBE_VIDEOS, GENERATE_LANDING_PAGE_PREVIEW, GENERATE_LANDING_PAGE_TEXT, GENERATE_ENHANCED_YOUTUBE_VIDEOS, GENERATE_IMAGE_ENHANCEMENT, GENERATE_IMAGE_EXTRACTION, GENERATE_DESIGN_VERSIONS_FOR_IMAGES, FINAL_URL_EXPANSION_TEXT_ASSET_AUTOMATION, GENERATE_VIDEOS_FROM_OTHER_ASSETS, GENERATE_ANIMATED_IMAGES_FROM_OTHER_ASSETS, AUTOMATED_VIDEO_CRAWL.',
												},
												assetAutomationStatus: {
													type: 'string',
													description:
														'The asset automation status. One of UNSPECIFIED, UNKNOWN, OPTED_IN, OPTED_OUT.',
												},
												automatedVideoCrawlSetting: {
													type: 'object',
													description:
														'Settings for automated video crawling.',
													properties: {
														automatedVideoCrawlInfos: {
															type: 'array',
															description:
																'The list of info to be included for crawling.',
															items: {
																type: 'object',
																properties: {
																	url: {
																		type: 'string',
																		description:
																			'The URL to be included for crawling.',
																	},
																	sourcePlatform: {
																		type: 'string',
																		description:
																			'The source platform. One of UNSPECIFIED, UNKNOWN, LANDING_PAGE, SOCIAL, YOUTUBE.',
																	},
																	enabled: {
																		type: 'boolean',
																		description:
																			'Whether the user has checked this source and opted in for automated video crawling.',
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
									keywordMatchType: {
										type: 'string',
										description:
											'The keyword match type. One of UNSPECIFIED, UNKNOWN, BROAD.',
									},
									brandGuidelinesEnabled: {
										type: 'boolean',
										description:
											'Immutable. Whether Brand Guidelines are enabled for this Campaign. Only applicable to Performance Max campaigns. If enabled, business name and logo assets must be linked as CampaignAssets instead of AssetGroupAssets. Writable only at campaign creation. Set to true to enable Brand Guidelines when creating a new Performance Max campaign. Immutable after creation. This field cannot be modified using standard update operations after the campaign has been created. For existing campaigns: To enable Brand Guidelines on a campaign after it has been created, use the CampaignService.EnablePMaxBrandGuidelines method, which is a separate operation. It is not possible to disable Brand Guidelines for an existing campaign. Incompatible with Travel Goals: This feature is not supported for Performance Max campaigns with Travel Goals. Attempting to set this field to true for a Travel Goals campaign will result in an error.',
									},
									brandGuidelines: {
										type: 'object',
										description:
											'These settings control how your brand appears in automatically generated assets and formats within this campaign. Note: These settings can only be used for Performance Max campaigns that have Brand Guidelines enabled.',
										properties: {
											mainColor: {
												type: 'string',
												description:
													'The main brand color, entered as a hex code (e.g., #00ff00). You must provide the mainColor if you provide an accentColor.',
											},
											accentColor: {
												type: 'string',
												description:
													'The accent brand color, entered as a hex code (e.g., #00ff00). You must provide the accentColor if you provide a mainColor.',
											},
											predefinedFontFamily: {
												type: 'string',
												description:
													"The brand's font family. Must be one of the following Google Fonts (case sensitive): Open Sans, Roboto, Montserrat, Poppins, Lato, Oswald, Playfair Display, Roboto Slab.",
											},
										},
										required: [],
									},
									textGuidelines: {
										type: 'object',
										description:
											'Settings to control automatically generated text assets. Only available in Performance Max and Search campaigns (Brand Guidelines does not need to be enabled).',
										properties: {
											termExclusions: {
												type: 'array',
												description:
													'Exact words or phrases that will be excluded from generated text assets. At most 25 exclusions may be provided. Valid exclusions may contain a maximum of 30 characters.',
												items: {
													type: 'string',
													description: 'A single term exclusion.',
												},
											},
											messagingRestrictions: {
												type: 'array',
												description:
													'Freeform instructions that will be used to guide text asset generation using LLM inference. At most 40 restrictions may be provided.',
												items: {
													type: 'object',
													properties: {
														restrictionText: {
															type: 'string',
															description:
																'Freeform instructions to guide text asset generation using LLM inference. Valid instructions may contain a maximum of 300 characters.',
														},
														restrictionType: {
															type: 'string',
															description:
																'The restriction type. One of UNSPECIFIED, UNKNOWN, RESTRICTION_BASED_EXCLUSION.',
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									thirdPartyIntegrationPartners: {
										type: 'object',
										description: 'Third-Party integration partners.',
										properties: {
											viewabilityIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for YouTube viewability verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														viewabilityIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for YouTube viewability verification. One of UNSPECIFIED, UNKNOWN, DOUBLE_VERIFY, INTEGRAL_AD_SCIENCE, ZEFR.',
														},
														viewabilityIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube viewability verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											brandLiftIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for Brand Lift verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														brandLiftIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for Brand Lift verification. One of UNSPECIFIED, UNKNOWN, KANTAR_MILLWARD_BROWN, DYNATA, INTAGE, MACROMILL.',
														},
														brandLiftIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube Brand Lift verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											brandSafetyIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for brand safety verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														brandSafetyIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for brand safety verification. One of UNSPECIFIED, UNKNOWN, DOUBLE_VERIFY, INTEGRAL_AD_SCIENCE, ZEFR.',
														},
														brandSafetyIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube brand safety verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
													},
													required: [],
												},
											},
											reachIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for reach verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														reachIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for reach verification. One of UNSPECIFIED, UNKNOWN, NIELSEN, COMSCORE, KANTAR_MILLWARD_BROWN, VIDEO_RESEARCH, GEMIUS, MEDIA_SCOPE, AUDIENCE_PROJECT, VIDEO_AMP, ISPOT_TV.',
														},
														reachIntegrationPartnerData: {
															type: 'object',
															description:
																'Third party partner data for YouTube Reach verification. This is optional metadata for partners to join or attach data to Ads campaigns.',
															properties: {
																clientId: {
																	type: 'string',
																	description:
																		'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																},
																thirdPartyPlacementId: {
																	type: 'string',
																	description:
																		'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
																},
															},
															required: [],
														},
														shareCost: {
															type: 'boolean',
															description:
																'If true, then cost data will be shared with this vendor.',
														},
													},
													required: [],
												},
											},
											conversionAttributionIntegrationPartners: {
												type: 'array',
												description:
													'Third party integration partners for YouTube conversion attribution verification for this Campaign.',
												items: {
													type: 'object',
													properties: {
														conversionAttributionIntegrationPartner: {
															type: 'string',
															description:
																'Allowed third party integration partners for YouTube conversion attribution verification. One of UNSPECIFIED, UNKNOWN, TRANSUNION.',
														},
														conversionAttributionIntegrationPartnerData:
															{
																type: 'object',
																description:
																	'Third party partner data for YouTube conversion attribution verification.',
																properties: {
																	clientId: {
																		type: 'string',
																		description:
																			'The client ID that allows the measurement partner to join multiple campaigns for a particular advertiser.',
																	},
																	thirdPartyPlacementId: {
																		type: 'string',
																		description:
																			'The third party placement ID that maps the measurement partner data with a campaign (or a group of related campaigns) specific data.',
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
									aiMaxSetting: {
										type: 'object',
										description:
											'Settings for AI Max in Search and Shopping campaigns.',
										properties: {
											enableAiMax: {
												type: 'boolean',
												description:
													'Controls whether or not AI Max features are served for this campaign. Individual AI Max features are enabled or disabled by their respective settings. But if enableAiMax is set to false or cleared, then no AI Max features will serve for this campaign, regardless of the other settings. Supported in Search and Shopping campaigns. For Search campaigns, Search Term Matching is enabled by default when AI Max is enabled, and can be disabled at the ad group level. For Shopping campaigns, Text customization is always enabled when AI Max is enabled.',
											},
											bundlingRequired: {
												type: 'string',
												description:
													'Output only. Search campaigns only. Indicates whether a campaign has adopted AI Max before, and is required to have AI Max enabled to adopt campaign-level text asset automation and brand list targeting in all API versions. One of UNSPECIFIED, UNKNOWN, NOT_REQUIRED, REQUIRED.',
											},
										},
										required: [],
									},
									containsEuPoliticalAdvertising: {
										type: 'string',
										description:
											'The contains eu political advertising. One of UNSPECIFIED, UNKNOWN, CONTAINS_EU_POLITICAL_ADVERTISING, DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING.',
									},
									feedTypes: {
										type: 'array',
										description:
											'Output only. Types of feeds that are attached directly to this campaign.',
										items: {
											type: 'string',
											description:
												'One value. One of UNSPECIFIED, UNKNOWN, PAGE_FEED, DYNAMIC_EDUCATION, MERCHANT_CENTER_FEED, DYNAMIC_REAL_ESTATE, DYNAMIC_CUSTOM, DYNAMIC_HOTELS_AND_RENTALS, DYNAMIC_FLIGHTS, DYNAMIC_TRAVEL, DYNAMIC_LOCAL, DYNAMIC_JOBS, LOCATION_SYNC, BUSINESS_PROFILE_DYNAMIC_LOCATION_GROUP, CHAIN_DYNAMIC_LOCATION_GROUP, STATIC_LOCATION_GROUP, HOTEL_PROPERTY, TRAVEL_FEED.',
										},
									},
									viewThroughConversionOptimizationEnabled: {
										type: 'boolean',
										description:
											'Whether VTC (View-through Conversion) optimization is enabled for this campaign. Only allowed for certain Demand Gen and App Campaigns.',
									},
									missingEuPoliticalAdvertisingDeclaration: {
										type: 'boolean',
										description:
											'Output only. Indicates whether this campaign is missing a declaration about whether it contains political advertising targeted towards the EU and is ineligible for any exemptions. If this field is true, use the containsEuPoliticalAdvertising field to add the required declaration. This field is read-only.',
									},
									acaMigrationDateTime: {
										type: 'string',
										description:
											'Output only. The timestamp when the ACA campaign was migrated to AI Max. The timestamp is in the customer\'s timezone and in "yyyy-MM-dd HH:mm:ss" format.',
									},
									broadMatchMigrationDateTime: {
										type: 'string',
										description:
											'Output only. The timestamp when the Broad Match campaign was migrated to AI Max. The timestamp is in the customer\'s timezone and in "yyyy-MM-dd HH:mm:ss" format.',
									},
									biddingStrategy: {
										type: 'string',
										description:
											'The resource name of the portfolio bidding strategy used by the campaign. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
									},
									commission: {
										type: 'object',
										description:
											'Commission is an automatic bidding strategy in which the advertiser pays a certain portion of the conversion value. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											commissionRateMicros: {
												type: 'string',
												description:
													'Commission rate defines the portion of the conversion value that the advertiser will be billed. A commission rate of x should be passed into this field as (x * 1,000,000). For example, 106,000 represents a commission rate of 0.106 (10.6%). Returned as a string.',
											},
										},
										required: [],
									},
									manualCpc: {
										type: 'object',
										description:
											'Standard Manual CPC bidding strategy. Manual click-based bidding where user pays per click. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											enhancedCpcEnabled: {
												type: 'boolean',
												description:
													'Whether bids are to be enhanced based on conversion optimizer data.',
											},
										},
										required: [],
									},
									maximizeConversions: {
										type: 'object',
										description:
											'The maximize conversions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'string',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.',
											},
											cpcBidFloorMicros: {
												type: 'string',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.',
											},
											targetCpaMicros: {
												type: 'string',
												description:
													"The target cost-per-action (CPA) option. This is the average amount that you would like to spend per conversion action specified in micro units of the bidding strategy's currency. If set, the bid strategy will get as many conversions as possible at or below the target cost-per-action. If the target CPA is not set, the bid strategy will aim to achieve the lowest possible CPA given the budget. Returned as a string.",
											},
										},
										required: [],
									},
									maximizeConversionValue: {
										type: 'object',
										description:
											'Standard Maximize Conversion Value bidding strategy that automatically sets bids to maximize revenue while spending your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetRoas: {
												type: 'number',
												description:
													'The target return on ad spend (ROAS) option. If set, the bid strategy will maximize revenue while averaging the target return on ad spend. If the target ROAS is high, the bid strategy may not be able to spend the full budget. If the target ROAS is not set, the bid strategy will aim to achieve the highest possible ROAS for the budget.',
											},
											cpcBidCeilingMicros: {
												type: 'string',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.',
											},
											cpcBidFloorMicros: {
												type: 'string',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Mutable for portfolio bidding strategies only. Note that for Google Ads Search campaigns, bid limits are not supported and are disregarded by the bidding system. Returned as a string.',
											},
											targetRoasTolerancePercentMillis: {
												type: 'string',
												description:
													'The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. Returned as a string.',
											},
										},
										required: [],
									},
									targetCpa: {
										type: 'object',
										description:
											'Standard Target CPA bidding strategy that automatically sets bids to help get as many conversions as possible at the target cost-per-acquisition (CPA) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetCpaMicros: {
												type: 'string',
												description:
													'Average CPA target. This target should be greater than or equal to minimum billable unit based on the currency for the account. Returned as a string.',
											},
											cpcBidCeilingMicros: {
												type: 'string',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.',
											},
											cpcBidFloorMicros: {
												type: 'string',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.',
											},
										},
										required: [],
									},
									targetImpressionShare: {
										type: 'object',
										description:
											'Target Impression Share bidding strategy. An automated bidding strategy that sets bids to achieve a chosen percentage of impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											location: {
												type: 'string',
												description:
													'The location. One of UNSPECIFIED, UNKNOWN, ANYWHERE_ON_PAGE, TOP_OF_PAGE, ABSOLUTE_TOP_OF_PAGE.',
											},
											locationFractionMicros: {
												type: 'string',
												description:
													'The chosen fraction of ads to be shown in the targeted location in micros. For example, 1% equals 10,000. Returned as a string.',
											},
											cpcBidCeilingMicros: {
												type: 'string',
												description:
													'The highest CPC bid the automated bidding system is permitted to specify. This is a required field entered by the advertiser that sets the ceiling and specified in local micros. Returned as a string.',
											},
										},
										required: [],
									},
									targetRoas: {
										type: 'object',
										description:
											'Standard Target ROAS bidding strategy that automatically maximizes revenue while averaging a specific target return on ad spend (ROAS). Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetRoas: {
												type: 'number',
												description:
													'Required. The chosen revenue (based on conversion data) per unit of spend. Value must be between 0.01 and 1000.0, inclusive.',
											},
											cpcBidCeilingMicros: {
												type: 'string',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.',
											},
											cpcBidFloorMicros: {
												type: 'string',
												description:
													'Minimum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. This should only be set for portfolio bid strategies. Returned as a string.',
											},
											targetRoasTolerancePercentMillis: {
												type: 'string',
												description:
													'The percent of ROAS(return on advertising spend) degradation tolerance allowed to increase traffic diversity and conversion volume, specified in millis (for example, 10,000 = 10%). A value of 10,000 means that the advertiser can expect ROAS degradation of up to 10% of the specified target ROAS. This field is only mutable for portfolio bidding strategies. Returned as a string.',
											},
										},
										required: [],
									},
									targetSpend: {
										type: 'object',
										description:
											'Standard Target Spend bidding strategy that automatically sets your bids to help get as many clicks as possible within your budget. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetSpendMicros: {
												type: 'string',
												description:
													'Deprecated: The spend target under which to maximize clicks. A TargetSpend bidder will attempt to spend the smaller of this value or the natural throttling spend amount. If not specified, the budget is used as the spend target. This field is deprecated and should no longer be used. See https://ads-developers.googleblog.com/2020/05/reminder-about-sunset-creation-of.html for details. Returned as a string.',
											},
											cpcBidCeilingMicros: {
												type: 'string',
												description:
													'Maximum bid limit that can be set by the bid strategy. The limit applies to all keywords managed by the strategy. Returned as a string.',
											},
										},
										required: [],
									},
									percentCpc: {
										type: 'object',
										description:
											'Standard Percent Cpc bidding strategy where bids are a fraction of the advertised price for some good or service. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											cpcBidCeilingMicros: {
												type: 'string',
												description:
													'Maximum bid limit that can be set by the bid strategy. This is an optional field entered by the advertiser and specified in local micros. Note: A zero value is interpreted in the same way as having bidCeiling undefined. Returned as a string.',
											},
											enhancedCpcEnabled: {
												type: 'boolean',
												description:
													'Adjusts the bid for each auction upward or downward, depending on the likelihood of a conversion. Individual bids may exceed cpcBidCeilingMicros, but the average bid amount for a campaign should not.',
											},
										},
										required: [],
									},
									targetCpm: {
										type: 'object',
										description:
											'A bidding strategy that automatically optimizes cost per thousand impressions. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetFrequencyGoal: {
												type: 'object',
												description:
													'Target Frequency bidding goal details.',
												properties: {
													targetCount: {
														type: 'string',
														description:
															'Target Frequency count representing how many times you want to reach a single user. Returned as a string.',
													},
													timeUnit: {
														type: 'string',
														description:
															'The time unit. One of UNSPECIFIED, UNKNOWN, WEEKLY, MONTHLY.',
													},
												},
												required: [],
											},
										},
										required: [],
									},
									fixedCpm: {
										type: 'object',
										description:
											'A manual bidding strategy with a fixed CPM. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											goal: {
												type: 'string',
												description:
													'Fixed CPM bidding goal. Determines the exact bidding optimization parameters. One of UNSPECIFIED, UNKNOWN, REACH, TARGET_FREQUENCY.',
											},
											targetFrequencyInfo: {
												type: 'object',
												description:
													'Target frequency bidding goal details.',
												properties: {
													targetCount: {
														type: 'string',
														description:
															'Target frequency count represents the number of times an advertiser wants to show the ad to target a single user. Returned as a string.',
													},
													timeUnit: {
														type: 'string',
														description:
															'The time unit. One of UNSPECIFIED, UNKNOWN, MONTHLY.',
													},
												},
												required: [],
											},
										},
										required: [],
									},
									targetCpc: {
										type: 'object',
										description:
											'An automated bidding strategy that sets bids to help get as many clicks as possible at the target cost-per-click (CPC) you set. Union field `campaignBiddingStrategy`: set only one of `biddingStrategy`, `commission`, `manualCpa`, `manualCpc`, `manualCpm`, `manualCpv`, `maximizeConversions`, `maximizeConversionValue`, `targetCpa`, `targetImpressionShare`, `targetRoas`, `targetSpend`, `percentCpc`, `targetCpm`, `fixedCpm`, `targetCpv`, `targetCpc`.',
										properties: {
											targetCpcMicros: {
												type: 'string',
												description:
													'Average CPC target. This target should be greater than or equal to minimum billable unit based on the currency for the account. Returned as a string.',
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
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateCampaignSharedSets',
		label: 'Mutate campaign shared sets',
		description:
			'Attaches shared sets (negative keyword or placement exclusion lists) to campaigns, or detaches them.',
		context:
			'---\nname: mutateCampaignSharedSets\ndescription: Attaches shared sets (negative keyword or placement exclusion lists) to campaigns, or detaches them.\n---\n\nCalls `CampaignSharedSetService.MutateCampaignSharedSets` (`POST /customers/{customerId}/campaignSharedSets:mutate`).\nA campaign shared set is the link between a campaign and a shared set. One request carries one or more operations;\neach operation sets exactly one of `create` or `remove`. There is no `update`: the link is immutable.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens.\n- `operations`: each operation object sets exactly one of `create` or `remove`.\n  - `create`: `campaign` (`customers/{customerId}/campaigns/{campaignId}`) and `sharedSet`\n    (`customers/{customerId}/sharedSets/{sharedSetId}`). `status` is output-only and omitted. The shared set may\n    belong to a manager account of this customer.\n  - `remove`: the resource name `customers/{customerId}/campaignSharedSets/{campaignId}~{sharedSetId}`.\n- `partialFailure`, `validateOnly`: as in the other mutate endpoints of this app.\n- `responseContentType`: `MUTABLE_RESOURCE` returns the link in `results[].campaignSharedSet`.\n\n## Output\n\n`results` has one entry per operation with the `resourceName` of the link (`{campaignId}~{sharedSetId}` is the last\npath segment) and, with `MUTABLE_RESOURCE`, the `campaignSharedSet` object. Shared sets themselves are listed with a\nGAQL query (`SELECT shared_set.id, shared_set.name, shared_set.type FROM shared_set`) through the Google Ads Reports\napp\'s search or searchStream endpoint, which run on the same connection.\n\n## Example\n\nAttach a negative keyword list to a campaign:\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    {\n      "create": {\n        "campaign": "customers/1234567890/campaigns/111",\n        "sharedSet": "customers/1234567890/sharedSets/222"\n      }\n    }\n  ]\n}\n```\n\n## Limitations\n\n- Only negative keyword shared sets can be attached to Shopping campaigns; only negative placement shared sets can be\n  attached to Display mobile app campaigns.\n- Shared sets and their members are managed with `SharedSetService` and the mutateSharedCriteria endpoint, not here.\n- The request runs on Google Ads API v25.\n\nSee [CampaignSharedSetService.MutateCampaignSharedSets](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignSharedSetService/MutateCampaignSharedSets?transport=rest)\nand the [CampaignSharedSet resource](https://developers.google.com/google-ads/api/reference/rpc/v25/CampaignSharedSet?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. The ID of the customer whose campaign shared sets are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				operations: {
					type: 'array',
					description:
						'Required. The list of operations to perform on individual campaign shared sets. Each operation sets exactly one of `create`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.',
					items: {
						type: 'object',
						properties: {
							create: {
								type: 'object',
								description:
									'Create operation: a new campaign shared set without `resourceName`. Union field `operation`: set only one of `create`, `remove`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign shared set. Campaign shared set resource names have the form: `customers/{customerId}/campaignSharedSets/{campaignId}~{sharedSetId}`.',
									},
									campaign: {
										type: 'string',
										description:
											'Immutable. The campaign to which the campaign shared set belongs.',
									},
									sharedSet: {
										type: 'string',
										description:
											'Immutable. The shared set associated with the campaign. This may be a negative keyword shared set of another customer. This customer should be a manager of the other customer, otherwise the campaign shared set will exist but have no serving effect. Only negative keyword shared sets can be associated with Shopping campaigns. Only negative placement shared sets can be associated with Display mobile app campaigns.',
									},
								},
								required: [],
							},
							remove: {
								type: 'string',
								description:
									'Remove operation: A resource name for the removed campaign shared set is expected, in this format: `customers/{customerId}/campaignSharedSets/{campaignId}~{sharedSetId}` Union field `operation`: set only one of `create`, `remove`.',
							},
						},
						required: [],
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
				responseContentType: {
					type: 'string',
					description:
						'The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.',
					default: '',
					enum: ['', 'RESOURCE_NAME_ONLY', 'MUTABLE_RESOURCE'],
				},
			},
			required: ['customerId', 'operations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						properties: {
							resourceName: {
								type: 'string',
								description: 'Returned for successful operations.',
							},
							campaignSharedSet: {
								type: 'object',
								description:
									'The mutated campaign shared set with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the campaign shared set. Campaign shared set resource names have the form: `customers/{customerId}/campaignSharedSets/{campaignId}~{sharedSetId}`.',
									},
									campaign: {
										type: 'string',
										description:
											'Immutable. The campaign to which the campaign shared set belongs.',
									},
									sharedSet: {
										type: 'string',
										description:
											'Immutable. The shared set associated with the campaign. This may be a negative keyword shared set of another customer. This customer should be a manager of the other customer, otherwise the campaign shared set will exist but have no serving effect. Only negative keyword shared sets can be associated with Shopping campaigns. Only negative placement shared sets can be associated with Display mobile app campaigns.',
									},
									status: {
										type: 'string',
										description:
											'The status. One of UNSPECIFIED, UNKNOWN, ENABLED, REMOVED.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateGoogleAds',
		label: 'Mutate Google Ads resources',
		description:
			'Creates, updates, or removes resources of any type in one atomic Google Ads request.',
		context:
			'---\nname: mutateGoogleAds\ndescription: Creates, updates, or removes resources of any type in one atomic Google Ads request (campaigns, budgets, ad groups, ads, criteria, labels, shared sets, conversion actions, and more).\n---\n\nCalls `GoogleAdsService.Mutate` (`POST /customers/{customerId}/googleAds:mutate`). It wraps the per-resource mutate\nservices in a single request: every item of `mutateOperations` names one resource type and carries that resource\'s\noperation. Use it for resource types that have no dedicated endpoint in this app (ads, campaign criteria, shared\nsets, labels, assets, conversion actions, bidding strategies, ...) or when several resources must be created or\nchanged atomically.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens.\n- `mutateOperations`: a list of `MutateOperation` objects. Each object has exactly one key that names the resource\n  type, for example `campaignOperation`, `campaignBudgetOperation`, `campaignCriterionOperation`,\n  `campaignLabelOperation`, `campaignSharedSetOperation`, `adGroupOperation`, `adGroupAdOperation`,\n  `adGroupCriterionOperation`, `adGroupLabelOperation`, `adOperation`, `assetOperation`, `biddingStrategyOperation`,\n  `conversionActionOperation`, `labelOperation`, `sharedSetOperation`, `sharedCriterionOperation`,\n  `userListOperation`. The value is that resource\'s operation object with exactly one of `create`, `update`, or\n  `remove` (`updateMask` accompanies `update`). The request body shape of each operation is the same as in the\n  matching `{Resource}Service.Mutate{Resources}` call; see\n  [MutateOperation](https://developers.google.com/google-ads/api/reference/rpc/v25/MutateOperation?transport=rest) for\n  every key.\n- Where to get the schema of an operation: the operations are not typed here, so look the resource up in the v25\n  reference at `https://developers.google.com/google-ads/api/reference/rpc/v25/{Resource}` (for example\n  [Campaign](https://developers.google.com/google-ads/api/reference/rpc/v25/Campaign),\n  [AdGroupAd](https://developers.google.com/google-ads/api/reference/rpc/v25/AdGroupAd),\n  [ConversionAction](https://developers.google.com/google-ads/api/reference/rpc/v25/ConversionAction)); field names are\n  written in camelCase in the JSON body. For the seven resources that have a dedicated endpoint in this app\n  (mutateCampaigns, mutateCampaignBudgets, mutateCampaignSharedSets, mutateCampaignLabels, mutateAdGroups,\n  mutateAdGroupCriteria, mutateSharedCriteria), that endpoint\'s input schema describes the exact `create` / `update` /\n  `remove` object to put under the matching `*Operation` key.\n- Temp resource names: a `create` may set `resourceName` with a negative number in place of the server-assigned ID\n  (`customers/1234567890/campaignBudgets/-1`); later operations in the same request may reference it (for example a\n  campaign\'s `campaignBudget`). Each temp name must use a unique negative number and must be created before it is\n  referenced.\n- `partialFailure`: run the valid operations and report the invalid ones in `partialFailureError` instead of failing\n  the whole request. When false (default), all operations run in one transaction and all succeed or none do.\n- `validateOnly`: validate without executing; mutates return no results.\n- `responseContentType`: `MUTABLE_RESOURCE` returns the mutated resource inside each response (for example\n  `campaignResult.campaign`) where the resource supports it; the default returns resource names only.\n\nGroup operations by resource type: latency is roughly one call per change of resource type within the request.\n\n## Output\n\n`mutateOperationResponses` has one entry per operation in request order. Each entry has exactly one key matching the\noperation type (`campaignResult`, `campaignBudgetResult`, `adGroupResult`, `adGroupCriterionResult`, ...) whose value\nholds `resourceName` and, with `MUTABLE_RESOURCE`, the mutated resource under its own key. `partialFailureError` is\npresent only in partial failure mode. Read the full resources afterwards with a GAQL query through the Google Ads\nReports app\'s search or searchStream endpoint, which run on the same connection.\n\n## Example\n\nCreate a budget and a paused Search campaign that uses it, atomically:\n\n```json\n{\n  "customerId": "1234567890",\n  "mutateOperations": [\n    {\n      "campaignBudgetOperation": {\n        "create": {\n          "resourceName": "customers/1234567890/campaignBudgets/-1",\n          "name": "Spring sale budget",\n          "amountMicros": 5000000,\n          "explicitlyShared": false\n        }\n      }\n    },\n    {\n      "campaignOperation": {\n        "create": {\n          "name": "Spring sale",\n          "status": "PAUSED",\n          "advertisingChannelType": "SEARCH",\n          "campaignBudget": "customers/1234567890/campaignBudgets/-1",\n          "manualCpc": { "enhancedCpcEnabled": false },\n          "networkSettings": { "targetGoogleSearch": true, "targetSearchNetwork": false },\n          "containsEuPoliticalAdvertising": "DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING"\n        }\n      }\n    }\n  ],\n  "responseContentType": "MUTABLE_RESOURCE"\n}\n```\n\n## Limitations\n\n- A `campaignOperation.create` must include `containsEuPoliticalAdvertising` (`CONTAINS_EU_POLITICAL_ADVERTISING`\n  or `DOES_NOT_CONTAIN_EU_POLITICAL_ADVERTISING`); Google rejects the request with "The required field was not\n  present" otherwise, although the v25 reference describes the field only as a self-declaration.\n- Only resources that support atomic transactions are available here; a few services (for example offline user data\n  jobs, batch jobs, Customer Match member uploads) have no `MutateOperation` and are not reachable through this call.\n- Because the operations are free-form, the input is not validated before it is sent; a malformed operation fails\n  with a `GoogleAdsFailure` describing the field.\n- For campaigns, campaign budgets, campaign shared sets, campaign labels, ad groups, ad group criteria and shared\n  criteria this app also offers dedicated endpoints with fully described schemas (mutateCampaigns,\n  mutateCampaignBudgets, mutateCampaignSharedSets, mutateCampaignLabels, mutateAdGroups, mutateAdGroupCriteria,\n  mutateSharedCriteria).\n- The request runs on Google Ads API v25.\n\nSee [GoogleAdsService.Mutate](https://developers.google.com/google-ads/api/reference/rpc/v25/GoogleAdsService/Mutate?transport=rest)\nand [MutateOperation](https://developers.google.com/google-ads/api/reference/rpc/v25/MutateOperation?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. The ID of the customer whose resources are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				mutateOperations: {
					type: 'array',
					description:
						"Required. The list of operations to perform on individual resources, executed as one atomic transaction unless `partialFailure` is true. Each item is a `MutateOperation` object with exactly one key naming the resource type, for example `campaignOperation`, `campaignBudgetOperation`, `adGroupOperation`, `adGroupCriterionOperation`, `adGroupAdOperation`, `campaignCriterionOperation`, `sharedSetOperation`, `sharedCriterionOperation`, `labelOperation`, `assetOperation`, `conversionActionOperation`, `userListOperation`. The value is that resource's operation object with exactly one of `create`, `update` or `remove` (plus `updateMask` for `update`). See [MutateOperation](https://developers.google.com/google-ads/api/reference/rpc/v25/MutateOperation?transport=rest) for the full list of operation keys; the fields of each resource are documented at https://developers.google.com/google-ads/api/reference/rpc/v25/{Resource} (for example `.../v25/Campaign`, `.../v25/AdGroupAd`). For campaigns, campaign budgets, campaign shared sets, campaign labels, ad groups, ad group criteria and shared criteria the dedicated endpoints of this app (mutateCampaigns, mutateCampaignBudgets, mutateCampaignSharedSets, mutateCampaignLabels, mutateAdGroups, mutateAdGroupCriteria, mutateSharedCriteria) carry the same operation shape as a fully described schema.",
					items: {
						description:
							'One `MutateOperation` object, for example `{ "campaignBudgetOperation": { "create": { "resourceName": "customers/1234567890/campaignBudgets/-1", "name": "Budget", "amountMicros": 5000000 } } }`. A negative number in the resource name of a `create` is a temp resource name that later operations in the same request may reference.',
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Mutates only return errors, not results. Actions return results and errors.',
				},
				responseContentType: {
					type: 'string',
					description:
						'The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. The mutable resource will only be returned if the resource has the appropriate response field, for example `campaignResult.campaign`. Defaults to `RESOURCE_NAME_ONLY`.',
					default: '',
					enum: ['', 'RESOURCE_NAME_ONLY', 'MUTABLE_RESOURCE'],
				},
			},
			required: ['customerId', 'mutateOperations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				mutateOperationResponses: {
					type: 'array',
					description:
						'All responses for the mutate, one per operation in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						description:
							'A `MutateOperationResponse` with exactly one key matching the operation type, for example `campaignResult`, `campaignBudgetResult`, `adGroupResult`, `adGroupCriterionResult`, `sharedCriterionResult`. The value holds `resourceName` of the affected resource and, when `responseContentType` is `MUTABLE_RESOURCE` and the resource supports it, the mutated resource under its own key (for example `campaignResult.campaign`). See [MutateOperationResponse](https://developers.google.com/google-ads/api/reference/rpc/v25/MutateOperationResponse?transport=rest).',
						properties: {},
						required: [],
						additionalProperties: true,
					},
				},
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when `partialFailure` is true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), an RPC level error is returned instead.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
		appName: 'google-ads-campaign-management',
		appVersion: 1,
		endpointName: 'mutateSharedCriteria',
		label: 'Mutate shared criteria',
		description:
			'Adds criteria such as negative keywords or placements to a shared set, or removes them.',
		context:
			'---\nname: mutateSharedCriteria\ndescription: Adds criteria such as negative keywords or placements to a shared set, or removes them.\n---\n\nCalls `SharedCriterionService.MutateSharedCriteria` (`POST /customers/{customerId}/sharedCriteria:mutate`). A shared\ncriterion is a member of a shared set, for example a negative keyword in a negative keyword list or a URL in a\nplacement exclusion list. One request carries one or more operations; each operation sets exactly one of `create` or\n`remove`. There is no `update`: shared criteria are immutable.\n\n## Input\n\n- `customerId`: the Google Ads account ID, 10 digits without hyphens.\n- `operations`: each operation object sets exactly one of `create` or `remove`.\n  - `create`: `sharedSet` (`customers/{customerId}/sharedSets/{sharedSetId}`) and exactly one criterion object:\n    `keyword` (`text` and `matchType`) for a negative keyword list, `placement` (`url`) for a placement exclusion\n    list, or `youtubeVideo`, `youtubeChannel`, `mobileApplication`, `mobileAppCategory`, `brand`, `webpage`,\n    `verticalAdsItemGroupRule`, `retailFilter` for the matching list type. `negative` is immutable and set by the\n    shared set type.\n  - `remove`: the resource name `customers/{customerId}/sharedCriteria/{sharedSetId}~{criterionId}`.\n- `partialFailure`, `validateOnly`: as in the other mutate endpoints of this app.\n- `responseContentType`: `MUTABLE_RESOURCE` returns the criterion in `results[].sharedCriterion`.\n\n## Output\n\n`results` has one entry per operation with the `resourceName` of the criterion (`{sharedSetId}~{criterionId}` is the\nlast path segment) and, with `MUTABLE_RESOURCE`, the `sharedCriterion` object. List members with a GAQL query\n(`SELECT shared_criterion.criterion_id, shared_criterion.keyword.text FROM shared_criterion WHERE\nshared_criterion.shared_set = \'customers/1234567890/sharedSets/222\'`) through the Google Ads Reports app\'s search or\nsearchStream endpoint, which run on the same connection.\n\n## Example\n\nAdd a negative keyword and a placement exclusion:\n\n```json\n{\n  "customerId": "1234567890",\n  "operations": [\n    {\n      "create": {\n        "sharedSet": "customers/1234567890/sharedSets/222",\n        "keyword": { "text": "free", "matchType": "BROAD" }\n      }\n    },\n    {\n      "create": {\n        "sharedSet": "customers/1234567890/sharedSets/333",\n        "placement": { "url": "example.com" }\n      }\n    }\n  ],\n  "responseContentType": "MUTABLE_RESOURCE"\n}\n```\n\n## Limitations\n\n- The criterion type must match the shared set type (`NEGATIVE_KEYWORDS`, `NEGATIVE_PLACEMENTS`, ...); a mismatch\n  fails with a `SharedCriterionError`.\n- Shared sets themselves are created with `SharedSetService`, available through the mutateGoogleAds endpoint with a\n  `sharedSetOperation`; attaching a shared set to a campaign uses the mutateCampaignSharedSets endpoint.\n- The request runs on Google Ads API v25.\n\nSee [SharedCriterionService.MutateSharedCriteria](https://developers.google.com/google-ads/api/reference/rpc/v25/SharedCriterionService/MutateSharedCriteria?transport=rest)\nand the [SharedCriterion resource](https://developers.google.com/google-ads/api/reference/rpc/v25/SharedCriterion?transport=rest).\n',
		accounts: { 'google-ads2': { scope: ['https://www.googleapis.com/auth/adwords'] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: true,
			idempotentHint: false,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				customerId: {
					type: 'string',
					description:
						'Required. The ID of the customer whose shared criteria are being modified. 10 digits without hyphens (for example `1234567890`).',
					pattern: '^[0-9]{10}$',
				},
				operations: {
					type: 'array',
					description:
						'Required. The list of operations to perform on individual shared criteria. Each operation sets exactly one of `create`, `remove`. Empty values (null, empty string, empty list) inside an operation are not sent; an operation that is empty after that is still sent as {} so the API reports it at its original index and `results` and `partialFailureError` locations match this list.',
					items: {
						type: 'object',
						properties: {
							create: {
								type: 'object',
								description:
									'Create operation: a new shared criterion without `resourceName`. Union field `operation`: set only one of `create`, `remove`.',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the shared criterion. Shared set resource names have the form: `customers/{customerId}/sharedCriteria/{sharedSetId}~{criterionId}`.',
									},
									sharedSet: {
										type: 'string',
										description:
											'Immutable. The shared set to which the shared criterion belongs.',
									},
									negative: {
										type: 'boolean',
										description:
											'Immutable. If true, the criterion is excluded. If false, the criterion is targeted.',
									},
									keyword: {
										type: 'object',
										description:
											'Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											text: {
												type: 'string',
												description:
													'The text of the keyword (at most 80 characters and 10 words).',
											},
											matchType: {
												type: 'string',
												description: 'The match type of the keyword.',
												default: '',
												enum: ['', 'EXACT', 'PHRASE', 'BROAD'],
											},
										},
										required: [],
									},
									youtubeVideo: {
										type: 'object',
										description:
											'Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											videoId: {
												type: 'string',
												description:
													'YouTube video id as it appears on the YouTube watch page.',
											},
										},
										required: [],
									},
									youtubeChannel: {
										type: 'object',
										description:
											'Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											channelId: {
												type: 'string',
												description:
													'The YouTube uploader channel id or the channel code of a YouTube channel.',
											},
										},
										required: [],
									},
									placement: {
										type: 'object',
										description:
											'Immutable. Placement. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											url: {
												type: 'string',
												description:
													'URL of the placement. For example, "http://www.domain.com".',
											},
										},
										required: [],
									},
									mobileAppCategory: {
										type: 'object',
										description:
											'The mobile app category. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											mobileAppCategoryConstant: {
												type: 'string',
												description:
													'The mobile app category constant resource name.',
											},
										},
										required: [],
									},
									mobileApplication: {
										type: 'object',
										description:
											'Immutable. Mobile application. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											appId: {
												type: 'string',
												description:
													'A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application\'s package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.',
											},
											name: {
												type: 'string',
												description: 'Name of this mobile application.',
											},
										},
										required: [],
									},
									brand: {
										type: 'object',
										description:
											'Immutable. Brand. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											entityId: {
												type: 'string',
												description: 'The Commercial KG MID for the brand.',
											},
										},
										required: [],
									},
									webpage: {
										type: 'object',
										description:
											'Immutable. Webpage. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											criterionName: {
												type: 'string',
												description:
													'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
											},
											conditions: {
												type: 'array',
												description:
													"Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
												items: {
													type: 'object',
													properties: {
														operand: {
															type: 'string',
															description:
																'Operand of webpage targeting condition.',
															default: '',
															enum: [
																'',
																'URL',
																'CATEGORY',
																'PAGE_TITLE',
																'PAGE_CONTENT',
																'CUSTOM_LABEL',
															],
														},
														operator: {
															type: 'string',
															description:
																'Operator of webpage targeting condition.',
															default: '',
															enum: ['', 'EQUALS', 'CONTAINS'],
														},
														argument: {
															type: 'string',
															description:
																'Argument of webpage targeting condition.',
														},
													},
													required: [],
												},
											},
										},
										required: [],
									},
									verticalAdsItemGroupRule: {
										type: 'object',
										description:
											'Immutable. Vertical ads item group rule. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											itemCode: {
												type: 'string',
												description:
													'The id specifying a particular Vertical Ad listing. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											countryCriterionId: {
												type: 'string',
												description:
													'The resource name of the Geo Target Constant for the country. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											regionCriterionId: {
												type: 'string',
												description:
													'The resource name of the Geo Target Constant for the region. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											cityCriterionId: {
												type: 'string',
												description:
													'The resource name of the Geo Target Constant for the city. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											hotelClass: {
												type: 'number',
												description:
													'Integer value specifying the class rating for a hotel. Ranges from 1 to 5 stars. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											userRating: {
												type: 'number',
												description:
													'Integer value specifying the user rating for a Vertical Ad listing. Ranges from 1 to 5, where 5 is the best. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											venue: {
												type: 'string',
												description:
													'A name for a specific location, like the venue for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											eventParticipantDisplayName: {
												type: 'string',
												description:
													'The name of an associated participant for a given event. For example, headliner for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
										},
										required: [],
									},
									retailFilter: {
										type: 'object',
										description:
											'Immutable. Retail Filter. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											expression: {
												type: 'object',
												description:
													'An expression node. At this time, this can only be an OR node. Union field `node`: set only one of `expression`, `tag`.',
												properties: {
													name: {
														type: 'string',
														description:
															'The name of the expression. This name is used for grouping Retail Tags into one logical expression with OR operator. The name can contain at most 20 characters. Only lowercase latin letters, underscores, and numbers are allowed. This field is required and must be unique within the shared set.',
													},
												},
												required: [],
											},
											tag: {
												type: 'object',
												description:
													'A tag node. Union field `node`: set only one of `expression`, `tag`.',
												properties: {
													value: {
														type: 'string',
														description:
															'The value of the tag. It can contain at most 50 characters. All Unicode characters except comma and newline are allowed. This field is required.',
													},
													expressionName: {
														type: 'string',
														description:
															'The name of the expression this tag belongs to. If empty, the tag is a top-level condition.',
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
							remove: {
								type: 'string',
								description:
									'Remove operation: A resource name for the removed shared criterion is expected, in this format: `customers/{customerId}/sharedCriteria/{sharedSetId}~{criterionId}` Union field `operation`: set only one of `create`, `remove`.',
							},
						},
						required: [],
					},
				},
				partialFailure: {
					type: 'boolean',
					description:
						'If true, successful operations will be carried out and invalid operations will return errors. If false, all operations will be carried out in one transaction if and only if they are all valid. Default is false.',
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
				responseContentType: {
					type: 'string',
					description:
						'The response content type setting. Determines whether the mutable resource or just the resource name should be returned post mutation. Defaults to `RESOURCE_NAME_ONLY`.',
					default: '',
					enum: ['', 'RESOURCE_NAME_ONLY', 'MUTABLE_RESOURCE'],
				},
			},
			required: ['customerId', 'operations'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				results: {
					type: 'array',
					description:
						'All results for the mutate. One entry per operation, in request order. Empty when `validateOnly` is true.',
					items: {
						type: 'object',
						properties: {
							resourceName: {
								type: 'string',
								description: 'Returned for successful operations.',
							},
							sharedCriterion: {
								type: 'object',
								description:
									'The mutated shared criterion with only mutable fields after mutate. The field will only be returned when responseContentType is set to "MUTABLE_RESOURCE".',
								properties: {
									resourceName: {
										type: 'string',
										description:
											'Immutable. The resource name of the shared criterion. Shared set resource names have the form: `customers/{customerId}/sharedCriteria/{sharedSetId}~{criterionId}`.',
									},
									sharedSet: {
										type: 'string',
										description:
											'Immutable. The shared set to which the shared criterion belongs.',
									},
									criterionId: {
										type: 'string',
										description:
											'Output only. The ID of the criterion. This field is ignored for mutates. Returned as a string.',
									},
									type: {
										type: 'string',
										description:
											'Output only. The type of the criterion. One of UNSPECIFIED, UNKNOWN, KEYWORD, PLACEMENT, MOBILE_APP_CATEGORY, MOBILE_APPLICATION, DEVICE, LOCATION, LISTING_GROUP, AD_SCHEDULE, AGE_RANGE, GENDER, INCOME_RANGE, PARENTAL_STATUS, YOUTUBE_VIDEO, YOUTUBE_CHANNEL, USER_LIST, PROXIMITY, TOPIC, LISTING_SCOPE, LANGUAGE, IP_BLOCK, CONTENT_LABEL, CARRIER, USER_INTEREST, WEBPAGE, OPERATING_SYSTEM_VERSION, APP_PAYMENT_MODEL, MOBILE_DEVICE, CUSTOM_AFFINITY, CUSTOM_INTENT, LOCATION_GROUP, CUSTOM_AUDIENCE, COMBINED_AUDIENCE, KEYWORD_THEME, AUDIENCE, NEGATIVE_KEYWORD_LIST, LOCAL_SERVICE_ID, SEARCH_THEME, BRAND, BRAND_LIST, LIFE_EVENT, WEBPAGE_LIST, VIDEO_LINEUP, PLACEMENT_LIST, VERTICAL_ADS_ITEM_GROUP_RULE_LIST, VERTICAL_ADS_ITEM_GROUP_RULE, VERTICAL_ADS_ITEM_BID, RETAIL_FILTER_BUNDLE, RETAIL_FILTER.',
									},
									negative: {
										type: 'boolean',
										description:
											'Immutable. If true, the criterion is excluded. If false, the criterion is targeted.',
									},
									keyword: {
										type: 'object',
										description:
											'Immutable. Keyword. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											text: {
												type: 'string',
												description:
													'The text of the keyword (at most 80 characters and 10 words).',
											},
											matchType: {
												type: 'string',
												description:
													'The match type of the keyword. One of UNSPECIFIED, UNKNOWN, EXACT, PHRASE, BROAD.',
											},
										},
										required: [],
									},
									youtubeVideo: {
										type: 'object',
										description:
											'Immutable. YouTube Video. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											videoId: {
												type: 'string',
												description:
													'YouTube video id as it appears on the YouTube watch page.',
											},
										},
										required: [],
									},
									youtubeChannel: {
										type: 'object',
										description:
											'Immutable. YouTube Channel. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											channelId: {
												type: 'string',
												description:
													'The YouTube uploader channel id or the channel code of a YouTube channel.',
											},
										},
										required: [],
									},
									placement: {
										type: 'object',
										description:
											'Immutable. Placement. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											url: {
												type: 'string',
												description:
													'URL of the placement. For example, "http://www.domain.com".',
											},
										},
										required: [],
									},
									mobileAppCategory: {
										type: 'object',
										description:
											'The mobile app category. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											mobileAppCategoryConstant: {
												type: 'string',
												description:
													'The mobile app category constant resource name.',
											},
										},
										required: [],
									},
									mobileApplication: {
										type: 'object',
										description:
											'Immutable. Mobile application. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											appId: {
												type: 'string',
												description:
													'A string that uniquely identifies a mobile application to Google Ads API. The format of this string is "{platform}-{platformNativeId}", where platform is "1" for iOS apps and "2" for Android apps, and where platformNativeId is the mobile application identifier native to the corresponding platform. For iOS, this native identifier is the 9 digit string that appears at the end of an App Store URL (for example, "476943146" for "Flood-It! 2" whose App Store link is "http://itunes.apple.com/us/app/flood-it!-2/id476943146"). For Android, this native identifier is the application\'s package name (for example, "com.labpixies.colordrips" for "Color Drips" given Google Play link "https://play.google.com/store/apps/details?id=com.labpixies.colordrips"). A well formed app id for Google Ads API would thus be "1-476943146" for iOS and "2-com.labpixies.colordrips" for Android. This field is required and must be set in CREATE operations.',
											},
											name: {
												type: 'string',
												description: 'Name of this mobile application.',
											},
										},
										required: [],
									},
									brand: {
										type: 'object',
										description:
											'Immutable. Brand. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											displayName: {
												type: 'string',
												description:
													'Output only. A text representation of a brand.',
											},
											entityId: {
												type: 'string',
												description: 'The Commercial KG MID for the brand.',
											},
											primaryUrl: {
												type: 'string',
												description:
													'Output only. The primary url of a brand.',
											},
											rejectionReason: {
												type: 'string',
												description:
													'The rejection reason. One of UNSPECIFIED, UNKNOWN, EXISTING_BRAND, EXISTING_BRAND_VARIANT, INCORRECT_INFORMATION, NOT_A_BRAND.',
											},
											status: {
												type: 'string',
												description:
													'Output only. The status of a brand. One of UNSPECIFIED, UNKNOWN, ENABLED, DEPRECATED, UNVERIFIED, APPROVED, CANCELLED, REJECTED.',
											},
										},
										required: [],
									},
									webpage: {
										type: 'object',
										description:
											'Immutable. Webpage. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											criterionName: {
												type: 'string',
												description:
													'The name of the criterion that is defined by this parameter. The name value will be used for identifying, sorting and filtering criteria with this type of parameters. This field is required for CREATE operations and is prohibited on UPDATE operations.',
											},
											conditions: {
												type: 'array',
												description:
													"Conditions, or logical expressions, for webpage targeting. The list of webpage targeting conditions are and-ed together when evaluated for targeting. An empty list of conditions indicates all pages of the campaign's website are targeted. This field is required for CREATE operations and is prohibited on UPDATE operations.",
												items: {
													type: 'object',
													properties: {
														operand: {
															type: 'string',
															description:
																'The operand. One of UNSPECIFIED, UNKNOWN, URL, CATEGORY, PAGE_TITLE, PAGE_CONTENT, CUSTOM_LABEL.',
														},
														operator: {
															type: 'string',
															description:
																'The operator. One of UNSPECIFIED, UNKNOWN, EQUALS, CONTAINS.',
														},
														argument: {
															type: 'string',
															description:
																'Argument of webpage targeting condition.',
														},
													},
													required: [],
												},
											},
											coveragePercentage: {
												type: 'number',
												description:
													'Website criteria coverage percentage. This is the computed percentage of website coverage based on the website target, negative website target and negative keywords in the ad group and campaign. For instance, when coverage returns as 1, it indicates it has 100% coverage. This field is read-only.',
											},
											sample: {
												type: 'object',
												description:
													'List of sample urls that match the website target. This field is read-only.',
												properties: {
													sampleUrls: {
														type: 'array',
														description: 'Sample URLs of the webpage.',
														items: {
															type: 'string',
															description: 'A single sample url.',
														},
													},
												},
												required: [],
											},
										},
										required: [],
									},
									verticalAdsItemGroupRule: {
										type: 'object',
										description:
											'Immutable. Vertical ads item group rule. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											itemCode: {
												type: 'string',
												description:
													'The id specifying a particular Vertical Ad listing. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											countryCriterionId: {
												type: 'string',
												description:
													'The resource name of the Geo Target Constant for the country. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											regionCriterionId: {
												type: 'string',
												description:
													'The resource name of the Geo Target Constant for the region. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											cityCriterionId: {
												type: 'string',
												description:
													'The resource name of the Geo Target Constant for the city. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											hotelClass: {
												type: 'string',
												description:
													'Integer value specifying the class rating for a hotel. Ranges from 1 to 5 stars. Returned as a string. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											userRating: {
												type: 'string',
												description:
													'Integer value specifying the user rating for a Vertical Ad listing. Ranges from 1 to 5, where 5 is the best. Returned as a string. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											venue: {
												type: 'string',
												description:
													'A name for a specific location, like the venue for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
											eventParticipantDisplayName: {
												type: 'string',
												description:
													'The name of an associated participant for a given event. For example, headliner for a concert event. Union field `dimension`: set only one of `itemCode`, `countryCriterionId`, `regionCriterionId`, `cityCriterionId`, `hotelClass`, `userRating`, `venue`, `eventParticipantDisplayName`.',
											},
										},
										required: [],
									},
									retailFilter: {
										type: 'object',
										description:
											'Immutable. Retail Filter. Union field `criterion`: set only one of `keyword`, `youtubeVideo`, `youtubeChannel`, `placement`, `mobileAppCategory`, `mobileApplication`, `brand`, `webpage`, `verticalAdsItemGroupRule`, `retailFilter`.',
										properties: {
											expression: {
												type: 'object',
												description:
													'An expression node. At this time, this can only be an OR node. Union field `node`: set only one of `expression`, `tag`.',
												properties: {
													name: {
														type: 'string',
														description:
															'The name of the expression. This name is used for grouping Retail Tags into one logical expression with OR operator. The name can contain at most 20 characters. Only lowercase latin letters, underscores, and numbers are allowed. This field is required and must be unique within the shared set.',
													},
												},
												required: [],
											},
											tag: {
												type: 'object',
												description:
													'A tag node. Union field `node`: set only one of `expression`, `tag`.',
												properties: {
													value: {
														type: 'string',
														description:
															'The value of the tag. It can contain at most 50 characters. All Unicode characters except comma and newline are allowed. This field is required.',
													},
													expressionName: {
														type: 'string',
														description:
															'The name of the expression this tag belongs to. If empty, the tag is a top-level condition.',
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
						required: [],
					},
				},
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to operation failures in the partial failure mode. Returned only when partialFailure = true and all errors occur inside the operations. If any errors occur outside the operations (for example, auth errors), we return an RPC level error.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location) and `requestId`.',
							items: {
								type: 'object',
								description: 'One error detail message.',
								properties: {},
								required: [],
								additionalProperties: true,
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
