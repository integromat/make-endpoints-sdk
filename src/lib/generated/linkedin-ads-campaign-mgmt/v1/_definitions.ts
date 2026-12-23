// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route: it forwards an arbitrary call (method, path, query string, headers and body) to the LinkedIn Marketing API (versioned Rest.li API), mirroring a "Make an API Call" module.\n\nThe base URL is `https://api.linkedin.com/rest`. Provide the remaining path in the URL parameter (for example `/adAccounts?q=search`, or `/adAccounts/{adAccountId}/adCampaigns/123456789` for one campaign; campaign, campaign group and creative routes all carry the ad account in the path). A missing leading slash is added automatically (the runtime collapses the double slash). The host is fixed: whatever is entered is appended to the base URL as a path, so a full URL would simply be sent as a path on `api.linkedin.com` and answered by LinkedIn\'s own error. Authentication is handled automatically via the app\'s connection. Every request automatically includes the `X-Restli-Protocol-Version: 2.0.0` and `LinkedIn-Version: 202605` headers unless you override them via the **Headers** parameter (for example to pin a newer API version). Header names are matched case-insensitively (`linkedin-version` overrides `LinkedIn-Version`); when a header is given more than once, the last value wins.\n\nThe path is sent exactly as written and is not encoded again. With the `X-Restli-Protocol-Version: 2.0.0` header (the default) LinkedIn requires the reserved characters of a key in the path to be percent-encoded, so address a creative as `/adAccounts/{adAccountId}/creatives/urn%3Ali%3AsponsoredCreative%3A123456789` (campaigns and campaign groups use the numeric ID: `/adAccounts/{adAccountId}/adCampaigns/123456789`) and a compound key as `/adAccountUsers/(account:urn%3Ali%3AsponsoredAccount%3A123,user:urn%3Ali%3Aperson%3Aabc)`. A plain colon URN is rejected with `400 Syntax exception in path variables`.\n\nQuery string parameters are URL-encoded by default. Rest.li structured values, such as the `search` parameter of finders (`search=(status:(values:List(ACTIVE)))`) or `ids=List(...)`, break under standard encoding, so for those enable **Send unencoded query string parameters** and percent-encode only the colons inside URNs (`%3A`) yourself. Finder calls take the finder name in the `q` query parameter (`q=search`); the creatives finder additionally needs the header `X-RestLi-Method: FINDER`, and a partial update needs `X-RestLi-Method: PARTIAL_UPDATE` with a `{"patch": {"$set": {...}}}` body.\n\nTypical uses not covered by the other endpoints: deletes — `DELETE /adAccounts/{adAccountId}/adCampaigns/{id}` and `DELETE /adAccounts/{adAccountId}/creatives/urn%3Ali%3AsponsoredCreative%3A{id}` (the `DELETE` is accepted for `DRAFT` campaigns, and for creatives that are `DRAFT`, linked to a `DRAFT` campaign or failed video processing; everything else is deleted by setting `PENDING_DELETION` through `updateCampaign` / `updateCreative`, with `ARCHIVED` as the non-destructive alternative) and `DELETE /posts/urn%3Ali%3Ashare%3A{id}` (all answer `204`), batch gets with `ids=List(...)`, `/adTargetingFacets`, `/adBudgetPricing` and the `dscAdAccount` finder of `/posts`.\n\nThis Endpoint requests the union of the permissions used by the other endpoints of this app (`r_ads`, `rw_ads`, `r_organization_admin`, `r_organization_social`, `w_organization_social`, `r_events`). LinkedIn only grants the permissions enabled for the developer application, so a call can still be rejected with `403` when the application lacks the product the route belongs to.\n\nEmpty responses (`204 No Content`, for example after a partial update) come back with an empty `body`. Refer to the [LinkedIn Marketing API documentation](https://learn.microsoft.com/en-us/linkedin/marketing/) and the [LinkedIn API versioning documentation](https://learn.microsoft.com/en-us/linkedin/marketing/versioning) for available routes, required parameters and response schemas.\n',
		accounts: {
			linkedin2: {
				scope: [
					'r_ads',
					'rw_ads',
					'r_organization_admin',
					'r_organization_social',
					'w_organization_social',
					'r_events',
				],
			},
			'linkedin-openid': {
				scope: [
					'r_ads',
					'rw_ads',
					'r_organization_admin',
					'r_organization_social',
					'w_organization_social',
					'r_events',
				],
			},
		},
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
						'Enter a path relative to `https://api.linkedin.com/rest`. For example: `/adTargetingFacets`. The path is sent as written, so percent-encode URNs. For example: `/adAccounts/123/creatives/urn%3Ali%3AsponsoredCreative%3A456`.',
				},
				method: {
					type: 'string',
					description: 'The HTTP request method.',
					enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
				},
				headers: {
					type: 'array',
					description:
						"The HTTP request headers. You don't have to add authorization headers — we already did that for you. If you don't set the `X-Restli-Protocol-Version` or `LinkedIn-Version` headers here, we'll add them for you with the defaults `2.0.0` and `202605`.",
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
					description:
						'The HTTP request query parameters. By default these are automatically encoded — enable **Send unencoded query string parameters** below to send them as provided instead.',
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
				sendUnencodedQueryString: {
					type: 'boolean',
					description:
						'Setting this to `Yes` will send the **Query string** parameters as provided, without automatic encoding. Use it for Rest.li structured values such as `List(urn%3Ali%3AsponsoredAccount%3A123)` or `(start:(year:2024,month:1,day:1))`, which break under standard URL encoding. You may need to percent-encode parts of the values yourself (for example `:` inside URNs as `%3A`).',
					default: false,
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
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'createCampaign',
		label: 'Create a campaign',
		description: 'Creates a campaign in an ad account.',
		context:
			"---\nname: createCampaign\ndescription: Creates a campaign in an ad account.\n---\n\nCalls `POST /rest/adAccounts/{adAccountId}/adCampaigns` once with the campaign record and returns the URN of the new campaign.\n\n## Behaviour\n\n- LinkedIn answers `201 Created` with an empty body and the bare numeric campaign ID (not a URN) in the `x-restli-id` response header; this endpoint returns that header value as `id`. Read the full campaign with `getCampaign`.\n- Transformations: empty optional values (empty strings, empty collections, nulls) are removed from the body before sending so that LinkedIn applies its defaults. Nothing else is changed.\n- `targetingCriteria` is passed through in the vendor format (an object keyed by ad targeting facet URNs); include the `interfaceLocales` facet, and use either `locations` or `profileLocations`, not both. Use `getAudienceCounts` to check that the audience has at least 300 members and `searchAdTargetingEntities` to find entity URNs.\n- Budget rules: provide `dailyBudget`, `totalBudget` or both; `totalBudget` requires `runSchedule.end`. The currency must match the account currency. Dynamic, carousel and video campaigns must set `format` on creation. Validation of objective, format, Audience Expansion and Audience Network combinations is done by LinkedIn and described in the documentation linked below.\n- For an Event Ad, create the campaign with `type` `SPONSORED_UPDATES` and `format` `SPONSORED_UPDATE_EVENT`, then create the dark post with `createPost` (`adContext.dscAdAccount` set to this ad account), then `createCreative` with `content.reference` set to the post URN. These calls are not chained.\n- Advertisers targeting the EU must be shown the political advertising consent text and the result passed in `politicalIntent`.\n- Undo: there is no delete endpoint. Remove a `DRAFT` campaign with `arbitraryCall` → `DELETE /adAccounts/{adAccountId}/adCampaigns/{id}` (LinkedIn answers `204`). A campaign that has left `DRAFT` cannot be deleted directly: LinkedIn's deletion path is `updateCampaign` with `status` `PENDING_DELETION` (asynchronous, ends in `REMOVED`); `status` `ARCHIVED` is the non-destructive alternative.\n\nReference: [Create a Campaign](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaigns?view=li-lms-2026-05#create-a-campaign) and [Campaign Formats](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/campaign-formats?view=li-lms-2026-05).\n",
		accounts: { linkedin2: { scope: ['rw_ads'] }, 'linkedin-openid': { scope: ['rw_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				account: {
					type: 'string',
					description:
						'URN of the ad account, for example `urn:li:sponsoredAccount:512427088`. Must match the ad account of the path.',
				},
				campaignGroup: {
					type: 'string',
					description:
						'URN of the campaign group, for example `urn:li:sponsoredCampaignGroup:600360846`.',
				},
				name: { type: 'string', description: 'Name of the campaign.' },
				type: {
					type: 'string',
					description: 'Campaign type.',
					enum: ['TEXT_AD', 'SPONSORED_UPDATES', 'SPONSORED_INMAILS', 'DYNAMIC'],
				},
				format: {
					type: 'string',
					description:
						'Ad format of the campaign. Required for `DYNAMIC`, carousel and video campaigns; otherwise LinkedIn sets it from the first creative.',
					default: '',
					enum: [
						'',
						'CAROUSEL',
						'FOLLOW_COMPANY',
						'JOBS',
						'SINGLE_VIDEO',
						'SPONSORED_INMAIL',
						'SPONSORED_MESSAGE',
						'SPONSORED_UPDATE_EVENT',
						'SPOTLIGHT',
						'STANDARD_UPDATE',
						'TEXT_AD',
					],
				},
				objectiveType: {
					type: 'string',
					description:
						'Objective of the campaign. When the campaign group has an objective, the campaign inherits it.',
					default: '',
					enum: [
						'',
						'BRAND_AWARENESS',
						'ENGAGEMENT',
						'JOB_APPLICANTS',
						'LEAD_GENERATION',
						'WEBSITE_CONVERSIONS',
						'WEBSITE_VISIT',
						'VIDEO_VIEWS',
					],
				},
				costType: {
					type: 'string',
					description:
						'Pricing model. `CPM` is cost per thousand impressions (for `SPONSORED_INMAILS` cost per send is CPM x 1000), `CPC` cost per click, `CPV` cost per video view.',
					enum: ['CPM', 'CPC', 'CPV'],
				},
				locale: {
					type: 'object',
					description:
						'Locale of the campaign. The country and language combination must be one of the supported locales.',
					properties: {
						language: {
							type: 'string',
							description:
								'Lowercase two-letter ISO 639 language code, for example `en`.',
						},
						country: {
							type: 'string',
							description:
								'Uppercase two-letter ISO 3166 country code, for example `US`.',
						},
					},
					required: [],
				},
				status: {
					type: 'string',
					description:
						'Initial status. Use `DRAFT` to create the campaign without serving it, `ACTIVE` to start serving as soon as the schedule allows, or `PAUSED`.',
					enum: ['ACTIVE', 'PAUSED', 'DRAFT'],
				},
				runSchedule: {
					type: 'object',
					description: 'Scheduled date range in which the campaign runs.',
					properties: {
						start: {
							type: 'number',
							description:
								'Inclusive start timestamp in milliseconds since the epoch. Required by LinkedIn.',
						},
						end: {
							type: 'number',
							description:
								'Exclusive end timestamp in milliseconds since the epoch. Omit for an open-ended schedule; required when `totalBudget` is set.',
						},
					},
					required: [],
				},
				dailyBudget: {
					type: 'object',
					description:
						'Maximum amount to spend per day (UTC). Required unless `totalBudget` is provided.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				totalBudget: {
					type: 'object',
					description:
						'Maximum amount to spend over the life of the campaign. Required unless `dailyBudget` is provided; requires `runSchedule.end`.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				unitCost: {
					type: 'object',
					description:
						'Bid amount (manual bidding), target cost or cost cap per click, impression or event. LinkedIn defaults to 0 in the account currency; set a non-negative value for manual, target cost or cost cap bidding.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				optimizationTargetType: {
					type: 'string',
					description:
						'`NONE` and `ENHANCED_CONVERSION` keep manual bidding; `MAX_*` values enable auto-bidding; `TARGET_COST_PER_*` enable target cost bidding; `CAP_COST_AND_MAXIMIZE_*` enable cost cap bidding. LinkedIn defaults to `NONE`.',
					default: '',
					enum: [
						'',
						'NONE',
						'ENHANCED_CONVERSION',
						'MAX_IMPRESSION',
						'MAX_CLICK',
						'MAX_CONVERSION',
						'MAX_VIDEO_VIEW',
						'MAX_LEAD',
						'MAX_QUALIFIED_LEAD',
						'MAX_REACH',
						'TARGET_COST_PER_CLICK',
						'TARGET_COST_PER_IMPRESSION',
						'TARGET_COST_PER_VIDEO_VIEW',
						'CAP_COST_AND_MAXIMIZE_CLICKS',
						'CAP_COST_AND_MAXIMIZE_IMPRESSIONS',
						'CAP_COST_AND_MAXIMIZE_VIDEO_VIEWS',
						'CAP_COST_AND_MAXIMIZE_LEADS',
					],
				},
				creativeSelection: {
					type: 'string',
					description:
						'How creatives are rotated. `OPTIMIZED` is not available for `SPONSORED_INMAILS`. LinkedIn defaults to `OPTIMIZED`.',
					default: '',
					enum: ['', 'ROUND_ROBIN', 'OPTIMIZED'],
				},
				targetingCriteria: {
					description:
						'Targeting criteria of the campaign in the vendor format: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN (for example `urn:li:adTargetingFacet:locations`) to an array of entity URNs (for example `urn:li:geo:103644278`). Example: `{"include":{"and":[{"or":{"urn:li:adTargetingFacet:locations":["urn:li:geo:103644278"]}},{"or":{"urn:li:adTargetingFacet:interfaceLocales":["urn:li:locale:en_US"]}}]}}`. The `interfaceLocales` facet is required when targeting is set. Required by LinkedIn on creation unless the deprecated `targeting` object is provided, which this endpoint does not expose.',
				},
				associatedEntity: {
					type: 'string',
					description:
						'URN of the beneficiary of the campaign, for example `urn:li:organization:2414183`. Required for Sponsored Content, Dynamic Ads and Lead Gen Forms.',
				},
				audienceExpansionEnabled: {
					type: 'boolean',
					description:
						'Enable Audience Expansion for the campaign. LinkedIn defaults to false.',
				},
				offsiteDeliveryEnabled: {
					type: 'boolean',
					description:
						'Serve the campaign on the LinkedIn Audience Network. Required by LinkedIn, no default. Must be true when `connectedTelevisionOnly` is true.',
				},
				connectedTelevisionOnly: {
					type: 'boolean',
					description: 'Create a Connected TV only campaign. LinkedIn defaults to false.',
				},
				offsitePreferences: {
					type: 'object',
					description: 'LinkedIn Audience Network placement preferences.',
					properties: {
						iabCategories: {
							type: 'object',
							description:
								'IAB categories the campaign is served on or excluded from. Exclude takes precedence over include.',
							properties: {
								include: {
									type: 'array',
									description:
										'IAB category URNs to serve on, for example `urn:li:iabCategory:IAB5`.',
									items: { type: 'string', description: 'An IAB category URN.' },
								},
								exclude: {
									type: 'array',
									description:
										'IAB category URNs to exclude, for example `urn:li:iabCategory:IAB20`.',
									items: { type: 'string', description: 'An IAB category URN.' },
								},
							},
							required: [],
						},
						publisherRestrictionFiles: {
							type: 'object',
							description:
								'Uploaded publisher files with web domains or app store URLs. Only allowlists are accepted in `include` and only blocklists in `exclude`.',
							properties: {
								include: {
									type: 'array',
									description:
										'Publisher file URNs to serve on, `urn:li:adPublisherFile:{id}`.',
									items: { type: 'string', description: 'A publisher file URN.' },
								},
								exclude: {
									type: 'array',
									description:
										'Publisher file URNs not to serve on, `urn:li:adPublisherFile:{id}`.',
									items: { type: 'string', description: 'A publisher file URN.' },
								},
							},
							required: [],
						},
					},
					required: [],
				},
				optimizationPreference: {
					type: 'object',
					description:
						'Frequency cap on top of the optimization target type. Supported for the `BRAND_AWARENESS` objective.',
					properties: {
						frequencyOptimizationPreference: {
							type: 'object',
							description:
								'Frequency cap of the campaign. Supported for the `BRAND_AWARENESS` objective.',
							properties: {
								optimizationType: {
									type: 'string',
									description:
										'Type of frequency optimization. LinkedIn supports `MAX_FREQUENCY` only.',
									default: '',
									enum: ['', 'MAX_FREQUENCY'],
								},
								frequency: {
									type: 'number',
									description:
										'Maximum number of times the campaign is shown to a member in the time span. Between 3 and 30 for `MAX_FREQUENCY`.',
									minimum: 3,
									maximum: 30,
								},
								timeSpan: {
									type: 'object',
									description: 'Time span of the frequency rule.',
									properties: {
										duration: {
											type: 'number',
											description:
												'Length of the time span. LinkedIn supports `7` only.',
											minimum: 7,
											maximum: 7,
										},
										unit: {
											type: 'string',
											description:
												'Unit of the duration. LinkedIn supports `DAY` only.',
											default: '',
											enum: ['', 'DAY'],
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
				pacingStrategy: {
					type: 'string',
					description:
						'Spend pacing. Set on creation only; omit to pace on the daily forecast. Ignored when the campaign group uses budget optimization.',
					default: '',
					enum: ['', 'LIFETIME', 'ACCELERATED'],
				},
				politicalIntent: {
					type: 'string',
					description:
						'Declaration whether the campaign is political advertising. Required by LinkedIn; use `NOT_DECLARED` when the advertiser has not declared it.',
					enum: ['POLITICAL', 'NOT_POLITICAL', 'NOT_DECLARED'],
				},
			},
			required: [
				'adAccountId',
				'account',
				'campaignGroup',
				'name',
				'type',
				'costType',
				'locale',
				'status',
				'offsiteDeliveryEnabled',
				'politicalIntent',
			],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'Numeric ID of the created campaign, for example `164380864`, taken from the `x-restli-id` response header. Pass it as `id` to `getCampaign`; the campaign URN is `urn:li:sponsoredCampaign:{id}`.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'createCreative',
		label: 'Create a creative',
		description:
			'Creates a creative in a campaign from a post, an event, text or other content.',
		context:
			'---\nname: createCreative\ndescription: Creates a creative in a campaign from a post, an event, text or other content.\n---\n\nCalls `POST /rest/adAccounts/{adAccountId}/creatives` once and returns the URN of the new creative.\n\n## Behaviour\n\n- LinkedIn answers `201 Created` with an empty body and the creative URN in the `x-restli-id` response header; this endpoint returns that header value as `id`. Read the creative with `getCreative`.\n- Transformation: empty optional values are removed from the body before sending. Nothing else is changed; `content` is passed through as given.\n- Inline creation (`POST .../creatives?action=createInline` with an `inlineContent` post) is a different vendor operation and is not covered by this endpoint; create the post with `createPost` first and reference it in `content.reference`.\n- The creative type must match the campaign `format` (for example an `eventAd` or a post reference in a `SPONSORED_UPDATE_EVENT` campaign, a `textAd` in a `TEXT_AD` campaign). When the campaign has no format yet, the first creative sets it.\n- Event Ad flow, three separate calls: `createCampaign` (`format` `SPONSORED_UPDATE_EVENT`), then a dark post referencing the event or its live video, created with `createPost` with `adContext.dscAdAccount` set to this ad account and `distribution.feedDistribution` `NONE`, then this endpoint with `content` `{"reference": "urn:li:ugcPost:{id}"}` or `{"eventAd": {"post": "...", "event": "urn:li:event:{id}"}}`. Use `getEvent` to check the event before promoting it.\n- A `LEAD_GENERATION` campaign requires `leadgenCallToAction`.\n- Undo: there is no delete endpoint. Remove a `DRAFT` creative with `arbitraryCall` → `DELETE /adAccounts/{adAccountId}/creatives/urn%3Ali%3AsponsoredCreative%3A{id}` (colons percent-encoded; LinkedIn answers `204`). LinkedIn also accepts the `DELETE` for a creative linked to a `DRAFT` campaign and for a video creative whose `processingState` is `PROCESSING_FAILED`. Any other creative cannot be deleted directly: the deletion path is `updateCreative` with `intendedStatus` `PENDING_DELETION` (asynchronous, ends in `REMOVED`); `ARCHIVED` is the non-destructive alternative.\n\nReference: [Create a Creative](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-creatives?view=li-lms-2026-05) and [Event Ads API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/advertising-targeting/version/event-ads-integrations?view=li-lms-2026-05).\n',
		accounts: { linkedin2: { scope: ['rw_ads'] }, 'linkedin-openid': { scope: ['rw_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				campaign: {
					type: 'string',
					description:
						'URN of the campaign, for example `urn:li:sponsoredCampaign:360035215`.',
				},
				content: {
					description:
						'Content of the creative as a union object with exactly one member. `reference`: URN of an existing post or InMail content (`urn:li:ugcPost:{id}`, `urn:li:share:{id}` or `urn:li:adInMailContent:{id}`). `eventAd`: `{"post": "urn:li:ugcPost:{id}", "event": "urn:li:event:{id}", "hidePreviewVideo": false}` for an Event Ad. `textAd`: `{"headline": "...", "description": "...", "landingPage": "https://...", "image": "urn:li:image:{id}"}` for a Text Ad. Dynamic ad members `follower`, `jobs`, `spotlight`, a `document` member and `thirdPartyVastTagVideoAd` follow the vendor schema linked in the documentation. Required by LinkedIn.',
				},
				intendedStatus: {
					type: 'string',
					description:
						'Status intended by the advertiser. `DRAFT` creates the creative without starting the review; `ACTIVE` submits it for review and serving.',
					default: '',
					enum: ['', 'ACTIVE', 'PAUSED', 'DRAFT'],
				},
				name: { type: 'string', description: 'Name of the creative.' },
				leadgenCallToAction: {
					type: 'object',
					description:
						'Call-to-action of the creative. Required when the campaign objective is `LEAD_GENERATION`.',
					properties: {
						destination: {
							type: 'string',
							description:
								'URN of the approved lead gen form, for example `urn:li:adForm:1234`. Can be changed only while the creative is in `DRAFT`.',
						},
						label: {
							type: 'string',
							description: 'Label of the call-to-action button.',
							default: '',
							enum: [
								'',
								'APPLY',
								'DOWNLOAD',
								'VIEW_QUOTE',
								'LEARN_MORE',
								'SIGN_UP',
								'SUBSCRIBE',
								'REGISTER',
								'REQUEST_DEMO',
								'JOIN',
								'ATTEND',
								'UNLOCK_FULL_DOCUMENT',
								'SHOP_NOW',
								'BUY_NOW',
								'SEE_MORE',
							],
						},
					},
					required: [],
				},
			},
			required: ['adAccountId', 'campaign', 'content'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'URN of the created creative, for example `urn:li:sponsoredCreative:120491345`, taken from the `x-restli-id` response header.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'createPost',
		label: 'Create a post',
		description:
			'Creates an organic post or a dark post (direct sponsored content) as a company page or a member.',
		context:
			"---\nname: createPost\ndescription: Creates an organic post or a dark post (direct sponsored content) as a company page or a member.\n---\n\nCreates a post with `POST /rest/posts` ([Posts API](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-05)). The post is always created as `PUBLISHED`.\n\n## Behaviour\n\n- **Author** is `urn:li:organization:{id}` to post as a company page (the connected member needs the Administrator, Direct sponsored content poster or Content admin role on the page) or `urn:li:person:{id}` to post as the member (needs `w_member_social`, which this app's connection does not request by default; add it in the advanced **Scope** field of the connection).\n- A **dark post** (direct sponsored content, the post behind a Sponsored Content or Event Ad creative) is created with an organization **Author**, **Visibility** `PUBLIC`, **Feed distribution** `NONE` and **Ad context** with `dscAdAccount` and `dscStatus` `ACTIVE` ([Create Dark Posts](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-05#create-dark-posts)). It does not appear on the company page. Without **Ad context**, `PUBLIC` with `NONE` is rejected with `400` mentioning `/adContext/dscAdAccount`; use `MAIN_FEED` for an organic post.\n- For an **Event Ad**, set **Content** → **Reference** → **ID** to `urn:li:event:{id}` (external or in-person event) or `urn:li:liveVideo:{id}` (live video event), then pass the returned post URN to `createCreative` in `content.reference` (or `content.eventAd.post`) of a campaign with `format` `SPONSORED_UPDATE_EVENT`. Read the event with `getEvent`.\n- **Commentary** is written in [little Text Format](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/little-text-format?view=li-lms-2026-05). The reserved characters `| { } @ [ ] ( ) < > # \\ * _ ~` must be escaped with a backslash to be treated as plain text, including in ordinary text: send `Q4 \\(final\\) results`, not `Q4 (final) results`. LinkedIn does not return an error for unescaped reserved characters; it answers `201` and saves the text cut at the first unescaped `(`, `)` or `|`. Read the post back with `getPost` to check the saved text.\n- **Visibility** `CONNECTIONS` is rejected with `400` for an organization author. **Visibility** `PUBLIC` requires **Feed distribution** `MAIN_FEED` unless **Ad context** is set.\n- A text-only post has no **Content**. Otherwise provide exactly one of **Media**, **Article**, **Poll**, **Multi image**, **Carousel** or **Reference**. Poll and multi-image posts cannot be sponsored. A **Carousel** is only accepted on a dark post ([Carousel Ads API](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/advertising-targeting/version/carousel-ads-integrations?view=li-lms-2026-05)); celebration posts cannot be created through the API.\n- Media, images, videos and documents are referenced by URN (`urn:li:image:{id}`, `urn:li:video:{id}`, `urn:li:document:{id}`) of assets that already exist on LinkedIn; this endpoint does not upload files. An article post needs **Source** and **Title**.\n- To reshare, set **Reshare context** → **Parent** to the URN of the post to reshare.\n- Transformations: empty optional values are removed from `distribution`, `content`, `reshareContext` and `adContext` before sending, and empty scalars are omitted so that LinkedIn applies its defaults. Nothing else is changed.\n- Undo: there is no delete endpoint. Remove the post with `arbitraryCall` → `DELETE /posts/urn%3Ali%3Ashare%3A{id}` (or `urn%3Ali%3AugcPost%3A{id}`; colons percent-encoded; LinkedIn answers `204`). Creatives that reference the post are not removed with it; delete or archive them separately (see `createCreative`).\n\nLinkedIn answers `201 Created` with an empty body; the endpoint returns the new post URN (`urn:li:share:{id}` or `urn:li:ugcPost:{id}`) from the `x-restli-id` response header as `id`. See the [post schema](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/post-api-schema?view=li-lms-2026-05) for all fields.\n",
		accounts: {
			linkedin2: { scope: ['w_organization_social', 'r_ads'] },
			'linkedin-openid': { scope: ['w_organization_social', 'r_ads'] },
		},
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
				author: {
					type: 'string',
					description:
						'The author of the post. A person URN (`urn:li:person:{id}`) to post as a member, or an organization URN (`urn:li:organization:{id}`) to post as a company page.',
				},
				commentary: {
					type: 'string',
					description:
						'The text of the post in [little Text Format](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/little-text-format). Use `@[Name](urn)` to mention a person or an organization and `{hashtag|\\#|tag}` for a hashtag. The reserved characters `| { } @ [ ] ( ) < > # \\ * _ ~` must be escaped with a backslash to be treated as plain text. Unescaped `(`, `)` or `|` silently cut the text: LinkedIn creates the post without an error, but only the text before the first such character is saved. For example, send `Q4 \\(final\\) results`, not `Q4 (final) results`.',
				},
				visibility: {
					type: 'string',
					description:
						'Who can see the post. `CONNECTIONS` is the first-degree network of the author and is rejected with `400` when **Author** is an organization (use `PUBLIC` with `MAIN_FEED`, or `LOGGED_IN`). `CONTAINER` delegates visibility to the **Container** entity.',
					enum: ['PUBLIC', 'CONNECTIONS', 'LOGGED_IN', 'CONTAINER'],
				},
				distribution: {
					type: 'object',
					description: 'Distribution of the post within LinkedIn and externally.',
					properties: {
						feedDistribution: {
							type: 'string',
							description:
								'Where the post is distributed within LinkedIn. `MAIN_FEED` distributes to the main feed (and the container feed, if applicable). `NONE` does not distribute the post to any feed. `MAIN_FEED` is required when **Visibility** is `PUBLIC`: for an organization author, `PUBLIC` with `NONE` is treated as a dark post and fails with a `400` about `/adContext/dscAdAccount`.',
							enum: ['MAIN_FEED', 'NONE'],
						},
						targetEntities: {
							type: 'array',
							description:
								'The intended audience of the post. The distribution is an OR of the targets. LinkedIn accepts a single item in this array. The audience must be larger than 300 members.',
							items: {
								type: 'object',
								description:
									'A set of targeting facets. Each facet is a list of URNs.',
								properties: {
									degrees: {
										type: 'array',
										description: 'Standardized degrees to target.',
										items: { type: 'string', description: 'A degree URN.' },
									},
									fieldsOfStudy: {
										type: 'array',
										description: 'Standardized fields of study to target.',
										items: {
											type: 'string',
											description: 'A field of study URN.',
										},
									},
									industries: {
										type: 'array',
										description: 'Industries to target.',
										items: {
											type: 'string',
											description:
												'An industry URN, for example `urn:li:industry:4`.',
										},
									},
									interfaceLocales: {
										type: 'array',
										description: 'Interface locales to target.',
										items: {
											type: 'string',
											description: 'An interface locale.',
										},
									},
									jobFunctions: {
										type: 'array',
										description: 'Job functions to target.',
										items: {
											type: 'string',
											description:
												'A job function URN, for example `urn:li:function:13`.',
										},
									},
									geoLocations: {
										type: 'array',
										description: 'Geographic locations to target.',
										items: {
											type: 'string',
											description:
												'A geo URN, for example `urn:li:geo:103644278`.',
										},
									},
									organizations: {
										type: 'array',
										description: 'School organizations to target.',
										items: {
											type: 'string',
											description: 'An organization URN.',
										},
									},
									seniorities: {
										type: 'array',
										description: 'Seniority levels to target.',
										items: {
											type: 'string',
											description:
												'A seniority URN, for example `urn:li:seniority:3`.',
										},
									},
									staffCountRanges: {
										type: 'string',
										description: 'Organization sizes to target.',
										default: '',
										enum: [
											'',
											'SIZE_1',
											'SIZE_2_TO_10',
											'SIZE_11_TO_50',
											'SIZE_51_TO_200',
											'SIZE_201_TO_500',
											'SIZE_501_TO_1000',
											'SIZE_1001_TO_5000',
											'SIZE_5001_TO_10000',
											'SIZE_10001_OR_MORE',
										],
									},
								},
								required: [],
							},
						},
						thirdPartyDistributionChannels: {
							type: 'array',
							description:
								'External channels the post is distributed to. Leave empty to not distribute the post externally.',
							items: { description: 'An external distribution channel.' },
						},
					},
					required: ['feedDistribution'],
				},
				content: {
					type: 'object',
					description:
						'The content of the post. Provide only one of **Media**, **Article**, **Poll**, **Multi image**, **Carousel** or **Reference**. Omit the whole collection for a text-only post.',
					properties: {
						media: {
							type: 'object',
							description:
								'A single image, video or document. Upload the asset first and use its URN. **ID** is required when **Media** is provided.',
							properties: {
								id: {
									type: 'string',
									description:
										'The URN of the media asset, for example `urn:li:image:C4D22AQFttWMAaIqHaa`, `urn:li:video:C5F10AQGKQg_6y2a4sQ` or `urn:li:document:C4D1FAQFg8MuXNoKq3Q`.',
								},
								altText: {
									type: 'string',
									description:
										'The alternative text of the media, used for accessibility.',
								},
							},
							required: [],
						},
						article: {
							type: 'object',
							description:
								'A link to an article. LinkedIn does not scrape the URL, so the title, description and thumbnail must be provided. **Source** and **Title** are required when **Article** is provided.',
							properties: {
								source: { type: 'string', description: 'The URL of the article.' },
								description: {
									type: 'string',
									description:
										'The description of the article. Maximum 4086 characters.',
									maximum: 4086,
								},
								thumbnail: {
									type: 'string',
									description:
										'The URN of the thumbnail image, for example `urn:li:image:C49klciosC89`. Upload the image first.',
								},
								thumbnailAltText: {
									type: 'string',
									description:
										'The alternative text of the thumbnail. Maximum 4086 characters.',
									maximum: 4086,
								},
							},
							required: [],
						},
						poll: {
							type: 'object',
							description:
								'A poll. Only non-sponsored polls can be created. **Question**, **Options** and **Settings** are required when **Poll** is provided.',
							properties: {
								question: {
									type: 'string',
									description:
										'The question of the poll. Maximum 140 characters.',
									maximum: 140,
								},
								options: {
									type: 'array',
									description:
										'The poll options. A poll has between 2 and 4 options.',
									items: {
										type: 'object',
										description: 'A poll option.',
										properties: {
											text: {
												type: 'string',
												description:
													'The text of the option. Maximum 30 characters.',
												maximum: 30,
											},
										},
										required: [],
									},
								},
								settings: {
									type: 'object',
									description: 'The settings of the poll.',
									properties: {
										duration: {
											type: 'string',
											description: 'How long the poll is open for votes.',
											default: '',
											enum: [
												'',
												'ONE_DAY',
												'THREE_DAYS',
												'SEVEN_DAYS',
												'FOURTEEN_DAYS',
											],
										},
										voteSelectionType: {
											type: 'string',
											description:
												'The vote selection type. LinkedIn currently supports `SINGLE_VOTE` only. Defaults to `SINGLE_VOTE`.',
											default: '',
											enum: ['', 'SINGLE_VOTE'],
										},
										isVoterVisibleToAuthor: {
											type: 'boolean',
											description:
												'Whether the author can see who voted. Defaults to `true`. LinkedIn does not support `false`.',
										},
									},
									required: [],
								},
							},
							required: [],
						},
						multiImage: {
							type: 'object',
							description:
								'A post with multiple images. Only non-sponsored posts can be created. **Images** is required when **Multi image** is provided.',
							properties: {
								images: {
									type: 'array',
									description:
										'The images of the post. A multi image post has between 2 and 20 images.',
									items: {
										type: 'object',
										description: 'An uploaded image.',
										properties: {
											id: {
												type: 'string',
												description:
													'The URN of the image, for example `urn:li:image:C4D22AQFttWMAaIqHaa`. Upload the image first.',
											},
											altText: {
												type: 'string',
												description:
													'The alternative text of the image, used for accessibility.',
											},
										},
										required: [],
									},
								},
								altText: {
									type: 'string',
									description:
										'The alternative text of the content. Maximum 4086 characters.',
									maximum: 4086,
								},
							},
							required: [],
						},
						reference: {
							type: 'object',
							description:
								'A reference to an existing LinkedIn entity, used to post an event. **ID** is required when **Reference** is provided.',
							properties: {
								id: {
									type: 'string',
									description:
										'The URN of the referenced entity. `urn:li:event:{id}` for an external or in-person event, `urn:li:liveVideo:{id}` for a live video event (the `type.online.format.liveVideo.liveVideo` value of the event).',
								},
							},
							required: [],
						},
						carousel: {
							type: 'object',
							description:
								'A carousel of image cards. Only a dark post (**Ad context** set) can have it; organic carousels are not supported. **Cards** is required when **Carousel** is provided.',
							properties: {
								cards: {
									type: 'array',
									description: 'The cards of the carousel, between 2 and 10.',
									items: {
										type: 'object',
										description: 'One card of the carousel.',
										properties: {
											landingPage: {
												type: 'string',
												description:
													'URL opened when the card is clicked. Required by LinkedIn.',
											},
											media: {
												type: 'object',
												description:
													'The image of the card. Required by LinkedIn.',
												properties: {
													id: {
														type: 'string',
														description:
															'The URN of the image, for example `urn:li:image:C4E22AQGX_uq7mQBfAA`. Upload the image first.',
													},
													altText: {
														type: 'string',
														description:
															'The alternative text of the image, used for accessibility. Maximum 4086 characters.',
														maximum: 4086,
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
				reshareContext: {
					type: 'object',
					description: 'Set it to reshare an existing post.',
					properties: {
						parent: {
							type: 'string',
							description:
								'The URN of the post to reshare, for example `urn:li:share:6957408550713184256`.',
						},
					},
					required: [],
				},
				container: {
					type: 'string',
					description:
						'The URN of the container entity that contains the post. Leave empty if the post does not belong to a container.',
				},
				contentLandingPage: {
					type: 'string',
					description:
						'The web page that opens when a member clicks the content of the post.',
				},
				contentCallToActionLabel: {
					type: 'string',
					description:
						'The label of the call to action button associated with the content. `BUY_NOW` and `SHOP_NOW` require API version 202504 or later.',
					default: '',
					enum: [
						'',
						'APPLY',
						'DOWNLOAD',
						'VIEW_QUOTE',
						'LEARN_MORE',
						'SIGN_UP',
						'SUBSCRIBE',
						'REGISTER',
						'JOIN',
						'ATTEND',
						'REQUEST_DEMO',
						'SEE_MORE',
						'BUY_NOW',
						'SHOP_NOW',
					],
				},
				isReshareDisabledByAuthor: {
					type: 'boolean',
					description:
						'Whether resharing of the post is disabled. If `true`, the post cannot be reshared in any context. Defaults to `false`.',
				},
				adContext: {
					type: 'object',
					description:
						'Advertising metadata that makes the post a dark post (direct sponsored content, DSC). Omit it for an organic post. Set `dscAdAccount` and `dscStatus` together with `visibility` `PUBLIC` and `distribution.feedDistribution` `NONE`.',
					properties: {
						dscAdAccount: {
							type: 'string',
							description:
								'URN of the ad account that owns the direct sponsored content, for example `urn:li:sponsoredAccount:512427088`. Required by LinkedIn for a dark post.',
						},
						dscStatus: {
							type: 'string',
							description:
								'Whether the content can be served by the advertiser. Required by LinkedIn for a dark post; `ARCHIVED` cannot be undone.',
							default: '',
							enum: ['', 'ACTIVE', 'ARCHIVED'],
						},
						dscName: {
							type: 'string',
							description:
								'Plain-text name of the dark post shown in Campaign Manager. `dscAdType` and `isDsc` are read-only (LinkedIn derives them from the content) and are not accepted on create.',
						},
					},
					required: [],
				},
			},
			required: ['author', 'commentary', 'visibility', 'distribution'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The URN of the created post, for example `urn:li:share:6844785523593134080` or `urn:li:ugcPost:6844785523593124`. LinkedIn returns it in the `x-restli-id` response header.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getAdAccount',
		label: 'Get an ad account',
		description: 'Returns an ad account by its ID.',
		context:
			'---\nname: getAdAccount\ndescription: Returns an ad account by its ID.\n---\n\nCalls `GET /rest/adAccounts/{id}` once and returns the raw ad account.\n\n## Behaviour\n\n- Additional info fields (`referenceInfo`) are not requested, so the response contains the base ad account record only.\n- No transformation is applied to the request or the response.\n\nUse `searchAdAccounts` to find the IDs of the accounts the connected member can access.\n\nReference: [Fetch Ad Account](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-accounts?view=li-lms-2026-05#fetch-ad-account).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				id: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
			},
			required: ['id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'number', description: 'Unique numeric ID of the ad account.' },
				name: { type: 'string', description: 'Label of the ad account.' },
				type: {
					type: 'string',
					description:
						'Type of the ad account. Possible values: `BUSINESS`, `ENTERPRISE`.',
				},
				status: {
					type: 'string',
					description:
						'User-managed status of the ad account. Possible values: `ACTIVE`, `CANCELED`, `DRAFT`, `PENDING_DELETION`, `REMOVED`.',
				},
				currency: {
					type: 'string',
					description:
						'Three-letter ISO 4217 currency code of the account, for example `USD`.',
				},
				reference: {
					type: 'string',
					description:
						'URN of the entity on whose behalf the account advertises, `urn:li:person:{id}` or `urn:li:organization:{id}`.',
				},
				servingStatuses: {
					type: 'array',
					description:
						'System serving statuses. `RUNNABLE` when the account is eligible for serving, otherwise one or more reasons: `STOPPED`, `BILLING_HOLD`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `RESTRICTED_HOLD`, `INTERNAL_HOLD`.',
					items: { type: 'string', description: 'A serving status value.' },
				},
				test: { type: 'boolean', description: 'Whether the account is a test account.' },
				notifiedOnCampaignOptimization: {
					type: 'boolean',
					description:
						'Whether the campaign contact is notified about campaign optimization opportunities.',
				},
				notifiedOnCreativeApproval: {
					type: 'boolean',
					description:
						'Whether the creative contact is notified when a creative has been reviewed and approved.',
				},
				notifiedOnCreativeRejection: {
					type: 'boolean',
					description:
						'Whether the creative contact is notified when a creative has been rejected.',
				},
				notifiedOnEndOfCampaign: {
					type: 'boolean',
					description:
						'Whether the campaign contact is notified when an associated campaign has completed.',
				},
				notifiedOnNewFeaturesEnabled: {
					type: 'boolean',
					description:
						'Whether the account owner is notified about new Campaign Manager features.',
				},
				billingReference: {
					type: 'string',
					description:
						'URN of the billing object associated with the account. ENTERPRISE accounts only. Available from API version `202611`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
				},
				originatingCustomer: {
					type: 'string',
					description:
						'URN of the LinkedIn customer entity that originated the order, `urn:li:customer:{id}`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
				},
				productType: {
					type: 'string',
					description:
						'Source product type of the campaigns under the account. Possible values: `MARKETING_SOLUTIONS`, `TALENT_SOLUTIONS`, `LINKEDIN_ON_LINKEDIN`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
				},
				changeAuditStamps: {
					type: 'object',
					description: 'Creation and last modification stamps of the record.',
					properties: {
						created: {
							type: 'object',
							description: 'When and by whom the record was created.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
						lastModified: {
							type: 'object',
							description: 'When and by whom the record was last modified.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				version: {
					type: 'object',
					description: 'Version information of the entity.',
					properties: {
						versionTag: {
							type: 'string',
							description:
								'Version tag of the entity. It starts at `1` and increases by one with every update.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getAdAccountUser',
		label: 'Get an ad account user',
		description: 'Returns the role of a user in an ad account.',
		context:
			'---\nname: getAdAccountUser\ndescription: Returns the role of a user in an ad account.\n---\n\nCalls `GET /rest/adAccountUsers/(account:{accountUrn},user:{personUrn})` once and returns the raw ad account user record.\n\n## Behaviour\n\n- The record is addressed by a Rest.li 2.0 compound key `(account:...,user:...)`. Transformation: the colons of both URNs are percent-encoded (`urn%3Ali%3AsponsoredAccount%3A512427088`) in the path, as the protocol requires (the `account=...` form shown in some documentation samples is rejected with `400 Syntax exception in path variables`). Nothing else is changed.\n- LinkedIn answers `404` when the member has no role in the account.\n\nUse `listAdAccountUsers` to list every user of an account.\n\nReference: [Get Ad Account User](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-account-users?view=li-lms-2026-05#get-ad-account-user).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				account: {
					type: 'string',
					description:
						'URN of the ad account, for example `urn:li:sponsoredAccount:512427088`.',
				},
				user: {
					type: 'string',
					description:
						"URN of the member, for example `urn:li:person:_mVMF2Kp8p`. The connected member's own URN is returned by the LinkedIn `/rest/me` call.",
				},
			},
			required: ['account', 'user'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				account: {
					type: 'string',
					description: 'URN of the ad account, `urn:li:sponsoredAccount:{id}`.',
				},
				user: { type: 'string', description: 'URN of the member, `urn:li:person:{id}`.' },
				role: {
					type: 'string',
					description:
						'Role of the user in the account. Possible values: `ACCOUNT_BILLING_ADMIN`, `ACCOUNT_MANAGER`, `CAMPAIGN_MANAGER`, `CREATIVE_MANAGER`, `VIEWER`.',
				},
				changeAuditStamps: {
					type: 'object',
					description: 'Creation and last modification stamps of the record.',
					properties: {
						created: {
							type: 'object',
							description: 'When and by whom the record was created.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
						lastModified: {
							type: 'object',
							description: 'When and by whom the record was last modified.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				version: {
					type: 'object',
					description: 'Version information of the entity.',
					properties: {
						versionTag: {
							type: 'string',
							description:
								'Version tag of the entity. It starts at `1` and increases by one with every update.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getAudienceCounts',
		label: 'Get audience counts',
		description: 'Returns the active and total audience size for targeting criteria.',
		context:
			'---\nname: getAudienceCounts\ndescription: Returns the active and total audience size for targeting criteria.\n---\n\nCalls the LinkedIn audience counts **targetingCriteriaV2 finder** once and returns the raw response. The finder is a read, but it is sent as `POST /rest/audienceCounts` with the header `X-HTTP-Method-Override: GET` and the finder parameters in an `application/x-www-form-urlencoded` body (`q=targetingCriteriaV2&targetingCriteria=(...)`), the tunnelling LinkedIn supports for long queries: as a `GET` query string the same criteria fail at about 200 entity URNs (`431 Request Header Fields Too Large`, `414 URI Too Long` at 800). The body form was verified with 800 URNs.\n\n## Behaviour\n\n- Transformation: the `targetingCriteria` object is serialized into the Rest.li 2.0 reduced notation (`(include:(and:List((or:(urn%3Ali%3AadTargetingFacet%3Alocations:List(urn%3Ali%3Ageo%3A102221843))))))`) with facet and entity URNs percent-encoded, as the API requires, and placed in the raw body string (not form-encoded a second time: LinkedIn reads the body value literally). Nothing else is changed.\n- A campaign needs an audience of at least 300 members; `total` is `0` below that threshold.\n- Any token of an application approved for the Marketing API can call it; no extra permission is requested.\n\nUse `searchAdTargetingEntities` to find entity URNs for the facets, then pass the same `targetingCriteria` to `createCampaign` or `updateCampaign`.\n\nReference: [Audience Counts](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/advertising-targeting/audience-counts?view=li-lms-2026-05).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				targetingCriteria: {
					description:
						'Targeting criteria of the campaign in the vendor format: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN (for example `urn:li:adTargetingFacet:locations`) to an array of entity URNs (for example `urn:li:geo:103644278`). Example: `{"include":{"and":[{"or":{"urn:li:adTargetingFacet:locations":["urn:li:geo:103644278"]}},{"or":{"urn:li:adTargetingFacet:interfaceLocales":["urn:li:locale:en_US"]}}]}}`. For a count any combination of facets is accepted (the LinkedIn sample uses `locations` and `skills`); `interfaceLocales` is required only when the same criteria are saved on a campaign.',
				},
			},
			required: ['targetingCriteria'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'Audience counts for the targeting criteria. One element.',
					items: {
						type: 'object',
						description: 'Audience count result.',
						properties: {
							active: {
								type: 'number',
								description:
									'Active audience count: members more likely to visit LinkedIn.',
							},
							total: {
								type: 'number',
								description:
									'Total audience count, a rounded approximation. `0` when the audience is smaller than 300 members.',
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description: 'Index-based paging information of the response.',
					properties: {
						count: {
							type: 'number',
							description: 'Number of elements requested for this page.',
						},
						start: {
							type: 'number',
							description: 'Zero-based index of the first element of this page.',
						},
						total: {
							type: 'number',
							description:
								'Total number of matching elements, when LinkedIn returns it.',
						},
						links: {
							type: 'array',
							description: 'Paging links. Usually empty.',
							items: { description: 'A paging link object.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getCampaign',
		label: 'Get a campaign',
		description: 'Returns a campaign of an ad account by its ID.',
		context:
			'---\nname: getCampaign\ndescription: Returns a campaign of an ad account by its ID.\n---\n\nCalls `GET /rest/adAccounts/{adAccountId}/adCampaigns/{id}` once and returns the raw campaign.\n\n## Behaviour\n\n- Additional info fields (`accountInfo`, `campaignGroupInfo`, `associatedEntityInfo`) are not requested.\n- `targetingCriteria` is returned in the vendor format, an object keyed by ad targeting facet URNs.\n- No transformation is applied to the request or the response.\n\nCall this endpoint before `updateCampaign` to read the current values, and before reactivating a `COMPLETED` campaign to read its original `runSchedule.start`, which must be resent unchanged. The two calls are not chained.\n\nReference: [Get a Campaign](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaigns?view=li-lms-2026-05#get-a-campaign).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				id: {
					type: 'number',
					description: 'Numeric ID of the campaign, for example `360035215`.',
				},
			},
			required: ['adAccountId', 'id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'number', description: 'Numeric ID of the campaign.' },
				account: {
					type: 'string',
					description: 'URN of the ad account, `urn:li:sponsoredAccount:{id}`.',
				},
				campaignGroup: {
					type: 'string',
					description: 'URN of the campaign group, `urn:li:sponsoredCampaignGroup:{id}`.',
				},
				name: { type: 'string', description: 'Name of the campaign.' },
				type: {
					type: 'string',
					description:
						'Campaign type. Possible values: `TEXT_AD`, `SPONSORED_UPDATES`, `SPONSORED_INMAILS`, `DYNAMIC`.',
				},
				format: {
					type: 'string',
					description:
						'Ad format of the campaign. Possible values: `CAROUSEL`, `FOLLOW_COMPANY`, `JOBS`, `SINGLE_VIDEO`, `SPONSORED_INMAIL`, `SPONSORED_MESSAGE`, `SPONSORED_UPDATE_EVENT`, `SPOTLIGHT`, `STANDARD_UPDATE`, `TEXT_AD`, or `UNSUPPORTED` for legacy creatives.',
				},
				status: {
					type: 'string',
					description:
						'User-managed status. Possible values: `ACTIVE`, `PAUSED`, `ARCHIVED`, `COMPLETED`, `CANCELED`, `DRAFT`, `PENDING_DELETION`, `REMOVED`.',
				},
				objectiveType: {
					type: 'string',
					description:
						'Objective of the campaign. Possible values: `BRAND_AWARENESS`, `ENGAGEMENT`, `JOB_APPLICANTS`, `LEAD_GENERATION`, `WEBSITE_CONVERSIONS`, `WEBSITE_VISIT`, `VIDEO_VIEWS`.',
				},
				costType: {
					type: 'string',
					description: 'Pricing model. Possible values: `CPM`, `CPC`, `CPV`.',
				},
				optimizationTargetType: {
					type: 'string',
					description:
						'How spending is optimized. Possible values: `NONE`, `ENHANCED_CONVERSION`, `MAX_IMPRESSION`, `MAX_CLICK`, `MAX_CONVERSION`, `MAX_VIDEO_VIEW`, `MAX_LEAD`, `MAX_QUALIFIED_LEAD`, `MAX_REACH`, `TARGET_COST_PER_CLICK`, `TARGET_COST_PER_IMPRESSION`, `TARGET_COST_PER_VIDEO_VIEW`, `CAP_COST_AND_MAXIMIZE_CLICKS`, `CAP_COST_AND_MAXIMIZE_IMPRESSIONS`, `CAP_COST_AND_MAXIMIZE_VIDEO_VIEWS`, `CAP_COST_AND_MAXIMIZE_LEADS`.',
				},
				creativeSelection: {
					type: 'string',
					description:
						'How creatives are rotated. Possible values: `ROUND_ROBIN`, `OPTIMIZED`.',
				},
				pacingStrategy: {
					type: 'string',
					description:
						'Spend pacing strategy. Possible values: `LIFETIME`, `ACCELERATED`. Absent when the campaign is paced on the daily forecast.',
				},
				storyDeliveryEnabled: {
					type: 'boolean',
					description: 'Whether the campaign delivers to stories. Read-only.',
				},
				politicalIntent: {
					type: 'string',
					description:
						'Political advertising declaration. Possible values: `POLITICAL`, `NOT_POLITICAL`, `NOT_DECLARED`.',
				},
				associatedEntity: {
					type: 'string',
					description:
						'URN of the beneficiary of the campaign, for example `urn:li:organization:{id}`.',
				},
				audienceExpansionEnabled: {
					type: 'boolean',
					description: 'Whether Audience Expansion is enabled.',
				},
				offsiteDeliveryEnabled: {
					type: 'boolean',
					description: 'Whether the campaign is served on the LinkedIn Audience Network.',
				},
				connectedTelevisionOnly: {
					type: 'boolean',
					description: 'Whether the campaign is a Connected TV only campaign.',
				},
				test: {
					type: 'boolean',
					description: 'Whether the campaign belongs to a test account.',
				},
				dailyBudget: {
					type: 'object',
					description: 'Maximum amount to spend per day (UTC).',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				totalBudget: {
					type: 'object',
					description: 'Maximum amount to spend over the life of the campaign.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				unitCost: {
					type: 'object',
					description:
						'Bid, target cost or cost cap per click, impression or other event, depending on the pricing model.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				locale: {
					type: 'object',
					description: 'Locale of the campaign.',
					properties: {
						language: {
							type: 'string',
							description:
								'Lowercase two-letter ISO 639 language code, for example `en`.',
						},
						country: {
							type: 'string',
							description:
								'Uppercase two-letter ISO 3166 country code, for example `US`.',
						},
					},
					required: [],
				},
				runSchedule: {
					type: 'object',
					description: 'Scheduled date range in which the entity runs.',
					properties: {
						start: {
							type: 'number',
							description:
								'Inclusive start timestamp in milliseconds since the epoch.',
						},
						end: {
							type: 'number',
							description:
								'Exclusive end timestamp in milliseconds since the epoch. Not present for an open-ended schedule.',
						},
					},
					required: [],
				},
				targetingCriteria: {
					description:
						'Targeting criteria of the campaign: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN to an array of entity URNs.',
				},
				targeting: {
					type: 'object',
					description:
						'Deprecated. Legacy targeting of campaigns created before `targetingCriteria`; LinkedIn still returns it for such campaigns. Absent once a campaign uses `targetingCriteria`.',
					properties: {
						includedTargetingFacets: {
							description:
								'Deprecated. Object keyed by facet name with the included entity values.',
						},
						excludedTargetingFacets: {
							description:
								'Deprecated. Object keyed by facet name with the excluded entity values.',
						},
					},
					required: [],
				},
				offsitePreferences: {
					type: 'object',
					description: 'LinkedIn Audience Network placement preferences.',
					properties: {
						iabCategories: {
							type: 'object',
							description:
								'IAB categories the campaign is served on or excluded from. Exclude takes precedence over include.',
							properties: {
								include: {
									type: 'array',
									description:
										'IAB category URNs to serve on, for example `urn:li:iabCategory:IAB5`.',
									items: { type: 'string', description: 'An IAB category URN.' },
								},
								exclude: {
									type: 'array',
									description:
										'IAB category URNs to exclude, for example `urn:li:iabCategory:IAB20`.',
									items: { type: 'string', description: 'An IAB category URN.' },
								},
							},
							required: [],
						},
						publisherRestrictionFiles: {
							type: 'object',
							description:
								'Uploaded publisher files with web domains or app store URLs. Only allowlists are accepted in `include` and only blocklists in `exclude`.',
							properties: {
								include: {
									type: 'array',
									description:
										'Publisher file URNs to serve on, `urn:li:adPublisherFile:{id}`.',
									items: { type: 'string', description: 'A publisher file URN.' },
								},
								exclude: {
									type: 'array',
									description:
										'Publisher file URNs not to serve on, `urn:li:adPublisherFile:{id}`.',
									items: { type: 'string', description: 'A publisher file URN.' },
								},
							},
							required: [],
						},
					},
					required: [],
				},
				optimizationPreference: {
					type: 'object',
					description:
						'Additional optimization customization on top of the optimization target type.',
					properties: {
						frequencyOptimizationPreference: {
							type: 'object',
							description:
								'Frequency cap of the campaign. Supported for the `BRAND_AWARENESS` objective.',
							properties: {
								optimizationType: {
									type: 'string',
									description:
										'Type of frequency optimization. Possible value: `MAX_FREQUENCY`.',
								},
								frequency: {
									type: 'number',
									description:
										'Maximum number of times the campaign is shown to a member in the time span. Between 3 and 30 for `MAX_FREQUENCY`.',
								},
								timeSpan: {
									type: 'object',
									description: 'Time span of the frequency rule.',
									properties: {
										duration: {
											type: 'number',
											description:
												'Length of the time span. Allowed value: `7`.',
										},
										unit: {
											type: 'string',
											description:
												'Unit of the duration. Allowed value: `DAY`.',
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
				servingStatuses: {
					type: 'array',
					description:
						'System-controlled serving statuses, for example `RUNNABLE`, `STOPPED`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `CAMPAIGN_START_DATE_HOLD`, `CAMPAIGN_END_DATE_HOLD`, `CAMPAIGN_TOTAL_BUDGET_HOLD`, `CAMPAIGN_AUDIENCE_COUNT_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_STATUS_HOLD`, `BILLING_HOLD`, `ACCOUNT_END_DATE_HOLD`.',
					items: { type: 'string', description: 'A serving status value.' },
				},
				changeAuditStamps: {
					type: 'object',
					description: 'Creation and last modification stamps of the record.',
					properties: {
						created: {
							type: 'object',
							description: 'When and by whom the record was created.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
						lastModified: {
							type: 'object',
							description: 'When and by whom the record was last modified.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				version: {
					type: 'object',
					description: 'Version information of the entity.',
					properties: {
						versionTag: {
							type: 'string',
							description:
								'Version tag of the entity. It starts at `1` and increases by one with every update.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getCampaignGroup',
		label: 'Get a campaign group',
		description: 'Returns a campaign group of an ad account by its ID.',
		context:
			'---\nname: getCampaignGroup\ndescription: Returns a campaign group of an ad account by its ID.\n---\n\nCalls `GET /rest/adAccounts/{adAccountId}/adCampaignGroups/{id}` once and returns the raw campaign group.\n\n## Behaviour\n\n- Additional info fields (`accountInfo`) are not requested.\n- No transformation is applied to the request or the response.\n\nUse `searchCampaignGroups` to find campaign group IDs.\n\nReference: [Get a Campaign Group](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaign-groups?view=li-lms-2026-05#get-a-campaign-group).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				id: {
					type: 'number',
					description: 'Numeric ID of the campaign group, for example `600360846`.',
				},
			},
			required: ['adAccountId', 'id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'number', description: 'Numeric ID of the campaign group.' },
				account: {
					type: 'string',
					description:
						'URN of the ad account the campaign group belongs to, `urn:li:sponsoredAccount:{id}`.',
				},
				name: { type: 'string', description: 'Name of the campaign group.' },
				status: {
					type: 'string',
					description:
						'User-managed status. Possible values: `ACTIVE`, `ARCHIVED`, `CANCELED`, `DRAFT`, `PAUSED`, `PENDING_DELETION`, `REMOVED`.',
				},
				runSchedule: {
					type: 'object',
					description: 'Scheduled date range in which the entity runs.',
					properties: {
						start: {
							type: 'number',
							description:
								'Inclusive start timestamp in milliseconds since the epoch.',
						},
						end: {
							type: 'number',
							description:
								'Exclusive end timestamp in milliseconds since the epoch. Not present for an open-ended schedule.',
						},
					},
					required: [],
				},
				totalBudget: {
					type: 'object',
					description:
						'Maximum amount to spend across all campaigns of the group for its duration, or the shared budget when budget optimization is `DYNAMIC`.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				dailyBudget: {
					type: 'object',
					description:
						'Daily budget shared among the campaigns of the group. Only present when `budgetOptimization.budgetOptimizationStrategy` is `DYNAMIC`.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				servingStatuses: {
					type: 'array',
					description:
						'System-controlled serving statuses: `RUNNABLE`, `STOPPED`, `BILLING_HOLD`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`.',
					items: { type: 'string', description: 'A serving status value.' },
				},
				backfilled: {
					type: 'boolean',
					description:
						'Whether the group was created by the system to backfill existing campaigns (the default group of an account).',
				},
				test: {
					type: 'boolean',
					description: 'Whether the campaign group belongs to a test account.',
				},
				allowedCampaignTypes: {
					type: 'array',
					description:
						'Campaign types allowed in the group. Returned only for ENTERPRISE accounts. Values: `TEXT_AD`, `SPONSORED_UPDATES`, `SPONSORED_INMAILS`, `DYNAMIC`.',
					items: { type: 'string', description: 'A campaign type value.' },
				},
				objectiveType: {
					type: 'string',
					description:
						'Objective of the campaign group, inherited by its campaigns. Possible values: `BRAND_AWARENESS`, `ENGAGEMENT`, `JOB_APPLICANTS`, `LEAD_GENERATION`, `WEBSITE_CONVERSIONS`, `WEBSITE_VISIT`, `VIDEO_VIEWS`.',
				},
				budgetOptimization: {
					type: 'object',
					description: 'Budget optimization settings of the group.',
					properties: {
						bidStrategy: {
							type: 'string',
							description:
								'Bidding strategy shared by the campaigns of the group. Possible values: `MAXIMUM_DELIVERY`, `MANUAL`, `COST_CAP`.',
						},
						budgetOptimizationStrategy: {
							type: 'string',
							description:
								'How the budget is allocated across campaigns. Possible value: `DYNAMIC`.',
						},
					},
					required: [],
				},
				beneficiaryReference: {
					type: 'object',
					description:
						'Beneficiary of the campaign group (enterprise accounts). Exactly one member is set. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
					properties: {
						company: {
							type: 'string',
							description: 'Company URN of the beneficiary, `urn:li:company:{id}`.',
						},
						organization: {
							type: 'string',
							description:
								'Organization URN of the beneficiary, `urn:li:organization:{id}`.',
						},
					},
					required: [],
				},
				billingReference: {
					type: 'string',
					description:
						'URN of the billing object. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
				},
				billingParentReference: {
					type: 'string',
					description:
						'URN of the parent of the billing object. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
				},
				buyingType: {
					type: 'string',
					description:
						'Whether the campaigns participate in an auction or have reserved inventory. Possible values: `AUCTION`, `RESERVATION`. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
				},
				changeAuditStamps: {
					type: 'object',
					description: 'Creation and last modification stamps of the record.',
					properties: {
						created: {
							type: 'object',
							description: 'When and by whom the record was created.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
						lastModified: {
							type: 'object',
							description: 'When and by whom the record was last modified.',
							properties: {
								time: {
									type: 'number',
									description: 'Timestamp in milliseconds since the epoch.',
								},
								actor: {
									type: 'string',
									description:
										'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
								},
								impersonator: {
									type: 'string',
									description:
										'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				version: {
					type: 'object',
					description: 'Version information of the entity.',
					properties: {
						versionTag: {
							type: 'string',
							description:
								'Version tag of the entity. It starts at `1` and increases by one with every update.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getCreative',
		label: 'Get a creative',
		description: 'Returns a creative of an ad account by its URN.',
		context:
			'---\nname: getCreative\ndescription: Returns a creative of an ad account by its URN.\n---\n\nCalls `GET /rest/adAccounts/{adAccountId}/creatives/{creativeUrn}` once and returns the raw creative.\n\n## Behaviour\n\n- Transformation: the colons of the creative URN are percent-encoded in the path (`urn%3Ali%3AsponsoredCreative%3A119962155`), as Rest.li 2.0 requires. Nothing else is changed.\n- `fields` projects the response to the listed fields and is appended to the URL as written, because LinkedIn rejects a percent-encoded comma in it. The derived `metadata` field is only available on API version 202610 and later, while this app sends `LinkedIn-Version: 202605`, so do not request it.\n- `review` is absent while the creative is in `DRAFT`; `servingHoldReasons` is absent while the creative is serving.\n\nUse `searchCreatives` to find creative URNs.\n\nReference: [Get a Creative](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-creatives?view=li-lms-2026-05#get-a-creative).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				id: {
					type: 'string',
					description:
						'URN of the creative, for example `urn:li:sponsoredCreative:119962155`.',
				},
				fields: {
					type: 'string',
					description:
						"Comma-separated list of fields to return, for example `id,intendedStatus,metadata`. Omit to return the whole creative. `metadata` exists only on API version 202610 and later; requesting it on the app's version (202605) fails with `400`.",
				},
			},
			required: ['adAccountId', 'id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description: 'URN of the creative, `urn:li:sponsoredCreative:{id}`.',
				},
				account: {
					type: 'string',
					description: 'URN of the ad account, `urn:li:sponsoredAccount:{id}`.',
				},
				campaign: {
					type: 'string',
					description: 'URN of the campaign, `urn:li:sponsoredCampaign:{id}`.',
				},
				name: {
					type: 'string',
					description: 'Name of the creative set by the advertiser.',
				},
				intendedStatus: {
					type: 'string',
					description:
						'Status intended by the advertiser. The parent campaign status overrides it in effect. Possible values: `ACTIVE`, `PAUSED`, `DRAFT`, `ARCHIVED`, `CANCELED`, `PENDING_DELETION`, `REMOVED`.',
				},
				isServing: {
					type: 'boolean',
					description: 'Whether the creative is currently being served.',
				},
				isTest: {
					type: 'boolean',
					description: 'Whether the creative belongs to a test account.',
				},
				content: {
					description:
						'Content of the creative as a union object: `reference` (URN of the sponsored post or InMail content), `eventAd` (`post`, `event`, `directSponsoredContent`, `preEventRegistrationImage`, `hidePreviewVideo`, `contentAuthor`), `textAd`, dynamic ad members, or the read-only `standardUpdateAd` / `videoAd` members on newer API versions.',
				},
				leadgenCallToAction: {
					type: 'object',
					description: 'Call-to-action of a Lead Generation creative.',
					properties: {
						destination: {
							type: 'string',
							description:
								'URN of the lead gen form that is the destination of the call-to-action button, `urn:li:adForm:{id}`.',
						},
						label: {
							type: 'string',
							description:
								'Label of the call-to-action button. Possible values: `APPLY`, `DOWNLOAD`, `VIEW_QUOTE`, `LEARN_MORE`, `SIGN_UP`, `SUBSCRIBE`, `REGISTER`, `REQUEST_DEMO`, `JOIN`, `ATTEND`, `UNLOCK_FULL_DOCUMENT`, `SHOP_NOW`, `BUY_NOW`, `SEE_MORE`.',
						},
					},
					required: [],
				},
				review: {
					type: 'object',
					description: 'Creative review status. Absent while the creative is in `DRAFT`.',
					properties: {
						status: {
							type: 'string',
							description:
								'Review status. Possible values: `PENDING`, `APPROVED`, `REJECTED`, `NEEDS_REVIEW`.',
						},
						rejectionReasons: {
							type: 'array',
							description:
								'Reasons for rejecting the creative, as values of the LinkedIn rejection reason list.',
							items: { type: 'string', description: 'A rejection reason value.' },
						},
					},
					required: [],
				},
				servingHoldReasons: {
					type: 'array',
					description:
						'Reasons why the creative is not serving. Absent when the creative is serving. Possible values: `STOPPED`, `UNDER_REVIEW`, `REJECTED`, `FORM_HOLD`, `PROCESSING`, `PROCESSING_FAILED`, `REFERRED_CONTENT_QUALITY_HOLD`, `JOB_POSTING_ON_HOLD`, `JOB_POSTING_INVALID`, `CAMPAIGN_STOPPED`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `CAMPAIGN_START_DATE_HOLD`, `CAMPAIGN_END_DATE_HOLD`, `CAMPAIGN_TOTAL_BUDGET_HOLD`, `CAMPAIGN_AUDIENCE_COUNT_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_STATUS_HOLD`, `ACCOUNT_SERVING_HOLD`.',
					items: { type: 'string', description: 'A serving hold reason value.' },
				},
				metadata: {
					type: 'object',
					description:
						'Ad-format specific descriptive metadata, returned only when requested in `fields` on API version 202610 or later.',
					properties: {
						adFormat: {
							type: 'string',
							description:
								'Ad format of the creative, for example `TEXT_AD` or `SPONSORED_VIDEO`.',
						},
						adHeadline: { type: 'string', description: 'Headline of the ad.' },
						adIntroductionText: {
							type: 'string',
							description: 'Introductory text of the ad.',
						},
						adLine: { type: 'string', description: 'Supporting body text of the ad.' },
						assetURL: {
							type: 'string',
							description: 'URL of the primary visual asset of the ad.',
						},
						landingPage: {
							type: 'string',
							description: 'Destination URL opened when a member clicks the ad.',
						},
					},
					required: [],
				},
				createdAt: {
					type: 'number',
					description: 'Creation time in milliseconds since the epoch.',
				},
				createdBy: {
					type: 'string',
					description: 'URN of the person who created the creative.',
				},
				lastModifiedAt: {
					type: 'number',
					description: 'Last modification time in milliseconds since the epoch.',
				},
				lastModifiedBy: {
					type: 'string',
					description: 'URN of the person who last modified the creative.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getEvent',
		label: 'Get an event',
		description: 'Returns a LinkedIn event by its ID.',
		context:
			'---\nname: getEvent\ndescription: Returns a LinkedIn event by its ID.\n---\n\nCalls `GET /rest/events/{id}` once and returns the event.\n\n## Behaviour\n\n- Transformation: event IDs exceed the largest integer JavaScript represents exactly (for example `7246559654799892480`), so the response is read as text and every number whose key ends in `id` is converted to a string before the JSON is parsed. The values are otherwise unchanged; `id` is therefore a string.\n- An event can be fetched only after it has been posted; `startsAt` and `endsAt` are milliseconds since the epoch.\n- The connected member needs the `r_events` permission and an administrator role on the organizing page.\n\nUse it to check an event (`ugcPost`, `type`, `startsAt`) before promoting it with `createCampaign` and `createCreative`.\n\nReference: [Fetch an Event](https://learn.microsoft.com/en-us/linkedin/marketing/event-management/events?view=li-lms-2026-05#fetch-an-event).\n',
		accounts: {
			linkedin2: { scope: ['r_events'] },
			'linkedin-openid': { scope: ['r_events'] },
		},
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
				id: {
					type: 'string',
					description:
						'ID of the event, for example `7246559654799892480`. Pass it as a string: event IDs are larger than the numbers JavaScript can represent exactly.',
				},
			},
			required: ['id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'ID of the event as a string. LinkedIn returns it as a number larger than JavaScript can represent exactly, so this endpoint keeps it as a string.',
				},
				name: {
					type: 'object',
					description: 'Name of the event.',
					properties: {
						localized: {
							description:
								'Map of locale key (for example `en_US`) to the text in that locale.',
						},
						preferredLocale: {
							type: 'object',
							description: 'Preferred locale of the text.',
							properties: {
								language: {
									type: 'string',
									description:
										'Lowercase two-letter ISO 639 language code, for example `en`.',
								},
								country: {
									type: 'string',
									description:
										'Uppercase two-letter ISO 3166 country code, for example `US`.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				description: {
					type: 'object',
					description: 'Description of the event. Absent when none was provided.',
					properties: {
						localized: {
							description:
								'Map of locale key (for example `en_US`) to the text in that locale.',
						},
						preferredLocale: {
							type: 'object',
							description: 'Preferred locale of the text.',
							properties: {
								language: {
									type: 'string',
									description:
										'Lowercase two-letter ISO 639 language code, for example `en`.',
								},
								country: {
									type: 'string',
									description:
										'Uppercase two-letter ISO 3166 country code, for example `US`.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				organizer: {
					type: 'string',
					description:
						'URN of the organizer, `urn:li:person:{id}` or `urn:li:organization:{id}`.',
				},
				vanityName: {
					type: 'string',
					description: 'URL-friendly identifier of the event, unique across all events.',
				},
				startsAt: {
					type: 'number',
					description: 'Start time in milliseconds since the epoch.',
				},
				type: {
					type: 'object',
					description:
						'Whether the event is online or in person. Exactly one member is present.',
					properties: {
						online: {
							type: 'object',
							description: 'Online event.',
							properties: {
								format: {
									type: 'object',
									description: 'Streaming format. Exactly one member is present.',
									properties: {
										liveVideo: {
											type: 'object',
											description: 'Event streamed live on LinkedIn.',
											properties: {
												endsAt: {
													type: 'number',
													description:
														'End time in milliseconds since the epoch.',
												},
												liveVideo: {
													type: 'string',
													description:
														'URN of the live video. Present only in create responses.',
												},
												testEvent: {
													type: 'boolean',
													description:
														'Whether the event is a test event visible only to the organization admins.',
												},
											},
											required: [],
										},
										external: {
											type: 'object',
											description: 'Event streamed on an external website.',
											properties: {
												endsAt: {
													type: 'number',
													description:
														'End time in milliseconds since the epoch.',
												},
												url: {
													type: 'string',
													description:
														'URL of the external page hosting the event.',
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
						inPerson: {
							type: 'object',
							description: 'Event held at a physical location.',
							properties: {
								endsAt: {
									type: 'number',
									description: 'End time in milliseconds since the epoch.',
								},
								address: {
									type: 'object',
									description: 'Postal address of the venue.',
									properties: {
										line1: {
											type: 'string',
											description: 'First line of the street address.',
										},
										line2: {
											type: 'string',
											description: 'Second line of the street address.',
										},
										city: { type: 'string', description: 'City of the venue.' },
										geographicArea: {
											type: 'string',
											description: 'State, province or region of the venue.',
										},
										postalCode: {
											type: 'string',
											description: 'Postal code of the venue.',
										},
										country: {
											type: 'string',
											description:
												'Two-letter ISO 3166-1 country code, for example `US`.',
										},
									},
									required: [],
								},
								url: {
									type: 'string',
									description:
										'URL of an external page with information about the event.',
								},
								venueDetails: {
									type: 'object',
									description: 'Additional details about the venue.',
									properties: {
										localized: {
											description:
												'Map of locale key (for example `en_US`) to the text in that locale.',
										},
										preferredLocale: {
											type: 'object',
											description: 'Preferred locale of the text.',
											properties: {
												language: {
													type: 'string',
													description:
														'Lowercase two-letter ISO 639 language code, for example `en`.',
												},
												country: {
													type: 'string',
													description:
														'Uppercase two-letter ISO 3166 country code, for example `US`.',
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
				backgroundImage: {
					type: 'string',
					description: 'URN of the background image asset.',
				},
				leadGenFormSpec: {
					type: 'object',
					description: 'How a lead generation form was attached at creation.',
					properties: {
						privacyPolicyUrl: {
							type: 'string',
							description:
								'Privacy policy URL of a form generated from the template.',
						},
						leadGenForm: {
							type: 'string',
							description: 'URN of the pre-existing lead generation form.',
						},
					},
					required: [],
				},
				leadGenForm: {
					type: 'string',
					description: 'Versioned URN of the lead generation form attached to the event.',
				},
				discoveryMode: {
					type: 'string',
					description:
						'How the event can be discovered. Possible values: `LISTED`, `URL_ONLY`.',
				},
				ugcPost: {
					type: 'string',
					description:
						'URN of the LinkedIn post associated with the event, set when the event is posted.',
				},
				hasDarkUgc: {
					type: 'boolean',
					description:
						'Whether the event is backed only by a dark post created through sponsored ad workflows (API version 202605 and later).',
				},
				created: {
					type: 'object',
					description: 'When and by whom the event was created.',
					properties: {
						time: {
							type: 'number',
							description: 'Timestamp in milliseconds since the epoch.',
						},
						actor: {
							type: 'string',
							description:
								'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
						},
						impersonator: {
							type: 'string',
							description:
								'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
						},
					},
					required: [],
				},
				lastModified: {
					type: 'object',
					description: 'When and by whom the event was last modified.',
					properties: {
						time: {
							type: 'number',
							description: 'Timestamp in milliseconds since the epoch.',
						},
						actor: {
							type: 'string',
							description:
								'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
						},
						impersonator: {
							type: 'string',
							description:
								'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'getPost',
		label: 'Get a post',
		description: 'Retrieves a post (organic or dark post) by its URN.',
		context:
			'---\nname: getPost\ndescription: Retrieves a post (organic or dark post) by its URN.\n---\n\nRetrieves one post with `GET /rest/posts/{postUrn}` ([Posts API](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api?view=li-lms-2026-05#get-posts-by-urn)). Pass the URN of the post (`urn:li:share:{id}` or `urn:li:ugcPost:{id}`) as **Post URN**; the endpoint URL-encodes it as required by Rest.li protocol 2.0.\n\n## Behaviour\n\n- Use it to read the post behind a creative: `getCreative` or `searchCreatives` return the post URN in `content.reference`. A dark post (direct sponsored content) carries its ad account, type and status in `adContext`; an organic post has no `adContext`.\n- Reading posts of a company page requires the Administrator, Direct sponsored content poster or Content admin role on that page.\n- By default LinkedIn returns the published version (**View context** `READER`). Use `AUTHOR` to retrieve the latest version, for example an unpublished draft.\n- Transformation: the post URN is URL-encoded in the path, as Rest.li 2.0 requires. Nothing else is changed; the response body is returned as LinkedIn sends it; timestamps are milliseconds since the epoch and media are returned as URNs only.\n',
		accounts: {
			linkedin2: { scope: ['r_organization_social'] },
			'linkedin-openid': { scope: ['r_organization_social'] },
		},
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
				postUrn: {
					type: 'string',
					description:
						'The URN of the post, for example `urn:li:ugcPost:6856810298419044352` or `urn:li:share:6844785523593134080`.',
				},
				viewContext: {
					type: 'string',
					description:
						'The context in which the post is viewed. `READER` returns the published version visible to a general audience. `AUTHOR` returns the latest version, which can be unpublished (`DRAFT` or `PROCESSING`). LinkedIn defaults to `READER`.',
					default: '',
					enum: ['', 'READER', 'AUTHOR'],
				},
			},
			required: ['postUrn'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The URN of the post, for example `urn:li:share:6844785523593134080` or `urn:li:ugcPost:6856810298419044352`.',
				},
				author: {
					type: 'string',
					description:
						'The URN of the author of the post. A person or an organization URN.',
				},
				commentary: {
					type: 'string',
					description:
						'The text of the post in little Text Format. Mentions and hashtags are returned in that format.',
				},
				visibility: {
					type: 'string',
					description:
						'Who can see the post: `PUBLIC`, `CONNECTIONS`, `LOGGED_IN` or `CONTAINER`.',
				},
				lifecycleState: {
					type: 'string',
					description:
						'The state of the post: `DRAFT`, `PUBLISHED`, `PUBLISH_REQUESTED` or `PUBLISH_FAILED`.',
				},
				lifecycleStateInfo: {
					type: 'object',
					description: 'Additional information about the lifecycle state.',
					properties: {
						isEditedByAuthor: {
							type: 'boolean',
							description: 'Whether the author edited the post after publishing.',
						},
						contentStatus: {
							type: 'string',
							description:
								'The processing status of the content: `PENDING`, `PROCESSING` or `FAILED`. Empty once the content is processed.',
						},
						reviewStatus: {
							type: 'string',
							description:
								'The review status of the post: `PENDING`, `PROCESSING` or `FAILED`. Empty once the review is complete.',
						},
					},
					required: [],
				},
				distribution: {
					type: 'object',
					description: 'Distribution of the post within LinkedIn and externally.',
					properties: {
						feedDistribution: {
							type: 'string',
							description:
								'Where the post is distributed within LinkedIn: `MAIN_FEED` or `NONE`.',
						},
						targetEntities: {
							type: 'array',
							description: 'The intended audience of the post.',
							items: {
								type: 'object',
								description:
									'A set of targeting facets. Each facet is a list of URNs.',
								properties: {
									degrees: {
										type: 'array',
										description: 'Standardized degrees targeted.',
										items: { type: 'string', description: 'A degree URN.' },
									},
									fieldsOfStudy: {
										type: 'array',
										description: 'Standardized fields of study targeted.',
										items: {
											type: 'string',
											description: 'A field of study URN.',
										},
									},
									industries: {
										type: 'array',
										description: 'Industries targeted.',
										items: { type: 'string', description: 'An industry URN.' },
									},
									interfaceLocales: {
										type: 'array',
										description: 'Interface locales targeted.',
										items: {
											type: 'string',
											description: 'An interface locale.',
										},
									},
									jobFunctions: {
										type: 'array',
										description: 'Job functions targeted.',
										items: {
											type: 'string',
											description: 'A job function URN.',
										},
									},
									geoLocations: {
										type: 'array',
										description: 'Geographic locations targeted.',
										items: { type: 'string', description: 'A geo URN.' },
									},
									organizations: {
										type: 'array',
										description: 'School organizations targeted.',
										items: {
											type: 'string',
											description: 'An organization URN.',
										},
									},
									seniorities: {
										type: 'array',
										description: 'Seniority levels targeted.',
										items: { type: 'string', description: 'A seniority URN.' },
									},
									staffCountRanges: {
										type: 'array',
										description: 'Organization sizes targeted.',
										items: {
											type: 'string',
											description:
												'A staff count range, for example `SIZE_11_TO_50`.',
										},
									},
								},
								required: [],
							},
						},
						thirdPartyDistributionChannels: {
							type: 'array',
							description:
								'External channels the post is distributed to. Empty when the post is not distributed externally.',
							items: { description: 'An external distribution channel.' },
						},
					},
					required: [],
				},
				content: {
					type: 'object',
					description: 'The content of the post. Empty for a text-only post.',
					properties: {
						media: {
							type: 'object',
							description: 'A single image, video or document.',
							properties: {
								id: { type: 'string', description: 'The URN of the media asset.' },
								altText: {
									type: 'string',
									description: 'The alternative text of the media.',
								},
								taggedEntities: {
									description: 'The entities tagged in the media.',
								},
							},
							required: [],
						},
						article: {
							type: 'object',
							description: 'A link to an article.',
							properties: {
								source: { type: 'string', description: 'The URL of the article.' },
								description: {
									type: 'string',
									description: 'The description of the article.',
								},
								thumbnail: {
									type: 'string',
									description: 'The URN of the thumbnail image.',
								},
								thumbnailAltText: {
									type: 'string',
									description: 'The alternative text of the thumbnail.',
								},
							},
							required: [],
						},
						poll: {
							type: 'object',
							description: 'A poll.',
							properties: {
								question: {
									type: 'string',
									description: 'The question of the poll.',
								},
								options: {
									type: 'array',
									description: 'The poll options.',
									items: {
										type: 'object',
										description: 'A poll option.',
										properties: {
											text: {
												type: 'string',
												description: 'The text of the option.',
											},
											isVotedByViewer: {
												type: 'boolean',
												description:
													'Whether the viewer voted for this option.',
											},
											voteCount: {
												type: 'number',
												description:
													'The number of votes of the option. Missing when the viewer is not allowed to see it yet.',
											},
										},
										required: [],
									},
								},
								settings: {
									type: 'object',
									description: 'The settings of the poll.',
									properties: {
										voteSelectionType: {
											type: 'string',
											description:
												'The vote selection type, for example `SINGLE_VOTE`.',
										},
										duration: {
											type: 'string',
											description:
												'How long the poll is open: `ONE_DAY`, `THREE_DAYS`, `SEVEN_DAYS` or `FOURTEEN_DAYS`.',
										},
										isVoterVisibleToAuthor: {
											type: 'boolean',
											description: 'Whether the author can see who voted.',
										},
									},
									required: [],
								},
								uniqueVotersCount: {
									type: 'number',
									description: 'The number of unique voters.',
								},
							},
							required: [],
						},
						multiImage: {
							type: 'object',
							description: 'A post with multiple images.',
							properties: {
								images: {
									type: 'array',
									description: 'The images of the post.',
									items: {
										type: 'object',
										description: 'An image of the post.',
										properties: {
											id: {
												type: 'string',
												description: 'The URN of the image.',
											},
											altText: {
												type: 'string',
												description: 'The alternative text of the image.',
											},
											taggedEntities: {
												description: 'The entities tagged in the media.',
											},
										},
										required: [],
									},
								},
								altText: {
									type: 'string',
									description: 'The alternative text of the content.',
								},
							},
							required: [],
						},
						carousel: {
							type: 'object',
							description: 'A carousel. Only sponsored posts have it.',
							properties: {
								cards: {
									type: 'array',
									description: 'The cards of the carousel.',
									items: {
										type: 'object',
										description: 'A card of the carousel.',
										properties: {
											landingPage: {
												type: 'string',
												description:
													'The URL that opens when the card is clicked.',
											},
											media: {
												type: 'object',
												description: 'The media of the card.',
												properties: {
													id: {
														type: 'string',
														description: 'The URN of the media asset.',
													},
													taggedEntities: {
														description:
															'The entities tagged in the media.',
													},
													altText: {
														type: 'string',
														description:
															'Alternative text of the card image, used for accessibility.',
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
						reference: {
							type: 'object',
							description: 'A reference to another entity, for example an event.',
							properties: {
								id: {
									type: 'string',
									description: 'The URN of the referenced entity.',
								},
							},
							required: [],
						},
						celebration: {
							description:
								'The celebration content. A celebration post cannot be created through the API.',
						},
					},
					required: [],
				},
				contentLandingPage: {
					type: 'string',
					description:
						'The web page that opens when a member clicks the content of the post.',
				},
				contentCallToActionLabel: {
					type: 'string',
					description:
						'The label of the call to action button associated with the content.',
				},
				reshareContext: {
					type: 'object',
					description: 'The context of a reshare. Empty when the post is not a reshare.',
					properties: {
						parent: {
							type: 'string',
							description: 'The URN of the post that was reshared.',
						},
						root: {
							type: 'string',
							description:
								'The URN of the greatest ancestor of the post. It can be the parent.',
						},
					},
					required: [],
				},
				container: {
					type: 'string',
					description: 'The URN of the container entity that contains the post.',
				},
				adContext: {
					type: 'object',
					description: 'Advertising metadata of the post. Empty when the post has none.',
					properties: {
						dscAdAccount: {
							type: 'string',
							description:
								'The URN of the ad account that created the direct sponsored content.',
						},
						dscAdType: {
							type: 'string',
							description:
								'The type of the direct sponsored content, for example `VIDEO` or `STANDARD`.',
						},
						dscName: {
							type: 'string',
							description: 'The name of the direct sponsored content.',
						},
						dscStatus: {
							type: 'string',
							description:
								'The status of the direct sponsored content: `ACTIVE` or `ARCHIVED`.',
						},
						isDsc: {
							type: 'boolean',
							description: 'Whether the post is direct sponsored content.',
						},
					},
					required: [],
				},
				isReshareDisabledByAuthor: {
					type: 'boolean',
					description: 'Whether the author disabled resharing of the post.',
				},
				createdAt: {
					type: 'number',
					description: 'The time the post was created, in milliseconds since epoch.',
				},
				lastModifiedAt: {
					type: 'number',
					description:
						'The time the post was last modified, in milliseconds since epoch.',
				},
				publishedAt: {
					type: 'number',
					description: 'The time the post was published, in milliseconds since epoch.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'listAdAccountUsers',
		label: 'List ad account users',
		description: 'Lists the users of an ad account with their roles.',
		context:
			"---\nname: listAdAccountUsers\ndescription: Lists the users of an ad account with their roles.\n---\n\nCalls the LinkedIn ad account users **accounts finder** (`GET /rest/adAccountUsers?q=accounts&accounts={accountUrn}`) once and returns the raw response.\n\n## Behaviour\n\n- One ad account per call: LinkedIn evaluates only the first account URN of the `accounts` parameter, so this endpoint takes a single `account`. Call it once per account.\n- Index paging with `start` (default 0) and `count` (default 10); the response carries `paging.start`, `paging.count` and `paging.total`. This endpoint returns one page per call.\n- Transformations: the single `account` URN is sent as the Rest.li list `accounts=List(urn%3Ali%3AsponsoredAccount%3A{id})` with the URN colons percent-encoded, as the finder requires. The response is returned as LinkedIn sends it.\n\nUse `getAdAccountUser` to read one user's role, and `searchAdAccounts` to find account URNs.\n\nReference: [Find Ad Account Users by Accounts](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-account-users?view=li-lms-2026-05#find-ad-account-users-by-accounts).\n",
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				account: {
					type: 'string',
					description:
						'URN of the ad account, for example `urn:li:sponsoredAccount:512427088`.',
				},
				start: {
					type: 'number',
					description:
						'Zero-based index of the first element to return. LinkedIn defaults to 0.',
					minimum: 0,
				},
				count: {
					type: 'number',
					description: 'Number of elements to return. LinkedIn defaults to 10.',
					minimum: 1,
				},
			},
			required: ['account'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'Users of the ad account.',
					items: {
						type: 'object',
						description: 'A user and their role in the account.',
						properties: {
							account: {
								type: 'string',
								description:
									'URN of the ad account, `urn:li:sponsoredAccount:{id}`.',
							},
							user: {
								type: 'string',
								description: 'URN of the member, `urn:li:person:{id}`.',
							},
							role: {
								type: 'string',
								description:
									'Role of the user in the account. Possible values: `ACCOUNT_BILLING_ADMIN`, `ACCOUNT_MANAGER`, `CAMPAIGN_MANAGER`, `CREATIVE_MANAGER`, `VIEWER`.',
							},
							changeAuditStamps: {
								type: 'object',
								description: 'Creation and last modification stamps of the record.',
								properties: {
									created: {
										type: 'object',
										description: 'When and by whom the record was created.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
									lastModified: {
										type: 'object',
										description:
											'When and by whom the record was last modified.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							version: {
								type: 'object',
								description: 'Version information of the entity.',
								properties: {
									versionTag: {
										type: 'string',
										description:
											'Version tag of the entity. It starts at `1` and increases by one with every update.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description: 'Index-based paging information of the response.',
					properties: {
						count: {
							type: 'number',
							description: 'Number of elements requested for this page.',
						},
						start: {
							type: 'number',
							description: 'Zero-based index of the first element of this page.',
						},
						total: {
							type: 'number',
							description:
								'Total number of matching elements, when LinkedIn returns it.',
						},
						links: {
							type: 'array',
							description: 'Paging links. Usually empty.',
							items: { description: 'A paging link object.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'searchAdAccounts',
		label: 'Search ad accounts',
		description: 'Searches ad accounts by status, type, reference, name, ID or test flag.',
		context:
			'---\nname: searchAdAccounts\ndescription: Searches ad accounts by status, type, reference, name, ID or test flag.\n---\n\nCalls the LinkedIn ad accounts **search finder** (`GET /rest/adAccounts?q=search`) once and returns the raw response.\n\n## Behaviour\n\n- Filters are combined with AND across fields and with OR within a field. Without a filter every ad account the connected member can access is returned.\n- Cursor paging: `pageSize` (LinkedIn default 100, maximum 1,000) and `pageToken`. The response carries `metadata.nextPageToken`; pass it as `pageToken` to fetch the next page. It is absent or null on the last page. This endpoint returns one page per call.\n- The `search` input is LinkedIn\'s finder object as is: `{"status": {"values": ["ACTIVE"]}, "name": {"values": ["Q1 EMEA"]}, "test": false}`. Transformation: it is serialized into the Rest.li 2.0 reduced notation (`search=(status:(values:List(ACTIVE)),name:(values:List(Q1%20EMEA)),test:false)`) with URNs percent-encoded, as the API requires, and empty members are dropped. No other change is made to the request or the response.\n\nUse `getAdAccount` to read one account by its numeric ID.\n\nReference: [Ad Accounts](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-accounts?view=li-lms-2026-05).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				search: {
					type: 'object',
					description:
						"LinkedIn `search` finder parameter, in the vendor's shape: each field is an object with a `values` list (OR within a field, AND across fields), and `test` is a plain boolean. Leave empty to return every ad account the connection can access.",
					properties: {
						status: {
							type: 'object',
							description:
								'Status filter of the `search` finder: `status:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'string',
									description:
										'Values to match, any of them. Return only accounts with any of these statuses.',
									default: '',
									enum: [
										'',
										'ACTIVE',
										'CANCELED',
										'DRAFT',
										'PENDING_DELETION',
										'REMOVED',
									],
								},
							},
							required: [],
						},
						type: {
							type: 'object',
							description:
								'Type filter of the `search` finder: `type:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'string',
									description:
										'Values to match, any of them. Return only accounts of any of these types.',
									default: '',
									enum: ['', 'BUSINESS', 'ENTERPRISE'],
								},
							},
							required: [],
						},
						reference: {
							type: 'object',
							description:
								'Reference filter of the `search` finder: `reference:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only accounts advertising on behalf of any of these entities.',
									items: {
										type: 'string',
										description:
											'URN of a person or organization, for example `urn:li:organization:2414183`.',
									},
								},
							},
							required: [],
						},
						name: {
							type: 'object',
							description:
								'Name filter of the `search` finder: `name:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only accounts with any of these names.',
									items: {
										type: 'string',
										description: 'Exact name of an ad account.',
									},
								},
							},
							required: [],
						},
						id: {
							type: 'object',
							description:
								'ID filter of the `search` finder: `id:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only accounts with any of these URNs.',
									items: {
										type: 'string',
										description:
											'URN of an ad account, for example `urn:li:sponsoredAccount:512427088`.',
									},
								},
							},
							required: [],
						},
						test: {
							type: 'boolean',
							description:
								'Set to true to return only test accounts, false for only non-test accounts. When omitted both are returned.',
						},
					},
					required: [],
				},
				sortOrder: {
					type: 'string',
					description:
						'Sort order of the results by account ID. LinkedIn defaults to `ASCENDING`.',
					default: '',
					enum: ['', 'ASCENDING', 'DESCENDING'],
				},
				pageSize: {
					type: 'number',
					description:
						'Number of elements to return. LinkedIn defaults to 100. Maximum 1000.',
					minimum: 1,
					maximum: 1000,
				},
				pageToken: {
					type: 'string',
					description:
						'Token from `metadata.nextPageToken` of the previous response to fetch the next page.',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'Ad accounts matching the search.',
					items: {
						type: 'object',
						description: 'An ad account.',
						properties: {
							id: {
								type: 'number',
								description: 'Unique numeric ID of the ad account.',
							},
							name: { type: 'string', description: 'Label of the ad account.' },
							type: {
								type: 'string',
								description:
									'Type of the ad account. Possible values: `BUSINESS`, `ENTERPRISE`.',
							},
							status: {
								type: 'string',
								description:
									'User-managed status of the ad account. Possible values: `ACTIVE`, `CANCELED`, `DRAFT`, `PENDING_DELETION`, `REMOVED`.',
							},
							currency: {
								type: 'string',
								description:
									'Three-letter ISO 4217 currency code of the account, for example `USD`.',
							},
							reference: {
								type: 'string',
								description:
									'URN of the entity on whose behalf the account advertises, `urn:li:person:{id}` or `urn:li:organization:{id}`.',
							},
							servingStatuses: {
								type: 'array',
								description:
									'System serving statuses. `RUNNABLE` when the account is eligible for serving, otherwise one or more reasons: `STOPPED`, `BILLING_HOLD`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `RESTRICTED_HOLD`, `INTERNAL_HOLD`.',
								items: { type: 'string', description: 'A serving status value.' },
							},
							test: {
								type: 'boolean',
								description: 'Whether the account is a test account.',
							},
							notifiedOnCampaignOptimization: {
								type: 'boolean',
								description:
									'Whether the campaign contact is notified about campaign optimization opportunities.',
							},
							notifiedOnCreativeApproval: {
								type: 'boolean',
								description:
									'Whether the creative contact is notified when a creative has been reviewed and approved.',
							},
							notifiedOnCreativeRejection: {
								type: 'boolean',
								description:
									'Whether the creative contact is notified when a creative has been rejected.',
							},
							notifiedOnEndOfCampaign: {
								type: 'boolean',
								description:
									'Whether the campaign contact is notified when an associated campaign has completed.',
							},
							notifiedOnNewFeaturesEnabled: {
								type: 'boolean',
								description:
									'Whether the account owner is notified about new Campaign Manager features.',
							},
							billingReference: {
								type: 'string',
								description:
									'URN of the billing object associated with the account. ENTERPRISE accounts only. Available from API version `202611`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
							},
							originatingCustomer: {
								type: 'string',
								description:
									'URN of the LinkedIn customer entity that originated the order, `urn:li:customer:{id}`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
							},
							productType: {
								type: 'string',
								description:
									'Source product type of the campaigns under the account. Possible values: `MARKETING_SOLUTIONS`, `TALENT_SOLUTIONS`, `LINKEDIN_ON_LINKEDIN`. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
							},
							changeAuditStamps: {
								type: 'object',
								description: 'Creation and last modification stamps of the record.',
								properties: {
									created: {
										type: 'object',
										description: 'When and by whom the record was created.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
									lastModified: {
										type: 'object',
										description:
											'When and by whom the record was last modified.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							version: {
								type: 'object',
								description: 'Version information of the entity.',
								properties: {
									versionTag: {
										type: 'string',
										description:
											'Version tag of the entity. It starts at `1` and increases by one with every update.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				metadata: {
					type: 'object',
					description: 'Cursor paging metadata of the search response.',
					properties: {
						nextPageToken: {
							type: 'string',
							description:
								'Token to pass as `pageToken` to fetch the next page. Absent or null on the last page.',
						},
					},
					required: [],
				},
				paging: {
					type: 'object',
					description:
						'Legacy index paging block LinkedIn still returns next to the cursor metadata. `start` and `count` do not reflect `pageSize`; use `metadata.nextPageToken` to page.',
					properties: {
						count: { type: 'number', description: 'Legacy page size.' },
						start: { type: 'number', description: 'Legacy start index.' },
						links: {
							type: 'array',
							description: 'Paging links. Usually empty.',
							items: { description: 'A paging link object.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'searchAdTargetingEntities',
		label: 'Search ad targeting entities',
		description: 'Finds targeting entities of a facet by a partial name (typeahead).',
		context:
			'---\nname: searchAdTargetingEntities\ndescription: Finds targeting entities of a facet by a partial name (typeahead).\n---\n\nCalls the LinkedIn ad targeting entities **typeahead finder** (`GET /rest/adTargetingEntities?q=typeahead`) once and returns the raw response.\n\n## Behaviour\n\n- Transformations: the `locale` collection is serialized into the Rest.li syntax (`(language:en,country:US)`) and the scalar values are URL-encoded, as the API requires. Nothing else is changed.\n- Index paging with `start` (default 0) and `count` (default 10, maximum 1000); the response carries `paging.start`, `paging.count` and `paging.links` with `prev`/`next` hrefs (`paging.total` is always 0). This endpoint returns one page per call.\n- The list of facets comes from `GET /rest/adTargetingFacets` (available through `arbitraryCall`); facets whose `availableEntityFinders` contain `TYPEAHEAD` support this call.\n\nUse the returned `urn` values in the `targetingCriteria` of `getAudienceCounts`, `createCampaign` and `updateCampaign`.\n\nReference: [Find Entities by Typeahead](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/advertising-targeting/ads-targeting?view=li-lms-2026-05#find-entities-by-typeahead).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				facet: {
					type: 'string',
					description:
						'URN of the ad targeting facet to search in, for example `urn:li:adTargetingFacet:locations` or `urn:li:adTargetingFacet:skills`.',
				},
				query: {
					type: 'string',
					description: 'Partial text to match entity names against, for example `econ`.',
				},
				entityType: {
					type: 'string',
					description: 'Restrict the results to entities of this type.',
					default: '',
					enum: [
						'',
						'AGE',
						'COMPANY',
						'COMPANY_SIZE',
						'DEGREE',
						'FIELD_OF_STUDY',
						'FUNCTION',
						'GENDER',
						'GROUP',
						'INDUSTRY',
						'INTEREST',
						'LOCALE',
						'SCHOOL',
						'SENIORITY',
						'SKILL',
						'TITLE',
						'YEARS_OF_EXPERIENCE',
						'MEMBER_BEHAVIOR',
					],
				},
				queryVersion: {
					type: 'string',
					description:
						'Set to `QUERY_USES_URNS` to receive entity URNs in the `urn` field, as the current documentation recommends.',
					default: '',
					enum: ['', 'QUERY_USES_URNS'],
				},
				useCase: {
					type: 'string',
					description:
						'Filter the entities for a specific use case. API version 202503 and later.',
					default: '',
					enum: ['', 'CONNECTED_TELEVISION_ONLY_CAMPAIGN'],
				},
				locale: {
					type: 'object',
					description: 'Locale of the returned names. LinkedIn defaults to English (US).',
					properties: {
						language: {
							type: 'string',
							description:
								'Lowercase two-letter ISO 639 language code, for example `en`.',
						},
						country: {
							type: 'string',
							description:
								'Uppercase two-letter ISO 3166 country code, for example `US`.',
						},
					},
					required: [],
				},
				start: {
					type: 'number',
					description:
						'Zero-based index of the first element to return. LinkedIn defaults to 0.',
					minimum: 0,
				},
				count: {
					type: 'number',
					description:
						'Number of elements to return. LinkedIn defaults to 10, maximum 1000.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: ['facet', 'query'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'Targeting entities matching the query.',
					items: {
						type: 'object',
						description: 'A targeting entity.',
						properties: {
							urn: {
								type: 'string',
								description:
									'URN of the entity, for example `urn:li:geo:103537801`. Use it in `targetingCriteria`.',
							},
							facetUrn: {
								type: 'string',
								description: 'URN of the facet the entity belongs to.',
							},
							name: { type: 'string', description: 'Localized name of the entity.' },
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description: 'Index-based paging information of the response.',
					properties: {
						count: {
							type: 'number',
							description: 'Number of elements requested for this page.',
						},
						start: {
							type: 'number',
							description: 'Zero-based index of the first element of this page.',
						},
						total: {
							type: 'number',
							description:
								'Total number of matching elements, when LinkedIn returns it.',
						},
						links: {
							type: 'array',
							description: 'Paging links. Usually empty.',
							items: { description: 'A paging link object.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'searchCampaignGroups',
		label: 'Search campaign groups',
		description:
			'Searches the campaign groups of an ad account by ID, status, name or test flag.',
		context:
			'---\nname: searchCampaignGroups\ndescription: Searches the campaign groups of an ad account by ID, status, name or test flag.\n---\n\nCalls the LinkedIn campaign groups **search finder** (`GET /rest/adAccounts/{adAccountId}/adCampaignGroups?q=search`) once and returns the raw response.\n\n## Behaviour\n\n- Filters are combined with AND across fields and with OR within a field. Without a filter every campaign group of the account the connected member can access is returned.\n- Cursor paging: `pageSize` (LinkedIn default 100, maximum 1,000) and `pageToken`. The response carries `metadata.nextPageToken`; pass it as `pageToken` to fetch the next page. It is absent or null on the last page. This endpoint returns one page per call.\n- The `search` input is LinkedIn\'s finder object as is: `{"status": {"values": ["ACTIVE"]}, "name": {"values": ["Q1 EMEA"]}, "test": false}`. Transformation: it is serialized into the Rest.li 2.0 reduced notation (`search=(status:(values:List(ACTIVE)),name:(values:List(Q1%20EMEA)),test:false)`) with URNs percent-encoded, as the API requires, and empty members are dropped. No other change is made to the request or the response.\n- `allowedCampaignTypes` is returned only for ENTERPRISE accounts.\n\nUse `getCampaignGroup` to read one group.\n\nReference: [Search for Campaign Groups](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaign-groups?view=li-lms-2026-05#search-for-campaign-groups).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				search: {
					type: 'object',
					description:
						"LinkedIn `search` finder parameter, in the vendor's shape: each field is an object with a `values` list (OR within a field, AND across fields), and `test` is a plain boolean. Leave empty to return every campaign group the connection can access.",
					properties: {
						id: {
							type: 'object',
							description:
								'ID filter of the `search` finder: `id:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only campaign groups with any of these URNs.',
									items: {
										type: 'string',
										description:
											'URN of a campaign group, for example `urn:li:sponsoredCampaignGroup:600360846`.',
									},
								},
							},
							required: [],
						},
						status: {
							type: 'object',
							description:
								'Status filter of the `search` finder: `status:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'string',
									description:
										'Values to match, any of them. Return only campaign groups with any of these statuses.',
									default: '',
									enum: [
										'',
										'ACTIVE',
										'ARCHIVED',
										'CANCELED',
										'DRAFT',
										'PAUSED',
										'PENDING_DELETION',
										'REMOVED',
									],
								},
							},
							required: [],
						},
						name: {
							type: 'object',
							description:
								'Name filter of the `search` finder: `name:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only campaign groups with any of these names.',
									items: {
										type: 'string',
										description: 'Exact name of a campaign group.',
									},
								},
							},
							required: [],
						},
						test: {
							type: 'boolean',
							description:
								'Set to true to return only test campaign groups, false for only non-test campaign groups. When omitted both are returned.',
						},
					},
					required: [],
				},
				sortOrder: {
					type: 'string',
					description:
						'Sort order of the results by campaign group ID. LinkedIn defaults to `ASCENDING`.',
					default: '',
					enum: ['', 'ASCENDING', 'DESCENDING'],
				},
				pageSize: {
					type: 'number',
					description:
						'Number of elements to return. LinkedIn defaults to 100. Maximum 1000.',
					minimum: 1,
					maximum: 1000,
				},
				pageToken: {
					type: 'string',
					description:
						'Token from `metadata.nextPageToken` of the previous response to fetch the next page.',
				},
			},
			required: ['adAccountId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'Campaign groups matching the search.',
					items: {
						type: 'object',
						description: 'A campaign group.',
						properties: {
							id: {
								type: 'number',
								description: 'Numeric ID of the campaign group.',
							},
							account: {
								type: 'string',
								description:
									'URN of the ad account the campaign group belongs to, `urn:li:sponsoredAccount:{id}`.',
							},
							name: { type: 'string', description: 'Name of the campaign group.' },
							status: {
								type: 'string',
								description:
									'User-managed status. Possible values: `ACTIVE`, `ARCHIVED`, `CANCELED`, `DRAFT`, `PAUSED`, `PENDING_DELETION`, `REMOVED`.',
							},
							runSchedule: {
								type: 'object',
								description: 'Scheduled date range in which the entity runs.',
								properties: {
									start: {
										type: 'number',
										description:
											'Inclusive start timestamp in milliseconds since the epoch.',
									},
									end: {
										type: 'number',
										description:
											'Exclusive end timestamp in milliseconds since the epoch. Not present for an open-ended schedule.',
									},
								},
								required: [],
							},
							totalBudget: {
								type: 'object',
								description:
									'Maximum amount to spend across all campaigns of the group for its duration, or the shared budget when budget optimization is `DYNAMIC`.',
								properties: {
									amount: {
										type: 'string',
										description:
											'The amount of money as a decimal number string, for example `30.00`.',
									},
									currencyCode: {
										type: 'string',
										description:
											'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
									},
								},
								required: [],
							},
							dailyBudget: {
								type: 'object',
								description:
									'Daily budget shared among the campaigns of the group. Only present when `budgetOptimization.budgetOptimizationStrategy` is `DYNAMIC`.',
								properties: {
									amount: {
										type: 'string',
										description:
											'The amount of money as a decimal number string, for example `30.00`.',
									},
									currencyCode: {
										type: 'string',
										description:
											'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
									},
								},
								required: [],
							},
							servingStatuses: {
								type: 'array',
								description:
									'System-controlled serving statuses: `RUNNABLE`, `STOPPED`, `BILLING_HOLD`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`.',
								items: { type: 'string', description: 'A serving status value.' },
							},
							backfilled: {
								type: 'boolean',
								description:
									'Whether the group was created by the system to backfill existing campaigns (the default group of an account).',
							},
							test: {
								type: 'boolean',
								description:
									'Whether the campaign group belongs to a test account.',
							},
							allowedCampaignTypes: {
								type: 'array',
								description:
									'Campaign types allowed in the group. Returned only for ENTERPRISE accounts. Values: `TEXT_AD`, `SPONSORED_UPDATES`, `SPONSORED_INMAILS`, `DYNAMIC`.',
								items: { type: 'string', description: 'A campaign type value.' },
							},
							objectiveType: {
								type: 'string',
								description:
									'Objective of the campaign group, inherited by its campaigns. Possible values: `BRAND_AWARENESS`, `ENGAGEMENT`, `JOB_APPLICANTS`, `LEAD_GENERATION`, `WEBSITE_CONVERSIONS`, `WEBSITE_VISIT`, `VIDEO_VIEWS`.',
							},
							budgetOptimization: {
								type: 'object',
								description: 'Budget optimization settings of the group.',
								properties: {
									bidStrategy: {
										type: 'string',
										description:
											'Bidding strategy shared by the campaigns of the group. Possible values: `MAXIMUM_DELIVERY`, `MANUAL`, `COST_CAP`.',
									},
									budgetOptimizationStrategy: {
										type: 'string',
										description:
											'How the budget is allocated across campaigns. Possible value: `DYNAMIC`.',
									},
								},
								required: [],
							},
							beneficiaryReference: {
								type: 'object',
								description:
									'Beneficiary of the campaign group (enterprise accounts). Exactly one member is set. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
								properties: {
									company: {
										type: 'string',
										description:
											'Company URN of the beneficiary, `urn:li:company:{id}`.',
									},
									organization: {
										type: 'string',
										description:
											'Organization URN of the beneficiary, `urn:li:organization:{id}`.',
									},
								},
								required: [],
							},
							billingReference: {
								type: 'string',
								description:
									'URN of the billing object. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
							},
							billingParentReference: {
								type: 'string',
								description:
									'URN of the parent of the billing object. ENTERPRISE accounts only. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
							},
							buyingType: {
								type: 'string',
								description:
									'Whether the campaigns participate in an auction or have reserved inventory. Possible values: `AUCTION`, `RESERVATION`. Available from API version `202608`; this app sends `LinkedIn-Version: 202605`, so the field is absent.',
							},
							changeAuditStamps: {
								type: 'object',
								description: 'Creation and last modification stamps of the record.',
								properties: {
									created: {
										type: 'object',
										description: 'When and by whom the record was created.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
									lastModified: {
										type: 'object',
										description:
											'When and by whom the record was last modified.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							version: {
								type: 'object',
								description: 'Version information of the entity.',
								properties: {
									versionTag: {
										type: 'string',
										description:
											'Version tag of the entity. It starts at `1` and increases by one with every update.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				metadata: {
					type: 'object',
					description: 'Cursor paging metadata of the search response.',
					properties: {
						nextPageToken: {
							type: 'string',
							description:
								'Token to pass as `pageToken` to fetch the next page. Absent or null on the last page.',
						},
					},
					required: [],
				},
				paging: {
					type: 'object',
					description:
						'Legacy index paging block LinkedIn still returns next to the cursor metadata. `start` and `count` do not reflect `pageSize`; use `metadata.nextPageToken` to page.',
					properties: {
						count: { type: 'number', description: 'Legacy page size.' },
						start: { type: 'number', description: 'Legacy start index.' },
						links: {
							type: 'array',
							description: 'Paging links. Usually empty.',
							items: { description: 'A paging link object.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'searchCampaigns',
		label: 'Search campaigns',
		description:
			'Searches the campaigns of an ad account by campaign group, associated entity, ID, status, type, name or test flag.',
		context:
			'---\nname: searchCampaigns\ndescription: Searches the campaigns of an ad account by campaign group, associated entity, ID, status, type, name or test flag.\n---\n\nCalls the LinkedIn campaigns **search finder** (`GET /rest/adAccounts/{adAccountId}/adCampaigns?q=search`) once and returns the raw response.\n\n## Behaviour\n\n- Filters are combined with AND across fields and with OR within a field. Without a filter every campaign of the account the connected member can access is returned.\n- Cursor paging: `pageSize` (LinkedIn default 100, maximum 1,000) and `pageToken`. The response carries `metadata.nextPageToken`; pass it as `pageToken` to fetch the next page. It is absent or null on the last page. This endpoint returns one page per call.\n- The `search` input is LinkedIn\'s finder object as is: `{"status": {"values": ["ACTIVE"]}, "name": {"values": ["Q1 EMEA"]}, "test": false}`. Transformation: it is serialized into the Rest.li 2.0 reduced notation (`search=(status:(values:List(ACTIVE)),name:(values:List(Q1%20EMEA)),test:false)`) with URNs percent-encoded, as the API requires, and empty members are dropped. No other change is made to the request or the response.\n- `targetingCriteria` is returned in the vendor format, an object keyed by ad targeting facet URNs.\n\nUse `getCampaign` to read one campaign.\n\nReference: [Search for Campaigns](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaigns?view=li-lms-2026-05#search-for-campaigns).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				search: {
					type: 'object',
					description:
						"LinkedIn `search` finder parameter, in the vendor's shape: each field is an object with a `values` list (OR within a field, AND across fields), and `test` is a plain boolean. Leave empty to return every campaign of the ad account.",
					properties: {
						campaignGroup: {
							type: 'object',
							description:
								'Campaign group filter of the `search` finder: `campaignGroup:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only campaigns in any of these campaign groups.',
									items: {
										type: 'string',
										description:
											'URN of a campaign group, for example `urn:li:sponsoredCampaignGroup:600360846`.',
									},
								},
							},
							required: [],
						},
						associatedEntity: {
							type: 'object',
							description:
								'Associated entity filter of the `search` finder: `associatedEntity:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only campaigns with any of these associated entities.',
									items: {
										type: 'string',
										description:
											'URN of an organization or person, for example `urn:li:organization:2414183`.',
									},
								},
							},
							required: [],
						},
						id: {
							type: 'object',
							description:
								'ID filter of the `search` finder: `id:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only campaigns with any of these URNs.',
									items: {
										type: 'string',
										description:
											'URN of a campaign, for example `urn:li:sponsoredCampaign:360035215`.',
									},
								},
							},
							required: [],
						},
						status: {
							type: 'object',
							description:
								'Status filter of the `search` finder: `status:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'string',
									description:
										'Values to match, any of them. Return only campaigns with any of these statuses.',
									default: '',
									enum: [
										'',
										'ACTIVE',
										'PAUSED',
										'ARCHIVED',
										'COMPLETED',
										'CANCELED',
										'DRAFT',
										'PENDING_DELETION',
										'REMOVED',
									],
								},
							},
							required: [],
						},
						type: {
							type: 'object',
							description:
								'Type filter of the `search` finder: `type:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'string',
									description:
										'Values to match, any of them. Return only campaigns of any of these types.',
									default: '',
									enum: [
										'',
										'TEXT_AD',
										'SPONSORED_UPDATES',
										'SPONSORED_INMAILS',
										'DYNAMIC',
									],
								},
							},
							required: [],
						},
						name: {
							type: 'object',
							description:
								'Name filter of the `search` finder: `name:(values:List(...))`. Leave empty to skip this filter.',
							properties: {
								values: {
									type: 'array',
									description:
										'Values to match, any of them. Return only campaigns with any of these names.',
									items: {
										type: 'string',
										description: 'Exact name of a campaign.',
									},
								},
							},
							required: [],
						},
						test: {
							type: 'boolean',
							description:
								'Set to true to return only test campaigns, false for only non-test campaigns. When omitted both are returned.',
						},
					},
					required: [],
				},
				sortOrder: {
					type: 'string',
					description:
						'Sort order of the results by campaign ID. LinkedIn defaults to `ASCENDING`.',
					default: '',
					enum: ['', 'ASCENDING', 'DESCENDING'],
				},
				pageSize: {
					type: 'number',
					description:
						'Number of elements to return. LinkedIn defaults to 100. Maximum 1000.',
					minimum: 1,
					maximum: 1000,
				},
				pageToken: {
					type: 'string',
					description:
						'Token from `metadata.nextPageToken` of the previous response to fetch the next page.',
				},
			},
			required: ['adAccountId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'Campaigns matching the search.',
					items: {
						type: 'object',
						description: 'A campaign.',
						properties: {
							id: { type: 'number', description: 'Numeric ID of the campaign.' },
							account: {
								type: 'string',
								description:
									'URN of the ad account, `urn:li:sponsoredAccount:{id}`.',
							},
							campaignGroup: {
								type: 'string',
								description:
									'URN of the campaign group, `urn:li:sponsoredCampaignGroup:{id}`.',
							},
							name: { type: 'string', description: 'Name of the campaign.' },
							type: {
								type: 'string',
								description:
									'Campaign type. Possible values: `TEXT_AD`, `SPONSORED_UPDATES`, `SPONSORED_INMAILS`, `DYNAMIC`.',
							},
							format: {
								type: 'string',
								description:
									'Ad format of the campaign. Possible values: `CAROUSEL`, `FOLLOW_COMPANY`, `JOBS`, `SINGLE_VIDEO`, `SPONSORED_INMAIL`, `SPONSORED_MESSAGE`, `SPONSORED_UPDATE_EVENT`, `SPOTLIGHT`, `STANDARD_UPDATE`, `TEXT_AD`, or `UNSUPPORTED` for legacy creatives.',
							},
							status: {
								type: 'string',
								description:
									'User-managed status. Possible values: `ACTIVE`, `PAUSED`, `ARCHIVED`, `COMPLETED`, `CANCELED`, `DRAFT`, `PENDING_DELETION`, `REMOVED`.',
							},
							objectiveType: {
								type: 'string',
								description:
									'Objective of the campaign. Possible values: `BRAND_AWARENESS`, `ENGAGEMENT`, `JOB_APPLICANTS`, `LEAD_GENERATION`, `WEBSITE_CONVERSIONS`, `WEBSITE_VISIT`, `VIDEO_VIEWS`.',
							},
							costType: {
								type: 'string',
								description: 'Pricing model. Possible values: `CPM`, `CPC`, `CPV`.',
							},
							optimizationTargetType: {
								type: 'string',
								description:
									'How spending is optimized. Possible values: `NONE`, `ENHANCED_CONVERSION`, `MAX_IMPRESSION`, `MAX_CLICK`, `MAX_CONVERSION`, `MAX_VIDEO_VIEW`, `MAX_LEAD`, `MAX_QUALIFIED_LEAD`, `MAX_REACH`, `TARGET_COST_PER_CLICK`, `TARGET_COST_PER_IMPRESSION`, `TARGET_COST_PER_VIDEO_VIEW`, `CAP_COST_AND_MAXIMIZE_CLICKS`, `CAP_COST_AND_MAXIMIZE_IMPRESSIONS`, `CAP_COST_AND_MAXIMIZE_VIDEO_VIEWS`, `CAP_COST_AND_MAXIMIZE_LEADS`.',
							},
							creativeSelection: {
								type: 'string',
								description:
									'How creatives are rotated. Possible values: `ROUND_ROBIN`, `OPTIMIZED`.',
							},
							pacingStrategy: {
								type: 'string',
								description:
									'Spend pacing strategy. Possible values: `LIFETIME`, `ACCELERATED`. Absent when the campaign is paced on the daily forecast.',
							},
							storyDeliveryEnabled: {
								type: 'boolean',
								description: 'Whether the campaign delivers to stories. Read-only.',
							},
							politicalIntent: {
								type: 'string',
								description:
									'Political advertising declaration. Possible values: `POLITICAL`, `NOT_POLITICAL`, `NOT_DECLARED`.',
							},
							associatedEntity: {
								type: 'string',
								description:
									'URN of the beneficiary of the campaign, for example `urn:li:organization:{id}`.',
							},
							audienceExpansionEnabled: {
								type: 'boolean',
								description: 'Whether Audience Expansion is enabled.',
							},
							offsiteDeliveryEnabled: {
								type: 'boolean',
								description:
									'Whether the campaign is served on the LinkedIn Audience Network.',
							},
							connectedTelevisionOnly: {
								type: 'boolean',
								description:
									'Whether the campaign is a Connected TV only campaign.',
							},
							test: {
								type: 'boolean',
								description: 'Whether the campaign belongs to a test account.',
							},
							dailyBudget: {
								type: 'object',
								description: 'Maximum amount to spend per day (UTC).',
								properties: {
									amount: {
										type: 'string',
										description:
											'The amount of money as a decimal number string, for example `30.00`.',
									},
									currencyCode: {
										type: 'string',
										description:
											'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
									},
								},
								required: [],
							},
							totalBudget: {
								type: 'object',
								description:
									'Maximum amount to spend over the life of the campaign.',
								properties: {
									amount: {
										type: 'string',
										description:
											'The amount of money as a decimal number string, for example `30.00`.',
									},
									currencyCode: {
										type: 'string',
										description:
											'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
									},
								},
								required: [],
							},
							unitCost: {
								type: 'object',
								description:
									'Bid, target cost or cost cap per click, impression or other event, depending on the pricing model.',
								properties: {
									amount: {
										type: 'string',
										description:
											'The amount of money as a decimal number string, for example `30.00`.',
									},
									currencyCode: {
										type: 'string',
										description:
											'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
									},
								},
								required: [],
							},
							locale: {
								type: 'object',
								description: 'Locale of the campaign.',
								properties: {
									language: {
										type: 'string',
										description:
											'Lowercase two-letter ISO 639 language code, for example `en`.',
									},
									country: {
										type: 'string',
										description:
											'Uppercase two-letter ISO 3166 country code, for example `US`.',
									},
								},
								required: [],
							},
							runSchedule: {
								type: 'object',
								description: 'Scheduled date range in which the entity runs.',
								properties: {
									start: {
										type: 'number',
										description:
											'Inclusive start timestamp in milliseconds since the epoch.',
									},
									end: {
										type: 'number',
										description:
											'Exclusive end timestamp in milliseconds since the epoch. Not present for an open-ended schedule.',
									},
								},
								required: [],
							},
							targetingCriteria: {
								description:
									'Targeting criteria of the campaign: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN to an array of entity URNs.',
							},
							targeting: {
								type: 'object',
								description:
									'Deprecated. Legacy targeting of campaigns created before `targetingCriteria`; LinkedIn still returns it for such campaigns. Absent once a campaign uses `targetingCriteria`.',
								properties: {
									includedTargetingFacets: {
										description:
											'Deprecated. Object keyed by facet name with the included entity values.',
									},
									excludedTargetingFacets: {
										description:
											'Deprecated. Object keyed by facet name with the excluded entity values.',
									},
								},
								required: [],
							},
							offsitePreferences: {
								type: 'object',
								description: 'LinkedIn Audience Network placement preferences.',
								properties: {
									iabCategories: {
										type: 'object',
										description:
											'IAB categories the campaign is served on or excluded from. Exclude takes precedence over include.',
										properties: {
											include: {
												type: 'array',
												description:
													'IAB category URNs to serve on, for example `urn:li:iabCategory:IAB5`.',
												items: {
													type: 'string',
													description: 'An IAB category URN.',
												},
											},
											exclude: {
												type: 'array',
												description:
													'IAB category URNs to exclude, for example `urn:li:iabCategory:IAB20`.',
												items: {
													type: 'string',
													description: 'An IAB category URN.',
												},
											},
										},
										required: [],
									},
									publisherRestrictionFiles: {
										type: 'object',
										description:
											'Uploaded publisher files with web domains or app store URLs. Only allowlists are accepted in `include` and only blocklists in `exclude`.',
										properties: {
											include: {
												type: 'array',
												description:
													'Publisher file URNs to serve on, `urn:li:adPublisherFile:{id}`.',
												items: {
													type: 'string',
													description: 'A publisher file URN.',
												},
											},
											exclude: {
												type: 'array',
												description:
													'Publisher file URNs not to serve on, `urn:li:adPublisherFile:{id}`.',
												items: {
													type: 'string',
													description: 'A publisher file URN.',
												},
											},
										},
										required: [],
									},
								},
								required: [],
							},
							optimizationPreference: {
								type: 'object',
								description:
									'Additional optimization customization on top of the optimization target type.',
								properties: {
									frequencyOptimizationPreference: {
										type: 'object',
										description:
											'Frequency cap of the campaign. Supported for the `BRAND_AWARENESS` objective.',
										properties: {
											optimizationType: {
												type: 'string',
												description:
													'Type of frequency optimization. Possible value: `MAX_FREQUENCY`.',
											},
											frequency: {
												type: 'number',
												description:
													'Maximum number of times the campaign is shown to a member in the time span. Between 3 and 30 for `MAX_FREQUENCY`.',
											},
											timeSpan: {
												type: 'object',
												description: 'Time span of the frequency rule.',
												properties: {
													duration: {
														type: 'number',
														description:
															'Length of the time span. Allowed value: `7`.',
													},
													unit: {
														type: 'string',
														description:
															'Unit of the duration. Allowed value: `DAY`.',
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
							servingStatuses: {
								type: 'array',
								description:
									'System-controlled serving statuses, for example `RUNNABLE`, `STOPPED`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `CAMPAIGN_START_DATE_HOLD`, `CAMPAIGN_END_DATE_HOLD`, `CAMPAIGN_TOTAL_BUDGET_HOLD`, `CAMPAIGN_AUDIENCE_COUNT_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_STATUS_HOLD`, `BILLING_HOLD`, `ACCOUNT_END_DATE_HOLD`.',
								items: { type: 'string', description: 'A serving status value.' },
							},
							changeAuditStamps: {
								type: 'object',
								description: 'Creation and last modification stamps of the record.',
								properties: {
									created: {
										type: 'object',
										description: 'When and by whom the record was created.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
									lastModified: {
										type: 'object',
										description:
											'When and by whom the record was last modified.',
										properties: {
											time: {
												type: 'number',
												description:
													'Timestamp in milliseconds since the epoch.',
											},
											actor: {
												type: 'string',
												description:
													'URN of the member or system that performed the change, for example `urn:li:person:abc123`.',
											},
											impersonator: {
												type: 'string',
												description:
													'URN of the system principal acting on behalf of the actor, when the change was made through LinkedIn tooling. Absent otherwise.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
							version: {
								type: 'object',
								description: 'Version information of the entity.',
								properties: {
									versionTag: {
										type: 'string',
										description:
											'Version tag of the entity. It starts at `1` and increases by one with every update.',
									},
								},
								required: [],
							},
						},
						required: [],
					},
				},
				metadata: {
					type: 'object',
					description: 'Cursor paging metadata of the search response.',
					properties: {
						nextPageToken: {
							type: 'string',
							description:
								'Token to pass as `pageToken` to fetch the next page. Absent or null on the last page.',
						},
					},
					required: [],
				},
				paging: {
					type: 'object',
					description:
						'Legacy index paging block LinkedIn still returns next to the cursor metadata. `start` and `count` do not reflect `pageSize`; use `metadata.nextPageToken` to page.',
					properties: {
						count: { type: 'number', description: 'Legacy page size.' },
						start: { type: 'number', description: 'Legacy start index.' },
						links: {
							type: 'array',
							description: 'Paging links. Usually empty.',
							items: { description: 'A paging link object.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'searchCreatives',
		label: 'Search creatives',
		description:
			'Searches the creatives of an ad account by campaign, creative, content reference, intended status, lead gen form or test flag.',
		context:
			'---\nname: searchCreatives\ndescription: Searches the creatives of an ad account by campaign, creative, content reference, intended status, lead gen form or test flag.\n---\n\nCalls the LinkedIn creatives **criteria finder** (`GET /rest/adAccounts/{adAccountId}/creatives?q=criteria`) once with the header `X-RestLi-Method: FINDER` and returns the raw response.\n\n## Behaviour\n\n- Filters are combined with AND across fields and with OR within a field. Without a filter every creative of the account is returned.\n- Cursor paging: `pageSize` (LinkedIn default 100, maximum 100) and `pageToken`. The response carries `metadata.nextPageToken`; pass it as `pageToken` to fetch the next page. It is absent or null on the last page. This endpoint returns one page per call.\n- Transformation: the list filters are serialized into Rest.li 2.0 lists (`campaigns=List(urn%3Ali%3AsponsoredCampaign%3A1)`) with URNs percent-encoded, as the API requires. Nothing else is changed.\n- The creative `metadata` field is not returned by the finder. `content` is the union object stored for the creative (`reference`, `eventAd`, `textAd`, ...).\n\nUse `getCreative` to read one creative, and `getPost` to read the post behind `content.reference`.\n\nReference: [Search For Creatives](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-creatives?view=li-lms-2026-05#search-for-creatives).\n',
		accounts: { linkedin2: { scope: ['r_ads'] }, 'linkedin-openid': { scope: ['r_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				campaigns: {
					type: 'array',
					description: 'Return only creatives of any of these campaigns.',
					items: {
						type: 'string',
						description:
							'URN of a campaign, for example `urn:li:sponsoredCampaign:360035215`.',
					},
				},
				creatives: {
					type: 'array',
					description: 'Return only creatives with any of these URNs.',
					items: {
						type: 'string',
						description:
							'URN of a creative, for example `urn:li:sponsoredCreative:119962155`.',
					},
				},
				contentReferences: {
					type: 'array',
					description: 'Return only creatives sponsoring any of these posts.',
					items: {
						type: 'string',
						description:
							'URN of a share or post, for example `urn:li:ugcPost:6778045555198214144`.',
					},
				},
				intendedStatuses: {
					type: 'string',
					description: 'Return only creatives with any of these intended statuses.',
					default: '',
					enum: [
						'',
						'ACTIVE',
						'PAUSED',
						'DRAFT',
						'ARCHIVED',
						'CANCELED',
						'PENDING_DELETION',
						'REMOVED',
					],
				},
				leadgenCreativeCallToActionDestinations: {
					type: 'array',
					description:
						'Return only creatives whose lead gen call-to-action points to any of these forms.',
					items: {
						type: 'string',
						description: 'URN of a lead gen form, for example `urn:li:adForm:1234`.',
					},
				},
				isTestAccount: {
					type: 'boolean',
					description:
						'Set to true to return only creatives of test accounts, false for only non-test accounts. When omitted both are returned.',
				},
				sortOrder: {
					type: 'string',
					description:
						'Sort order of the results by creative ID. LinkedIn defaults to `ASCENDING`.',
					default: '',
					enum: ['', 'ASCENDING', 'DESCENDING'],
				},
				pageSize: {
					type: 'number',
					description:
						'Number of elements to return. LinkedIn defaults to 100. Maximum 100.',
					minimum: 1,
					maximum: 100,
				},
				pageToken: {
					type: 'string',
					description:
						'Token from `metadata.nextPageToken` of the previous response to fetch the next page.',
				},
			},
			required: ['adAccountId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'Creatives matching the search.',
					items: {
						type: 'object',
						description: 'A creative.',
						properties: {
							id: {
								type: 'string',
								description:
									'URN of the creative, `urn:li:sponsoredCreative:{id}`.',
							},
							account: {
								type: 'string',
								description:
									'URN of the ad account, `urn:li:sponsoredAccount:{id}`.',
							},
							campaign: {
								type: 'string',
								description:
									'URN of the campaign, `urn:li:sponsoredCampaign:{id}`.',
							},
							name: {
								type: 'string',
								description: 'Name of the creative set by the advertiser.',
							},
							intendedStatus: {
								type: 'string',
								description:
									'Status intended by the advertiser. The parent campaign status overrides it in effect. Possible values: `ACTIVE`, `PAUSED`, `DRAFT`, `ARCHIVED`, `CANCELED`, `PENDING_DELETION`, `REMOVED`.',
							},
							isServing: {
								type: 'boolean',
								description: 'Whether the creative is currently being served.',
							},
							isTest: {
								type: 'boolean',
								description: 'Whether the creative belongs to a test account.',
							},
							content: {
								description:
									'Content of the creative as a union object: `reference` (URN of the sponsored post or InMail content), `eventAd` (`post`, `event`, `directSponsoredContent`, `preEventRegistrationImage`, `hidePreviewVideo`, `contentAuthor`), `textAd`, dynamic ad members, or the read-only `standardUpdateAd` / `videoAd` members on newer API versions.',
							},
							leadgenCallToAction: {
								type: 'object',
								description: 'Call-to-action of a Lead Generation creative.',
								properties: {
									destination: {
										type: 'string',
										description:
											'URN of the lead gen form that is the destination of the call-to-action button, `urn:li:adForm:{id}`.',
									},
									label: {
										type: 'string',
										description:
											'Label of the call-to-action button. Possible values: `APPLY`, `DOWNLOAD`, `VIEW_QUOTE`, `LEARN_MORE`, `SIGN_UP`, `SUBSCRIBE`, `REGISTER`, `REQUEST_DEMO`, `JOIN`, `ATTEND`, `UNLOCK_FULL_DOCUMENT`, `SHOP_NOW`, `BUY_NOW`, `SEE_MORE`.',
									},
								},
								required: [],
							},
							review: {
								type: 'object',
								description:
									'Creative review status. Absent while the creative is in `DRAFT`.',
								properties: {
									status: {
										type: 'string',
										description:
											'Review status. Possible values: `PENDING`, `APPROVED`, `REJECTED`, `NEEDS_REVIEW`.',
									},
									rejectionReasons: {
										type: 'array',
										description:
											'Reasons for rejecting the creative, as values of the LinkedIn rejection reason list.',
										items: {
											type: 'string',
											description: 'A rejection reason value.',
										},
									},
								},
								required: [],
							},
							servingHoldReasons: {
								type: 'array',
								description:
									'Reasons why the creative is not serving. Absent when the creative is serving. Possible values: `STOPPED`, `UNDER_REVIEW`, `REJECTED`, `FORM_HOLD`, `PROCESSING`, `PROCESSING_FAILED`, `REFERRED_CONTENT_QUALITY_HOLD`, `JOB_POSTING_ON_HOLD`, `JOB_POSTING_INVALID`, `CAMPAIGN_STOPPED`, `ACCOUNT_TOTAL_BUDGET_HOLD`, `ACCOUNT_END_DATE_HOLD`, `CAMPAIGN_START_DATE_HOLD`, `CAMPAIGN_END_DATE_HOLD`, `CAMPAIGN_TOTAL_BUDGET_HOLD`, `CAMPAIGN_AUDIENCE_COUNT_HOLD`, `CAMPAIGN_GROUP_START_DATE_HOLD`, `CAMPAIGN_GROUP_END_DATE_HOLD`, `CAMPAIGN_GROUP_TOTAL_BUDGET_HOLD`, `CAMPAIGN_GROUP_STATUS_HOLD`, `ACCOUNT_SERVING_HOLD`.',
								items: {
									type: 'string',
									description: 'A serving hold reason value.',
								},
							},
							createdAt: {
								type: 'number',
								description: 'Creation time in milliseconds since the epoch.',
							},
							createdBy: {
								type: 'string',
								description: 'URN of the person who created the creative.',
							},
							lastModifiedAt: {
								type: 'number',
								description:
									'Last modification time in milliseconds since the epoch.',
							},
							lastModifiedBy: {
								type: 'string',
								description: 'URN of the person who last modified the creative.',
							},
						},
						required: [],
					},
				},
				metadata: {
					type: 'object',
					description: 'Cursor paging metadata of the search response.',
					properties: {
						nextPageToken: {
							type: 'string',
							description:
								'Token to pass as `pageToken` to fetch the next page. Absent or null on the last page.',
						},
					},
					required: [],
				},
				paging: {
					type: 'object',
					description:
						'Legacy index paging block LinkedIn still returns next to the cursor metadata. `start` and `count` do not reflect `pageSize`; use `metadata.nextPageToken` to page.',
					properties: {
						count: { type: 'number', description: 'Legacy page size.' },
						start: { type: 'number', description: 'Legacy start index.' },
						links: {
							type: 'array',
							description: 'Paging links. Usually empty.',
							items: { description: 'A paging link object.' },
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'updateCampaign',
		label: 'Update a campaign',
		description:
			'Partially updates a campaign of an ad account, including reactivating a completed campaign or removing its total budget.',
		context:
			'---\nname: updateCampaign\ndescription: Partially updates a campaign of an ad account, including reactivating a completed campaign or removing its total budget.\n---\n\nCalls `POST /rest/adAccounts/{adAccountId}/adCampaigns/{id}` once with the header `X-RestLi-Method: PARTIAL_UPDATE` and a Rest.li patch document, and returns nothing (LinkedIn answers `204 No Content`).\n\n## Behaviour\n\n- Partial update: only the fields you provide are sent in `patch.$set`; fields you omit keep their current value. Transformation: empty optional values are removed from `$set`, and the `delete` input becomes `patch.$delete` (omitted when empty). Nothing else is changed.\n- Read the campaign with `getCampaign` first when you need the current values, for example to change one key of `targetingCriteria` or `offsitePreferences`, because a collection you send replaces the stored one as a whole.\n- Clearing a value: `delete` with `totalBudget` removes the total budget (unlimited budget). This is the only clearable field LinkedIn documents, which is why the endpoint is marked as able to remove data.\n- Reactivate a `COMPLETED` campaign: send `status` `ACTIVE` and `runSchedule` with the original `start` (immutable, read it with `getCampaign`) and a new future `end`. The read and the update are two separate calls.\n- Targeting: `targetingCriteria` must include the `interfaceLocales` facet and either `locations` or `profileLocations`. Update `unitCost` together with `optimizationTargetType` when switching between manual, auto, target cost and cost cap bidding.\n- Archive a campaign with `status` `ARCHIVED`; start the deletion of a non-draft campaign with `status` `PENDING_DELETION` (a `DRAFT` campaign is deleted with a `DELETE` request, available through `arbitraryCall`).\n\nReference: [Update a Campaign](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaigns?view=li-lms-2026-05#update-a-campaign) and [Reactivate a Completed Campaign](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-campaigns?view=li-lms-2026-05#reactivate-a-completed-campaign).\n',
		accounts: { linkedin2: { scope: ['rw_ads'] }, 'linkedin-openid': { scope: ['rw_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				id: {
					type: 'number',
					description: 'Numeric ID of the campaign, for example `360035215`.',
				},
				name: { type: 'string', description: 'New name of the campaign.' },
				status: {
					type: 'string',
					description:
						'New status. Set `ACTIVE` together with `runSchedule` to reactivate a `COMPLETED` campaign; `PENDING_DELETION` starts the deletion of a non-draft campaign.',
					default: '',
					enum: ['', 'ACTIVE', 'PAUSED', 'ARCHIVED', 'DRAFT', 'PENDING_DELETION'],
				},
				runSchedule: {
					type: 'object',
					description: 'Scheduled date range in which the campaign runs.',
					properties: {
						start: {
							type: 'number',
							description:
								'Start timestamp in milliseconds since the epoch. Immutable: resend the original start, for example when reactivating a completed campaign.',
						},
						end: {
							type: 'number',
							description:
								'New exclusive end timestamp in milliseconds since the epoch.',
						},
					},
					required: [],
				},
				campaignGroup: {
					type: 'string',
					description:
						'URN of the campaign group to move the campaign to, for example `urn:li:sponsoredCampaignGroup:600360846`.',
				},
				costType: {
					type: 'string',
					description: 'New pricing model: `CPM`, `CPC` or `CPV`.',
					default: '',
					enum: ['', 'CPM', 'CPC', 'CPV'],
				},
				dailyBudget: {
					type: 'object',
					description: 'New daily budget.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				totalBudget: {
					type: 'object',
					description: 'New total budget. Use `delete` with `totalBudget` to remove it.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				unitCost: {
					type: 'object',
					description:
						'New bid, target cost or cost cap. Update it together with `optimizationTargetType` when switching bidding strategies.',
					properties: {
						amount: {
							type: 'string',
							description:
								'The amount of money as a decimal number string, for example `30.00`.',
						},
						currencyCode: {
							type: 'string',
							description:
								'ISO 4217 currency code, for example `USD`. It must match the currency of the ad account.',
						},
					},
					required: [],
				},
				targetingCriteria: {
					description:
						'Targeting criteria of the campaign in the vendor format: an object with `include` (an `and` array of `or` objects) and optionally `exclude` (an `or` object), where each `or` object maps an ad targeting facet URN (for example `urn:li:adTargetingFacet:locations`) to an array of entity URNs (for example `urn:li:geo:103644278`). Example: `{"include":{"and":[{"or":{"urn:li:adTargetingFacet:locations":["urn:li:geo:103644278"]}},{"or":{"urn:li:adTargetingFacet:interfaceLocales":["urn:li:locale:en_US"]}}]}}`. The `interfaceLocales` facet is required when targeting is set. Replaces the whole targeting of the campaign.',
				},
				objectiveType: {
					type: 'string',
					description: 'New objective of the campaign.',
					default: '',
					enum: [
						'',
						'BRAND_AWARENESS',
						'ENGAGEMENT',
						'JOB_APPLICANTS',
						'LEAD_GENERATION',
						'WEBSITE_CONVERSIONS',
						'WEBSITE_VISIT',
						'VIDEO_VIEWS',
					],
				},
				optimizationTargetType: {
					type: 'string',
					description: 'New optimization target type.',
					default: '',
					enum: [
						'',
						'NONE',
						'ENHANCED_CONVERSION',
						'MAX_IMPRESSION',
						'MAX_CLICK',
						'MAX_CONVERSION',
						'MAX_VIDEO_VIEW',
						'MAX_LEAD',
						'MAX_QUALIFIED_LEAD',
						'MAX_REACH',
						'TARGET_COST_PER_CLICK',
						'TARGET_COST_PER_IMPRESSION',
						'TARGET_COST_PER_VIDEO_VIEW',
						'CAP_COST_AND_MAXIMIZE_CLICKS',
						'CAP_COST_AND_MAXIMIZE_IMPRESSIONS',
						'CAP_COST_AND_MAXIMIZE_VIDEO_VIEWS',
						'CAP_COST_AND_MAXIMIZE_LEADS',
					],
				},
				creativeSelection: {
					type: 'string',
					description: 'New creative rotation mode.',
					default: '',
					enum: ['', 'ROUND_ROBIN', 'OPTIMIZED'],
				},
				associatedEntity: {
					type: 'string',
					description: 'New beneficiary URN, for example `urn:li:organization:2414183`.',
				},
				audienceExpansionEnabled: {
					type: 'boolean',
					description: 'Enable or disable Audience Expansion.',
				},
				offsiteDeliveryEnabled: {
					type: 'boolean',
					description: 'Enable or disable delivery on the LinkedIn Audience Network.',
				},
				connectedTelevisionOnly: {
					type: 'boolean',
					description:
						'Switch the campaign to or from a Connected TV only campaign. LinkedIn validates the campaign as it will be after the patch (`offsiteDeliveryEnabled` must be true and publisher restriction files must be CTV lists).',
				},
				offsitePreferences: {
					type: 'object',
					description: 'New LinkedIn Audience Network placement preferences.',
					properties: {
						iabCategories: {
							type: 'object',
							description:
								'IAB categories the campaign is served on or excluded from. Exclude takes precedence over include.',
							properties: {
								include: {
									type: 'array',
									description:
										'IAB category URNs to serve on, for example `urn:li:iabCategory:IAB5`.',
									items: { type: 'string', description: 'An IAB category URN.' },
								},
								exclude: {
									type: 'array',
									description:
										'IAB category URNs to exclude, for example `urn:li:iabCategory:IAB20`.',
									items: { type: 'string', description: 'An IAB category URN.' },
								},
							},
							required: [],
						},
						publisherRestrictionFiles: {
							type: 'object',
							description:
								'Uploaded publisher files with web domains or app store URLs. Only allowlists are accepted in `include` and only blocklists in `exclude`.',
							properties: {
								include: {
									type: 'array',
									description:
										'Publisher file URNs to serve on, `urn:li:adPublisherFile:{id}`.',
									items: { type: 'string', description: 'A publisher file URN.' },
								},
								exclude: {
									type: 'array',
									description:
										'Publisher file URNs not to serve on, `urn:li:adPublisherFile:{id}`.',
									items: { type: 'string', description: 'A publisher file URN.' },
								},
							},
							required: [],
						},
					},
					required: [],
				},
				optimizationPreference: {
					type: 'object',
					description: 'New frequency cap settings.',
					properties: {
						frequencyOptimizationPreference: {
							type: 'object',
							description:
								'Frequency cap of the campaign. Supported for the `BRAND_AWARENESS` objective.',
							properties: {
								optimizationType: {
									type: 'string',
									description:
										'Type of frequency optimization. LinkedIn supports `MAX_FREQUENCY` only.',
									default: '',
									enum: ['', 'MAX_FREQUENCY'],
								},
								frequency: {
									type: 'number',
									description:
										'Maximum number of times the campaign is shown to a member in the time span. Between 3 and 30 for `MAX_FREQUENCY`.',
									minimum: 3,
									maximum: 30,
								},
								timeSpan: {
									type: 'object',
									description: 'Time span of the frequency rule.',
									properties: {
										duration: {
											type: 'number',
											description:
												'Length of the time span. LinkedIn supports `7` only.',
											minimum: 7,
											maximum: 7,
										},
										unit: {
											type: 'string',
											description:
												'Unit of the duration. LinkedIn supports `DAY` only.',
											default: '',
											enum: ['', 'DAY'],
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
				locale: {
					type: 'object',
					description: 'New locale of the campaign.',
					properties: {
						language: {
							type: 'string',
							description:
								'Lowercase two-letter ISO 639 language code, for example `en`.',
						},
						country: {
							type: 'string',
							description:
								'Uppercase two-letter ISO 3166 country code, for example `US`.',
						},
					},
					required: [],
				},
				politicalIntent: {
					type: 'string',
					description:
						'New political advertising declaration; update it when the targeting changes.',
					default: '',
					enum: ['', 'POLITICAL', 'NOT_POLITICAL', 'NOT_DECLARED'],
				},
				delete: {
					type: 'string',
					description:
						'Fields to remove from the campaign. Removing `totalBudget` makes the campaign budget unlimited.',
					default: '',
					enum: ['', 'totalBudget'],
				},
			},
			required: ['adAccountId', 'id'],
		},
		outputSchema: { type: 'object', properties: {}, required: [] },
	},
	{
		appName: 'linkedin-ads-campaign-mgmt',
		appVersion: 1,
		endpointName: 'updateCreative',
		label: 'Update a creative',
		description:
			'Partially updates the status, name, lead gen call to action or event preview of a creative.',
		context:
			'---\nname: updateCreative\ndescription: Partially updates the status, name, lead gen call to action or event preview of a creative.\n---\n\nCalls `POST /rest/adAccounts/{adAccountId}/creatives/{creativeUrn}` once with the header `X-RestLi-Method: PARTIAL_UPDATE` and returns nothing (LinkedIn answers `204 No Content`).\n\n## Behaviour\n\n- Partial update: only the fields you provide are sent; omitted fields keep their value. Transformations: the colons of the creative URN are percent-encoded in the path; empty optional values are removed from `$set`; `hidePreviewVideo` is sent as a nested Rest.li patch `patch.content.eventAd.$set.hidePreviewVideo` (a top-level `$set` of `content` would replace the whole content union), and the `content` branch is omitted when the input is empty. Nothing else is changed.\n- `intendedStatus` `PENDING_DELETION` starts the deletion of the creative, which is why the endpoint is marked as able to remove data.\n- LinkedIn documents these updatable fields only: `intendedStatus`, `name`, `leadgenCallToAction` and `content.eventAd.hidePreviewVideo`. No field can be cleared.\n- Read the creative with `getCreative` first when you need its current values. The two calls are not chained.\n- A `DRAFT` creative, or one whose campaign is in `DRAFT`, is deleted with a `DELETE` request (available through `arbitraryCall`); any other creative is deleted by setting `intendedStatus` `PENDING_DELETION`.\n\nReference: [Update a Creative](https://learn.microsoft.com/en-us/linkedin/marketing/integrations/ads/account-structure/create-and-manage-creatives?view=li-lms-2026-05#update-a-creative).\n',
		accounts: { linkedin2: { scope: ['rw_ads'] }, 'linkedin-openid': { scope: ['rw_ads'] } },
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
				adAccountId: {
					type: 'number',
					description: 'Numeric ID of the ad account, for example `512427088`.',
				},
				id: {
					type: 'string',
					description:
						'URN of the creative, for example `urn:li:sponsoredCreative:119962155`.',
				},
				intendedStatus: {
					type: 'string',
					description:
						'New intended status. A creative under review cannot be paused (LinkedIn answers `400`); `CANCELED` hides the creative from campaign listings; `PENDING_DELETION` starts the deletion of a non-draft creative.',
					default: '',
					enum: [
						'',
						'ACTIVE',
						'PAUSED',
						'ARCHIVED',
						'CANCELED',
						'DRAFT',
						'PENDING_DELETION',
					],
				},
				name: { type: 'string', description: 'New name of the creative.' },
				leadgenCallToAction: {
					type: 'object',
					description:
						'New call-to-action. The object is replaced as a whole, so send `destination` and `label` together. `destination` can be changed only while the creative is in `DRAFT`.',
					properties: {
						destination: {
							type: 'string',
							description:
								'URN of the approved lead gen form, for example `urn:li:adForm:1234`.',
						},
						label: {
							type: 'string',
							description: 'Label of the call-to-action button.',
							default: '',
							enum: [
								'',
								'APPLY',
								'DOWNLOAD',
								'VIEW_QUOTE',
								'LEARN_MORE',
								'SIGN_UP',
								'SUBSCRIBE',
								'REGISTER',
								'REQUEST_DEMO',
								'JOIN',
								'ATTEND',
								'UNLOCK_FULL_DOCUMENT',
								'SHOP_NOW',
								'BUY_NOW',
								'SEE_MORE',
							],
						},
					},
					required: [],
				},
				hidePreviewVideo: {
					type: 'boolean',
					description:
						'For an Event Ad creative of a live video event with a lead gen form: hide the sneak peek of the live video.',
				},
			},
			required: ['adAccountId', 'id'],
		},
		outputSchema: { type: 'object', properties: {}, required: [] },
	},
];
