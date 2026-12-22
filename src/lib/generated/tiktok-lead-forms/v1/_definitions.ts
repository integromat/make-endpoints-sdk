// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'tiktok-lead-forms',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the TikTok API for Business, mirroring the "Make an API Call" module.\n\nThe base URL is `https://business-api.tiktok.com/open_api`. Provide the remaining path, starting with `/` and\nincluding the API version, in the URL parameter (e.g. `/v1.3/user/info/`). Authentication is handled automatically\nvia the app\'s connection (the `Access-Token` header).\n\n- The other endpoints of this app call `https://business-api.tiktok.com/open_api/v1.3`. This endpoint\'s base has no version, so the version is part of `url`.\n- Array and object values in GET query parameters must be sent as JSON strings, such as `["LEAD_GEN","POP_UP_FORM"]`.\n- On write requests (`POST`, `PUT`, `PATCH`), send the `Content-Type: application/json` header explicitly in `headers`.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n- The lead download route (`/v1.3/page/lead/task/download/`) cannot be used through this endpoint. On success it returns a CSV file, not JSON, so the call ends in an error. Creating and checking a lead download task (`/v1.3/page/lead/task/`) works. It needs the `x-lead-region` header (`eu` or `us`) for leads stored in the EEA, Switzerland, the UK, or the US.\n- For security, URLs that contain `access_token` are blocked. These are the `oauth2/access_token/` routes, including `/v1.3/oauth2/access_token/tip_sdk/create/`, `/v1.3/oauth2/access_token/tip_sdk/renew/` and `/v1.3/oauth2/access_token/tip_sdk/validate/`, which create or return access tokens. For such a URL the endpoint sends no request and returns only `body.message` with the reason. It is not an error.\n\nRefer to the [TikTok API for Business reference](https://business-api.tiktok.com/portal/docs) for available\nendpoints, required parameters, and response schemas.\n',
		accounts: { 'tiktok-lead-forms': { scope: [] } },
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
						'Enter the part of the URL that comes after `https://business-api.tiktok.com/open_api`, including the API version. For example, `/v1.3/user/info/`. URLs that contain `access_token` (the `oauth2/access_token/` routes, such as the TIP Editor SDK token routes) are blocked, because they return access tokens.',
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
		appName: 'tiktok-lead-forms',
		appVersion: 1,
		endpointName: 'getLead',
		label: 'Get a lead',
		description: 'Gets an Instant Form lead or a direct message lead.',
		context:
			'---\nname: getLead\ndescription: Gets an Instant Form lead or a direct message lead.\n---\n\nGets a lead with `GET /open_api/v1.3/lead/get/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1832112833212434)) and returns the raw TikTok response: `code`, `message`, `request_id`, and `data` with `lead_data` (the answers) and `meta_data` (lead ID, form, campaign, ad group, ad, and create time).\n\n## What this call returns\n\n- It returns one lead. It has no lead ID input, and the TikTok docs do not say which lead it returns when there are several. It cannot list leads and has no paging.\n- A test lead is returned too. When the form had only a test lead, this call returned that lead.\n- For `DIRECT_MESSAGE`, when the account had no direct message lead, TikTok returned a dummy test lead: sample text in every `lead_data` field, `0` for the campaign, ad group, ad, and page IDs, and the current time as `create_time`.\n- The keys of `lead_data` depend on the questions of the form. Get the field names with the getLeadFields endpoint.\n\n## Which IDs to send\n\n- `lead_source` is always required.\n- Send `advertiser_id` for a lead under an ad account, or `library_id` for a lead under a Business Center form library.\n- For `INSTANT_FORM`, also send `page_id` (the Instant Form ID from the listPages endpoint). Do not send `page_id` for `DIRECT_MESSAGE`.\n',
		accounts: { 'tiktok-lead-forms': { scope: [] } },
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
				lead_source: {
					type: 'string',
					description: 'Where the lead comes from.',
					enum: ['INSTANT_FORM', 'DIRECT_MESSAGE'],
				},
				advertiser_id: {
					type: 'string',
					description:
						'The ID of the ad account that the lead belongs to. Required when the lead is under an ad account. Get advertiser IDs with the listAdvertisers endpoint.',
				},
				library_id: {
					type: 'string',
					description:
						'The ID of the Business Center form library that the lead belongs to. Required when the lead is under a form library. Get library IDs with the listFormLibraries endpoint.',
				},
				page_id: {
					type: 'string',
					description:
						'The ID of the Instant Form. Required when `lead_source` is `INSTANT_FORM`. Not supported when `lead_source` is `DIRECT_MESSAGE`. Get Instant Form IDs with the listPages endpoint.',
				},
			},
			required: ['lead_source'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'The response message.' },
				request_id: {
					type: 'string',
					description: 'The log ID of the request, which uniquely identifies it.',
				},
				data: {
					type: 'object',
					description: 'The returned data.',
					properties: {
						lead_data: {
							description:
								'The answers of the lead, as an object with one key per question, such as `email`, `name`, or `phone_number`. The keys depend on the questions set in the Instant Form or collected in the direct message. Get the field names with the getLeadFields endpoint.',
						},
						meta_data: {
							type: 'object',
							description: 'Metadata about the lead.',
							properties: {
								lead_source: {
									type: 'string',
									description:
										'The source of the lead: `INSTANT_FORM` (an Instant Form) or `DIRECT_MESSAGE` (a direct message of the associated Business Account).',
								},
								lead_id: { type: 'string', description: 'The ID of the lead.' },
								page_id: {
									type: 'string',
									description:
										'The ID of the Instant Form. `0` when `lead_source` is `DIRECT_MESSAGE`.',
								},
								campaign_id: {
									type: 'string',
									description: 'The ID of the campaign.',
								},
								campaign_name: {
									type: 'string',
									description: 'The name of the campaign.',
								},
								adgroup_id: {
									type: 'string',
									description: 'The ID of the ad group.',
								},
								adgroup_name: {
									type: 'string',
									description: 'The name of the ad group.',
								},
								ad_id: { type: 'string', description: 'The ID of the ad.' },
								ad_name: { type: 'string', description: 'The name of the ad.' },
								create_time: {
									type: 'string',
									description:
										'When the lead was created, in the format `YYYY-MM-DD HH:MM:SS` (UTC).',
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
		appName: 'tiktok-lead-forms',
		appVersion: 1,
		endpointName: 'getLeadFields',
		label: 'Get lead fields',
		description: 'Gets the fields of an Instant Form or of direct message leads.',
		context:
			'---\nname: getLeadFields\ndescription: Gets the fields of an Instant Form or of direct message leads.\n---\n\nGets the lead fields with `GET /open_api/v1.3/lead/field/get/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1832112377641026)) and returns the raw TikTok response: `code`, `message`, `request_id`, and `data` with `fields` (the field names) and `meta_data`.\n\n## Which IDs to send\n\n- `lead_source` is always required.\n- Send `advertiser_id` for leads under an ad account, or `library_id` for leads under a Business Center form library.\n- For `INSTANT_FORM`, also send `page_id` (the Instant Form ID from the listPages endpoint). Do not send `page_id` for `DIRECT_MESSAGE`.\n\nThe field names are the keys of the answers that TikTok sends for each new lead of this form, and the keys of `data.lead_data` in the getLead endpoint.\n',
		accounts: { 'tiktok-lead-forms': { scope: [] } },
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
				lead_source: {
					type: 'string',
					description: 'Where the leads come from.',
					enum: ['INSTANT_FORM', 'DIRECT_MESSAGE'],
				},
				advertiser_id: {
					type: 'string',
					description:
						'The ID of the ad account that the leads belong to. Required when the leads are under an ad account. Get advertiser IDs with the listAdvertisers endpoint.',
				},
				library_id: {
					type: 'string',
					description:
						'The ID of the Business Center form library that the leads belong to. Required when the leads are under a form library. Get library IDs with the listFormLibraries endpoint.',
				},
				page_id: {
					type: 'string',
					description:
						'The ID of the Instant Form. Required when `lead_source` is `INSTANT_FORM`. Not supported when `lead_source` is `DIRECT_MESSAGE`. Get Instant Form IDs with the listPages endpoint.',
				},
			},
			required: ['lead_source'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'The response message.' },
				request_id: {
					type: 'string',
					description: 'The log ID of the request, which uniquely identifies it.',
				},
				data: {
					type: 'object',
					description: 'The returned data.',
					properties: {
						fields: {
							type: 'array',
							description:
								'The fields of the Instant Form or of the direct message leads. They depend on the questions set in the Instant Form or collected in the direct messages.',
							items: {
								type: 'string',
								description: 'A field name, such as `email` or `phone_number`.',
							},
						},
						meta_data: {
							type: 'object',
							description:
								'Metadata about the Instant Form or the direct message leads.',
							properties: {
								create_time: {
									type: 'string',
									description:
										'When the Instant Form was created, or when the direct message lead was collected, in the format `YYYY-MM-DD HH:MM:SS` (UTC).',
								},
								page_id: {
									type: 'string',
									description:
										'The ID of the Instant Form. `0` when `lead_source` is `DIRECT_MESSAGE`.',
								},
								page_name: {
									type: 'string',
									description:
										'The name of the Instant Form. Empty when `lead_source` is `DIRECT_MESSAGE`.',
								},
								page_url: {
									type: 'string',
									description:
										'The URL of the Instant Form. Empty when `lead_source` is `DIRECT_MESSAGE`.',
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
		appName: 'tiktok-lead-forms',
		appVersion: 1,
		endpointName: 'listAdvertisers',
		label: 'List advertisers',
		description: 'Lists the advertiser accounts that authorized the connection.',
		context:
			'---\nname: listAdvertisers\ndescription: Lists the advertiser accounts that authorized the connection.\n---\n\nLists the advertiser accounts that authorized this TikTok connection, with `GET /open_api/v1.3/oauth2/advertiser/get/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1738455508553729)). Returns the raw TikTok response: `code`, `message`, `request_id`, and `data.list` with `advertiser_id` and `advertiser_name`.\n\nUse the returned `advertiser_id` values as `advertiser_id` in the listPages and getLeadFields endpoints.\n\nThe call takes no inputs and returns all authorized advertisers in one response; TikTok documents no paging for it.\n\n## Transformations\n\n- The TikTok app ID and app secret that this call requires are taken from the connection and sent in the query string. They are not inputs, are masked in logs, and are not returned.\n',
		accounts: { 'tiktok-lead-forms': { scope: [] } },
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
						'The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'The response message.' },
				request_id: {
					type: 'string',
					description: 'The log ID of the request, which uniquely identifies it.',
				},
				data: {
					type: 'object',
					description: 'The returned data.',
					properties: {
						list: {
							type: 'array',
							description: 'The advertiser accounts that authorized the connection.',
							items: {
								type: 'object',
								description: 'An advertiser account.',
								properties: {
									advertiser_id: {
										type: 'string',
										description: 'The advertiser ID.',
									},
									advertiser_name: {
										type: 'string',
										description: 'The advertiser name.',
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
		appName: 'tiktok-lead-forms',
		appVersion: 1,
		endpointName: 'listFormLibraries',
		label: 'List form libraries',
		description: 'Lists the form libraries that you have access to.',
		context:
			'---\nname: listFormLibraries\ndescription: Lists the form libraries that you have access to.\n---\n\nLists form libraries with `GET /open_api/v1.3/page/library/get/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1740029915327489)) and returns the raw TikTok response: `code`, `message`, `request_id`, `data.list`, and `data.page_info`.\n\nA form library is a container in a Business Center for the Instant Forms and leads moved there from an ad account. Use the returned `library_id` as `library_id` in the listPages and getLeadFields endpoints.\n\n## Paging\n\nSend `page` and `page_size` to page through the results, and read `data.page_info.total_page` to know when to stop. TikTok does not document defaults or a maximum. In a live run, an empty input returned page 1 with a page size of 10.\n',
		accounts: { 'tiktok-lead-forms': { scope: [] } },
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
				page: {
					type: 'number',
					description: 'The page number to return. TikTok does not document a default.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description:
						'The number of form libraries per page. TikTok does not document a default or a maximum.',
					minimum: 1,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'The response message.' },
				request_id: {
					type: 'string',
					description: 'The log ID of the request, which uniquely identifies it.',
				},
				data: {
					type: 'object',
					description: 'The returned data.',
					properties: {
						list: {
							type: 'array',
							description: 'The form libraries.',
							items: {
								type: 'object',
								description:
									'A form library, which holds the leads of an ad account in a Business Center.',
								properties: {
									library_id: {
										type: 'string',
										description: 'The form library ID.',
									},
									library_name: {
										type: 'string',
										description: 'The form library name.',
									},
									advertiser_id: {
										type: 'string',
										description:
											'The ID of the ad account whose leads the library holds.',
									},
									create_time: {
										type: 'string',
										description:
											'When the library was created, in the format `YYYY-MM-DD HH:MM:SS`.',
									},
									update_time: {
										type: 'string',
										description:
											'When the library was last updated, in the format `YYYY-MM-DD HH:MM:SS`.',
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'The paging information.',
							properties: {
								page: { type: 'number', description: 'The current page number.' },
								page_size: { type: 'number', description: 'The page size.' },
								total_number: {
									type: 'number',
									description: 'The total number of results.',
								},
								total_page: {
									type: 'number',
									description: 'The total number of pages.',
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
		appName: 'tiktok-lead-forms',
		appVersion: 1,
		endpointName: 'listPages',
		label: 'List pages',
		description: 'Lists the Instant Forms and other pages of an ad account or a form library.',
		context:
			'---\nname: listPages\ndescription: Lists the Instant Forms and other pages of an ad account or a form library.\n---\n\nLists pages with `GET /open_api/v1.3/page/get/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1820826387779586)) and returns the raw TikTok response: `code`, `message`, `request_id`, and `data` with `list` and `page_info`.\n\nBy default TikTok returns only Instant Forms (`business_type` `LEAD_GEN`). Use `business_type` or `business_types` to list other page types. The returned `page_id` of an Instant Form is the `page_id` that the getLeadFields endpoint takes.\n\n## Which ID to send\n\nSend either `advertiser_id` (pages of an ad account; get it with the listAdvertisers endpoint) or `library_id` (pages in a Business Center form library; get it with the listFormLibraries endpoint).\n\n## Filters\n\n- `title` matches the page name exactly.\n- `update_time_range` needs both `start` and `end` in the format `YYYY-MM-DD HH:MM:SS` (UTC).\n- When `business_types` is sent, `business_type` is ignored.\n\n## Paging\n\nOne call returns one page. Send `page` (default 1) and `page_size` (default 10, maximum 100), and call again with the next `page` while `page` is lower than `data.page_info.total_page`.\n\n## Transformations\n\n- `update_time_range` and `business_types` are sent as JSON strings in the query string, because TikTok expects object and array query values in that form.\n- Before that, empty values are removed from these two inputs, so an omitted input is not sent as `[]` or as an empty range.\n',
		accounts: { 'tiktok-lead-forms': { scope: [] } },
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
						'The ID of the ad account whose pages you want to list. Send either `advertiser_id` or `library_id`. Get advertiser IDs with the listAdvertisers endpoint.',
				},
				library_id: {
					type: 'string',
					description:
						'The ID of a Business Center form library whose pages you want to list. Send either `advertiser_id` or `library_id`. Get library IDs with the listFormLibraries endpoint.',
				},
				status: {
					type: 'string',
					description: 'Returns only pages with this status.',
					default: '',
					enum: ['', 'EDITED', 'PUBLISHED'],
				},
				update_time_range: {
					type: 'object',
					description:
						'Returns only pages last updated in this time range. When you send it, send both `start` and `end`.',
					properties: {
						start: {
							type: 'string',
							description:
								'The start of the range, in the format `YYYY-MM-DD HH:MM:SS` (UTC). For example, `2024-01-01 00:00:00`. Required when `update_time_range` is sent.',
						},
						end: {
							type: 'string',
							description:
								'The end of the range, in the format `YYYY-MM-DD HH:MM:SS` (UTC). For example, `2024-01-31 23:59:59`. Required when `update_time_range` is sent.',
						},
					},
					required: [],
				},
				business_type: {
					type: 'string',
					description:
						'Returns only pages of this type. TikTok uses `LEAD_GEN` (Instant Form) when neither `business_type` nor `business_types` is sent. Ignored when `business_types` is sent.',
					default: '',
					enum: [
						'',
						'LEAD_GEN',
						'STORE_FRONT',
						'APP_PROFILE_PAGE',
						'TIKTOK_INSTANT_PAGE',
						'SHOP_ADS_PLP',
						'SHOP_ADS_PDP',
						'POP_UP_FORM',
					],
				},
				business_types: {
					type: 'string',
					description:
						'Returns only pages of these types. When sent, `business_type` is ignored.',
					default: '',
					enum: [
						'',
						'LEAD_GEN',
						'STORE_FRONT',
						'APP_PROFILE_PAGE',
						'TIKTOK_INSTANT_PAGE',
						'SHOP_ADS_PLP',
						'SHOP_ADS_PDP',
						'POP_UP_FORM',
					],
				},
				page: {
					type: 'number',
					description: 'The page number to return. Default: `1`.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description:
						'The number of pages to return per page of results. Default: `10`. Maximum: `100`.',
					minimum: 1,
					maximum: 100,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				code: {
					type: 'number',
					description:
						'The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).',
				},
				message: { type: 'string', description: 'The response message.' },
				request_id: {
					type: 'string',
					description: 'The log ID of the request, which uniquely identifies it.',
				},
				data: {
					type: 'object',
					description: 'The returned data.',
					properties: {
						list: {
							type: 'array',
							description: 'The pages.',
							items: {
								type: 'object',
								description: 'A page, such as an Instant Form.',
								properties: {
									page_id: {
										type: 'string',
										description:
											'The page ID. For an Instant Form, this is the form ID.',
									},
									status: {
										type: 'string',
										description:
											'The page status: `EDITED` (draft) or `PUBLISHED` (ready).',
									},
									preview_url: {
										type: 'string',
										description:
											'The preview link of the page. It is generated when the page is ready and is empty while the page is a draft.',
									},
									template_id: {
										type: 'string',
										description: 'The ID of the template that the page uses.',
									},
									template_name: {
										type: 'string',
										description:
											'The name of the template type that the page uses.',
									},
									supported_objectives: {
										type: 'array',
										description:
											'The campaign objectives that the page template is compatible with. Returned only when the page has a template that is compatible with certain objectives. Values: `APP_PROMOTION`, `WEB_CONVERSIONS`, `LEAD_GENERATION`, `TRAFFIC`, `REACH`, `VIDEO_VIEWS`, `ENGAGEMENT`, `PRODUCT_SALES`, `RF_REACH`.',
										items: {
											type: 'string',
											description: 'A campaign objective.',
										},
									},
									thumbnail: {
										type: 'string',
										description: 'The preview thumbnail image of the page.',
									},
									create_time: {
										type: 'string',
										description:
											'When the page was created, in the format `YYYY-MM-DD HH:MM:SS` (UTC).',
									},
									update_time: {
										type: 'string',
										description:
											'When the page was last updated, in the format `YYYY-MM-DD HH:MM:SS` (UTC).',
									},
									publish_time: {
										type: 'string',
										description:
											'When the page was published, in the format `YYYY-MM-DD HH:MM:SS` (UTC).',
									},
									app_id: {
										type: 'string',
										description:
											'The ID of the app specified in the page. Returned for App Profile Pages and for TikTok Instant Pages that specify an app.',
									},
									has_cpp: {
										type: 'boolean',
										description:
											'Whether the TikTok Instant Page contains a Custom Product Page. Returned only for TikTok Instant Pages.',
									},
									destination_urls: {
										type: 'array',
										description:
											'The destination URLs. Returned for Instant Forms, App Profile Pages, and TikTok Instant Pages.',
										items: {
											type: 'string',
											description: 'A destination URL.',
										},
									},
									messaging_app_type: {
										type: 'string',
										description:
											'The instant messaging app associated with the TikTok Instant Page: `MESSENGER`, `WHATSAPP`, or `IM_URL` (no app associated).',
									},
									messaging_app_account_id: {
										type: 'string',
										description:
											'The ID of the instant messaging app account: the Facebook Page ID for `MESSENGER`, the WhatsApp phone number for `WHATSAPP`, and an empty string for `IM_URL`.',
									},
									transfer_status: {
										type: 'string',
										description:
											'Whether the page has been transferred to a Business Center: `UNSET` or `TRANSFERRED`.',
									},
									user_id: {
										type: 'string',
										description: 'The ID of the user who created the page.',
									},
									is_associated: {
										type: 'boolean',
										description:
											'Whether the Storefront Page is associated with an ad. A Storefront Page can be associated with one ad only.',
									},
									duplicate_id: {
										type: 'string',
										description:
											'The ID of the page that this page was duplicated from.',
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'The paging information.',
							properties: {
								page: { type: 'number', description: 'The current page number.' },
								page_size: { type: 'number', description: 'The page size.' },
								total_number: {
									type: 'number',
									description: 'The total number of results.',
								},
								total_page: {
									type: 'number',
									description: 'The total number of pages.',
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
];
