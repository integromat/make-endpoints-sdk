// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'tiktok-conversions',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the TikTok API for Business.\n\nThe base URL is `https://business-api.tiktok.com/open_api/`. Provide the remaining path, including the API version,\nin the URL parameter (e.g. `v1.3/user/info/`). Authentication is handled automatically via the app\'s connection\n(the `Access-Token` header).\n\n- The other endpoints of this app call `https://business-api.tiktok.com/open_api/v1.3`. This endpoint\'s base has no version, so the version is part of `url`.\n- Array and object values in GET query parameters must be sent as JSON strings, such as `["123","456"]`.\n- On write requests (`POST`, `PUT`, `PATCH`), send the `Content-Type: application/json` header explicitly in `headers`.\n- The body is sent as given. For `v1.3/event/track/`, `user.email`, `user.phone`, and `user.external_id` must already be SHA-256 hashed; the reportEvents endpoint hashes them for you.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n- For security, URLs that contain `access_token` are blocked. These are the `oauth2/access_token/` routes, including `v1.3/oauth2/access_token/tip_sdk/create/`, `v1.3/oauth2/access_token/tip_sdk/renew/` and `v1.3/oauth2/access_token/tip_sdk/validate/`, which create or return access tokens. For such a URL the endpoint sends no request and returns only `body.message` with the reason. It is not an error.\n\nRefer to the [TikTok API for Business reference](https://business-api.tiktok.com/portal/docs) for available\nendpoints, required parameters, and response schemas.\n',
		accounts: { 'tiktok-conversions': { scope: [] } },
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
						'Enter the part of the URL that comes after `https://business-api.tiktok.com/open_api/`, including the API version. For example, `v1.3/user/info/`. URLs that contain `access_token` (the `oauth2/access_token/` routes, such as the TIP Editor SDK token routes) are blocked, because they return access tokens.',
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
		appName: 'tiktok-conversions',
		appVersion: 1,
		endpointName: 'listAdvertisers',
		label: 'List advertisers',
		description: 'Lists the advertiser accounts that authorized the connection.',
		context:
			'---\nname: listAdvertisers\ndescription: Lists the advertiser accounts that authorized the connection.\n---\n\nLists the advertiser accounts that authorized this TikTok connection, with `GET /open_api/v1.3/oauth2/advertiser/get/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1738455508553729)). Returns the raw TikTok response: `code`, `message`, `request_id`, and `data.list` with `advertiser_id` and `advertiser_name`.\n\nUse the returned `advertiser_id` as `advertiser_id` in the listPixels, listOfflineEventSets, listCrmEventSets, and listApps endpoints.\n\nThe call takes no inputs and returns all authorized advertisers in one response; TikTok documents no paging for it.\n\n## Transformations\n\n- The TikTok app ID and app secret that this call requires are taken from the connection and sent in the query string. They are not inputs, are masked in logs, and are not returned.\n',
		accounts: { 'tiktok-conversions': { scope: [] } },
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
		appName: 'tiktok-conversions',
		appVersion: 1,
		endpointName: 'listApps',
		label: 'List apps',
		description: 'Lists the mobile apps of an advertiser account.',
		context:
			'---\nname: listApps\ndescription: Lists the mobile apps of an advertiser account.\n---\n\nLists the mobile apps of an advertiser account, with `GET /open_api/v1.3/app/list/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1740859313270786)). Returns the raw TikTok response: `code`, `message`, `request_id`, and `data.apps`.\n\nUse `tiktok_apps[].tiktok_app_id` of an app as `event_source_id` for app events in the reportEvents endpoint. TikTok returns it only when the app\'s Mobile Measurement Partner is supported. Get `advertiser_id` from the listAdvertisers endpoint.\n\n- Filter by `app_platform_ids`.\n- TikTok documents no paging for this call; all matching apps come in one response.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n\n## Transformations\n\n- `app_platform_ids` is sent as a JSON string in the query string, such as `["123","456"]`, as TikTok expects for array query values. Empty items are removed first; an empty list is not sent.\n',
		accounts: { 'tiktok-conversions': { scope: [] } },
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
					description: 'The advertiser ID. Use the listAdvertisers endpoint to get it.',
				},
				app_platform_ids: {
					type: 'array',
					description: 'Returns only the apps with these app platform IDs.',
					items: { type: 'string', description: 'An app platform ID.' },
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
						apps: {
							type: 'array',
							description: 'The mobile apps.',
							items: {
								type: 'object',
								description: 'A mobile app.',
								properties: {
									advertiser_id: {
										type: 'string',
										description: 'The advertiser ID.',
									},
									app_platform_id: {
										type: 'string',
										description: 'The app platform ID.',
									},
									app_name: { type: 'string', description: 'The app name.' },
									self_attribution_enabled: {
										type: 'boolean',
										description:
											'Whether self-attribution, instead of third-party attribution, is enabled for the app.',
									},
									skan_allowed: {
										type: 'string',
										description:
											'Whether the app can be used in iOS 14 Dedicated Campaigns: `ALLOWED` or `NOT_ALLOWED`.',
									},
									advanced_dedicated_campaign_allowed: {
										type: 'boolean',
										description:
											'Whether the app can be used in Advanced Dedicated Campaigns.',
									},
									is_attribution_flex_enable: {
										type: 'boolean',
										description:
											'Whether the app is eligible for Attribution Source Optimization in Upgraded Smart+ ad group creation.',
									},
									download_url: {
										type: 'string',
										description: 'The app download link.',
									},
									icon: {
										type: 'object',
										description: 'The app icon.',
										properties: {
											height: {
												type: 'number',
												description: 'The icon height.',
											},
											web_uri: {
												type: 'string',
												description: 'The URI of the icon image.',
											},
											width: {
												type: 'number',
												description: 'The icon width.',
											},
										},
										required: [],
									},
									app_id: { type: 'string', description: 'The app ID.' },
									package_name: {
										type: 'string',
										description: 'The app package name.',
									},
									tiktok_apps: {
										type: 'array',
										description: 'The TikTok App ID information.',
										items: {
											type: 'object',
											description: 'A TikTok App ID.',
											properties: {
												tiktok_app_id: {
													type: 'string',
													description:
														'The TikTok App ID, returned only when the tracking Mobile Measurement Partner is supported. Use it as `event_source_id` for app events in the reportEvents endpoint.',
												},
											},
											required: [],
										},
									},
									partner: {
										type: 'object',
										description: 'The third-party tracking partner.',
										properties: {
											partner_id: {
												type: 'string',
												description: 'The partner ID.',
											},
											partner_logo: {
												type: 'string',
												description: 'The URI of the partner logo.',
											},
											partner_name: {
												type: 'string',
												description: 'The partner name.',
											},
											partner_token: {
												type: 'string',
												description:
													"Not described in TikTok's API docs. TikTok's response examples return it empty.",
											},
										},
										required: [],
									},
									platform: {
										type: 'string',
										description: 'The app platform: `ANDROID` or `IOS`.',
									},
									enable_retargeting: {
										type: 'string',
										description:
											'Whether retargeting attribution is requested: `RETARGETING` or `NON_RETARGETING`. The setting has no effect; retargeting attribution is set in Events Manager.',
									},
									tracking_url: {
										type: 'object',
										description:
											'The tracking links from the third-party tracking partner.',
										properties: {
											click_url: {
												type: 'string',
												description: 'The tracking link for clicks.',
											},
											impression_url: {
												type: 'string',
												description:
													'The default tracking link for impressions.',
											},
											retargeting_click_url: {
												type: 'string',
												description:
													'The tracking link for retargeting clicks.',
											},
											retargeting_impression_url: {
												type: 'string',
												description:
													'The tracking link for retargeting impressions.',
											},
										},
										required: [],
									},
									create_time: {
										type: 'string',
										description:
											'When the app was created, in ISO 8601 format, such as `2026-07-09T15:30:08Z`.',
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
		appName: 'tiktok-conversions',
		appVersion: 1,
		endpointName: 'listCrmEventSets',
		label: 'List CRM event sets',
		description: 'Lists the CRM event sets of an advertiser account.',
		context:
			'---\nname: listCrmEventSets\ndescription: Lists the CRM event sets of an advertiser account.\n---\n\nLists the CRM (customer relationship management) event sets of an advertiser account, with `GET /open_api/v1.3/crm/list/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1780896521680898)). Returns the raw TikTok response: `code`, `message`, `request_id`, and `data.crm_event_sets`.\n\nUse `event_set_id` of an event set as `event_source_id` for CRM events in the reportEvents endpoint. Get `advertiser_id` from the listAdvertisers endpoint.\n\n- Filter by `name` (exact match), `event_set_ids` (up to 50), or both. With both, the result is the one event set that matches both, or none.\n- An advertiser can have up to 50 CRM event sets, and TikTok documents no paging for this call; all matching event sets come in one response.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n- When the advertiser has not given this connection access to the call, TikTok returns code `40001` with the message `advertiser does not grant you /crm/list/:GET permission`. This is an access setting in TikTok, not an input error.\n\n## Transformations\n\n- `event_set_ids` is sent as a JSON string in the query string, such as `["123","456"]`, as TikTok expects for array query values. Empty items are removed first; an empty list is not sent.\n',
		accounts: { 'tiktok-conversions': { scope: [] } },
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
					description: 'The advertiser ID. Use the listAdvertisers endpoint to get it.',
				},
				name: {
					type: 'string',
					description:
						'Returns only the CRM event set with exactly this name, 1 to 40 characters. A name with no match returns an empty list. With both `event_set_ids` and `name`, the result is the one event set that matches both, or none.',
					minimum: 1,
					maximum: 40,
				},
				event_set_ids: {
					type: 'array',
					description:
						'Returns only the CRM event sets with these IDs, up to 50. Unmatched IDs are left out. Without it, all CRM event sets of the advertiser are returned (an advertiser can have up to 50).',
					items: { type: 'string', description: 'A CRM event set ID.' },
					maxItems: 50,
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
						crm_event_sets: {
							type: 'array',
							description: 'The matching CRM event sets.',
							items: {
								type: 'object',
								description: 'A CRM event set.',
								properties: {
									event_set_id: {
										type: 'string',
										description:
											'The CRM event set ID. Use it as `event_source_id` for CRM events in the reportEvents endpoint.',
									},
									name: {
										type: 'string',
										description: 'The name of the CRM event set.',
									},
									create_time: {
										type: 'string',
										description:
											'When the CRM event set was created, in ISO 8601 format, such as `2023-04-15T00:23:38Z`.',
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
		appName: 'tiktok-conversions',
		appVersion: 1,
		endpointName: 'listOfflineEventSets',
		label: 'List offline event sets',
		description: 'Lists the offline event sets of an advertiser account.',
		context:
			'---\nname: listOfflineEventSets\ndescription: Lists the offline event sets of an advertiser account.\n---\n\nLists the offline event sets of an advertiser account, with `GET /open_api/v1.3/offline/get/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1765596808589313)). Returns the raw TikTok response: `code`, `message`, `request_id`, and `data.event_set_list`.\n\nUse `event_set_id` of an event set as `event_source_id` for offline events in the reportEvents endpoint. Get `advertiser_id` from the listAdvertisers endpoint.\n\n- Filter by `event_set_ids`, `name`, or both. With both, the result is the one event set that matches both, or none.\n- TikTok documents no paging for this call; all matching event sets come in one response.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n- When the advertiser has not given this connection access to the call, TikTok returns code `40001` with the message `advertiser does not grant you /offline/get/:GET permission`. This is an access setting in TikTok, not an input error.\n\n## Transformations\n\n- `event_set_ids` is sent as a JSON string in the query string, such as `["123","456"]`, as TikTok expects for array query values. Empty items are removed first; an empty list is not sent.\n',
		accounts: { 'tiktok-conversions': { scope: [] } },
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
					description: 'The advertiser ID. Use the listAdvertisers endpoint to get it.',
				},
				event_set_ids: {
					type: 'array',
					description:
						'Returns only the offline event sets with these IDs. Without it, all offline event sets of the advertiser are returned.',
					items: { type: 'string', description: 'An offline event set ID.' },
				},
				name: {
					type: 'string',
					description:
						'Returns only the offline event set with this name, up to 40 characters. With both `event_set_ids` and `name`, the result is the one event set that matches both, or none.',
					maximum: 40,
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
						event_set_list: {
							type: 'array',
							description: 'The matching offline event sets.',
							items: {
								type: 'object',
								description: 'An offline event set.',
								properties: {
									advertiser_id: {
										type: 'string',
										description: 'The advertiser ID.',
									},
									event_set_id: {
										type: 'string',
										description:
											'The offline event set ID. Use it as `event_source_id` for offline events in the reportEvents endpoint.',
									},
									name: {
										type: 'string',
										description: 'The name of the offline event set.',
									},
									description: {
										type: 'string',
										description:
											'The description of the offline event set; `""` when none was set.',
									},
									auto_tracking: {
										type: 'boolean',
										description:
											'Whether Auto Tracking is enabled for the offline event set.',
									},
									create_time: {
										type: 'string',
										description:
											'When the offline event set was created, in ISO 8601 format, such as `2023-04-15T00:23:38Z`.',
									},
									update_time: {
										type: 'string',
										description:
											'When the offline event set was last updated, in ISO 8601 format, such as `2023-04-15T00:23:38Z`.',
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
		appName: 'tiktok-conversions',
		appVersion: 1,
		endpointName: 'listPixels',
		label: 'List pixels',
		description: 'Lists the pixels of an advertiser account.',
		context:
			'---\nname: listPixels\ndescription: Lists the pixels of an advertiser account.\n---\n\nLists the pixels of an advertiser account, with `GET /open_api/v1.3/pixel/list/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1740858697598978)). Returns the raw TikTok response: `code`, `message`, `request_id`, and `data` with `pixels` and `page_info`.\n\nUse `pixel_code` of a pixel as `event_source_id` for web events in the reportEvents endpoint. Get `advertiser_id` from the listAdvertisers endpoint.\n\n- Filter by `code`, `pixel_id`, or `name` (fuzzy match), or by `filtering.available_for_catalog_only`.\n- Paging: `page` (default `1`) and `page_size` (1 to 20, default `10`). `data.page_info` returns `page`, `page_size`, `total_number`, and `total_page`; call again with the next `page` while `page` is lower than `total_page`.\n- Pixel events in `events` are refreshed every 2 to 4 hours, so events from the last four hours may be missing.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n\n## Transformations\n\n- `filtering` is sent as a JSON string in the query string, as TikTok expects for object query values. Empty values are removed first; an empty `filtering` is not sent.\n',
		accounts: { 'tiktok-conversions': { scope: [] } },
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
					description: 'The advertiser ID. Use the listAdvertisers endpoint to get it.',
				},
				code: {
					type: 'string',
					description: 'Returns only the pixel with this pixel code.',
				},
				pixel_id: {
					type: 'string',
					description: 'Returns only the pixel with this pixel ID.',
				},
				name: {
					type: 'string',
					description:
						'Returns only pixels whose name contains this value (fuzzy match).',
				},
				filtering: {
					type: 'object',
					description: 'Filter conditions.',
					properties: {
						available_for_catalog_only: {
							type: 'boolean',
							description:
								'Whether to return only pixels that can be bound to a catalog as an event source. Default: `false`. See [Bind an event source to a catalog](https://business-api.tiktok.com/portal/docs?id=1740492491200513).',
						},
					},
					required: [],
				},
				order_by: {
					type: 'string',
					description: 'The sort order. Default: `EARLIEST_CREATE`.',
					default: '',
					enum: ['', 'EARLIEST_CREATE', 'LATEST_CREATE'],
				},
				page: { type: 'number', description: 'The page number. Default: `1`.', minimum: 1 },
				page_size: {
					type: 'number',
					description: 'The number of pixels per page, 1 to 20. Default: `10`.',
					minimum: 1,
					maximum: 20,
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
						pixels: {
							type: 'array',
							description: 'The pixels.',
							items: {
								type: 'object',
								description: 'A pixel.',
								properties: {
									pixel_id: { type: 'string', description: 'The pixel ID.' },
									pixel_code: {
										type: 'string',
										description:
											'The pixel code, as shown in Events Manager. Use it as `event_source_id` for web events in the reportEvents endpoint.',
									},
									pixel_name: { type: 'string', description: 'The pixel name.' },
									pixel_category: {
										type: 'string',
										description:
											'To be deprecated in the next API version; it no longer decides which events the pixel can measure. The event category of the pixel: `ONLINE_STORE`, `FILLING_FORM`, `CONTACTS`, `LANDING_PAGE`, or `CUSTOMIZE_EVENTS`.',
									},
									pixel_script: {
										type: 'string',
										description:
											'The pixel code snippet generated by TikTok, to include on your website.',
									},
									create_time: {
										type: 'string',
										description:
											'When the pixel was created, in the format `YYYY-MM-DD HH:MM:SS`.',
									},
									pixel_setup_mode: {
										type: 'string',
										description:
											'The setup mode of the pixel: `STANDARD` or `DEVELOPER`.',
									},
									partner_name: {
										type: 'string',
										description: 'The partner name.',
									},
									activity_status: {
										type: 'string',
										description:
											'The activity status of the pixel, such as `NO_RECENT_ACTIVITY`.',
									},
									advanced_matching_fields: {
										type: 'object',
										description:
											'The Manual Advanced Matching settings of the pixel.',
										properties: {
											phone_number: {
												type: 'boolean',
												description:
													'Whether phone number is enabled for Manual Advanced Matching.',
											},
											email: {
												type: 'boolean',
												description:
													'Whether email is enabled for Manual Advanced Matching.',
											},
										},
										required: [],
									},
									automatic_advanced_matching_fields: {
										type: 'object',
										description:
											'The Automatic Advanced Matching settings of the pixel.',
										properties: {
											phone_number: {
												type: 'boolean',
												description:
													'Whether phone number is enabled for Automatic Advanced Matching.',
											},
											email: {
												type: 'boolean',
												description:
													'Whether email is enabled for Automatic Advanced Matching.',
											},
											name: {
												type: 'boolean',
												description:
													'Whether name is enabled for Automatic Advanced Matching.',
											},
											address: {
												type: 'boolean',
												description:
													'Whether address is enabled for Automatic Advanced Matching.',
											},
											external_id: {
												type: 'boolean',
												description:
													'Whether external ID is enabled for Automatic Advanced Matching.',
											},
										},
										required: [],
									},
									enable_first_party_cookies: {
										type: 'boolean',
										description: 'Whether first-party cookies are allowed.',
									},
									enable_expanded_data_sharing: {
										type: 'boolean',
										description: 'Whether expanded data sharing is enabled.',
									},
									asset_ownership: {
										type: 'object',
										description: 'The asset ownership data of the pixel.',
										properties: {
											asset_relation_status: {
												type: 'string',
												description:
													'The asset relationship status: `null` (owned by the advertiser, not transferred to a Business Center), `TRANSFERRED`, `SHARED`, or `UNBOUND`.',
											},
											ownership_status: {
												type: 'boolean',
												description:
													'Whether the pixel is owned by the advertiser.',
											},
											owner_bc_id: {
												type: 'string',
												description:
													'The ID of the Business Center that owns the pixel as an asset, when `asset_relation_status` is `TRANSFERRED`; otherwise `null`.',
											},
											updated_at: {
												type: 'number',
												description:
													'To be deprecated in the next API version, and may not hold a valid time. When the latest relationship was formed, as a Unix timestamp.',
											},
										},
										required: [],
									},
									events: {
										type: 'array',
										description:
											'The pixel events. The data is refreshed every 2 to 4 hours, so events from the last four hours may be missing.',
										items: {
											type: 'object',
											description: 'A pixel event.',
											properties: {
												currency_value: {
													type: 'string',
													description:
														'The event conversion value; `"  "` when it was not set.',
												},
												currency: {
													type: 'string',
													description:
														'The event currency: `INR`, `JPY`, or `USD`.',
												},
												name: {
													type: 'string',
													description: 'The event name.',
												},
												deprecated: {
													type: 'boolean',
													description: 'Whether the event is deprecated.',
												},
												event_type: {
													type: 'string',
													description:
														'Returned only for a standard pixel event. The standard pixel event type. See [Supported Pixel events](https://business-api.tiktok.com/portal/docs?id=1739585696931842).',
												},
												optimization_event: {
													type: 'string',
													description:
														'The conversion event type of a standard pixel event, for `optimization_event` in ad group creation; `null` for `PAGE_VIEW`. See [Supported Pixel events](https://business-api.tiktok.com/portal/docs?id=1739585696931842).',
												},
												custom_event_type: {
													type: 'string',
													description:
														'Returned only for a custom pixel event. The custom pixel event type.',
												},
												event_code: {
													type: 'string',
													description: 'The event code.',
												},
												event_id: {
													type: 'string',
													description: 'The event ID.',
												},
												statistic_type: {
													type: 'string',
													description:
														'The statistics type: `EVERY_TIME` or `ONCE`.',
												},
												rules: {
													type: 'array',
													description:
														'The event rules. See [Supported Pixel events](https://business-api.tiktok.com/portal/docs?id=1739585696931842).',
													items: {
														type: 'object',
														description: 'An event rule.',
														properties: {
															operator: {
																type: 'string',
																description:
																	'The operator: `OPERATORTYPE_CONTAINS`, `OPERATORTYPE_DOES_NOT_EQUAL`, or `OPERATORTYPE_EQUALS`.',
															},
															trigger: {
																type: 'string',
																description:
																	'The trigger type: `TRIGGERTYPE_CLICK` or `TRIGGERTYPE_PAGEVIEW`.',
															},
															value: {
																type: 'string',
																description: 'The variable value.',
															},
															variable: {
																type: 'string',
																description:
																	'The variable type: `ELEMENT`, `PAGE_HOSTNAME`, `PAGE_PATH`, or `PAGE_URL`.',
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
						page_info: {
							type: 'object',
							description:
								'Paging information. Call again with the next `page` while `page` is lower than `total_page`.',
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
		appName: 'tiktok-conversions',
		appVersion: 1,
		endpointName: 'reportEvents',
		label: 'Report events',
		description:
			'Reports one or more web, app, offline, or CRM events to TikTok with the Events API 2.0.',
		context:
			'---\nname: reportEvents\ndescription: Reports one or more web, app, offline, or CRM events to TikTok with the Events API 2.0.\n---\n\nReports conversion events to TikTok with `POST /open_api/v1.3/event/track/` ([TikTok docs](https://business-api.tiktok.com/portal/docs?id=1771101303285761)). One call sends 1 to 1,000 events of one event source. Returns the raw TikTok response: `code`, `message`, `request_id`, and an empty `data` object.\n\n## Before you call\n\n- `event_source_id` depends on `event_source`:\n  - `web`: the pixel code (`pixel_code` from the listPixels endpoint).\n  - `app`: the TikTok App ID (`tiktok_app_id` from the listApps endpoint). Reporting app events with the Events API 2.0 is an allowlist-only feature of TikTok.\n  - `offline`: the offline event set ID (`event_set_id` from the listOfflineEventSets endpoint).\n  - `crm`: the CRM event set ID (`event_set_id` from the listCrmEventSets endpoint).\n- Get the advertiser ID for those endpoints from the listAdvertisers endpoint.\n\n## Usage\n\n- `event_time` is a Unix timestamp in seconds (UTC), such as `1687758765`.\n- Many fields apply to some event sources only; each field\'s help says which. Required per event source:\n  - `web`: `page.url`.\n  - `app`: `app.app_id`.\n  - `crm`: `lead.lead_id`.\n  - `event_id` is required when the same web events also come from the TikTok pixel, or the same CRM events also come from CSV uploads in Events Manager. TikTok deduplicates by `event_source_id`, `event_id`, and `event`.\n- `event` names are case-sensitive. Offline events accept only standard events. Web, app, and CRM events also accept custom event names.\n- To check a web or offline setup, send `test_event_code` from the **Test Events** tab in Events Manager. Leave it out in production.\n- TikTok recommends sending each event in real time instead of batching. A request with more than 1,000 events is rejected.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n\n## Transformations\n\n- `user.email`, `user.phone`, and `user.external_id` are sent SHA-256 hashed, as TikTok requires. The endpoint trims each value and lowercases emails only, then hashes it. Phone numbers and external IDs keep their case. Send plain values: an already hashed value would be hashed again. Send phone numbers in E.164 format (`+12133734253`), because TikTok expects the hash of that format.\n- Empty values in `data` (`null`, `""`, empty arrays and objects) are removed before the request is sent. `false` and `0` are kept.\n- An empty `test_event_code` is not sent.\n',
		accounts: { 'tiktok-conversions': { scope: [] } },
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
				event_source: {
					type: 'string',
					description:
						'The type of the events in `data`. `web`: events on your website, measured by a pixel. `app`: events in your app, measured by a TikTok App ID (an allowlist-only feature). `offline`: conversions in a physical store, measured by an offline event set. `crm`: lead events in a CRM system, measured by a CRM event set.',
					enum: ['web', 'app', 'offline', 'crm'],
				},
				event_source_id: {
					type: 'string',
					description:
						'The ID that measures the events: the pixel code (`pixel_code` from the listPixels endpoint) for `web`, the TikTok App ID (`tiktok_app_id` from the listApps endpoint) for `app`, the offline event set ID (from the listOfflineEventSets endpoint) for `offline`, or the CRM event set ID (from the listCrmEventSets endpoint) for `crm`.',
				},
				test_event_code: {
					type: 'string',
					description:
						'For web and offline events only. The test code from the **Test Events** tab of the pixel or offline event set in Events Manager. Events sent with it appear there so you can check the setup. Leave it out in production. See [Verify Events API setup](https://business-api.tiktok.com/portal/docs?id=1771100984456193) for web events and [Verify Offline Events API setup](https://business-api.tiktok.com/portal/docs?id=1771101049613313) for offline events.',
				},
				data: {
					type: 'array',
					description:
						'The events to report, 1 to 1,000 per request; TikTok rejects the whole request with more than 1,000 events. TikTok recommends sending each event in real time as soon as it happens, without batching.',
					items: {
						type: 'object',
						description: 'An event to report.',
						properties: {
							event: {
								type: 'string',
								description:
									'The event name, case-sensitive. Standard events for `web`, `offline`, and `crm`: `AddPaymentInfo`, `AddToCart`, `AddToWishlist`, `ApplicationApproval`, `CompleteRegistration`, `Contact`, `CustomizeProduct`, `Download`, `FindLocation`, `InitiateCheckout`, `Lead`, `Purchase`, `Schedule`, `Search`, `StartTrial`, `SubmitApplication`, `Subscribe`, `ViewContent`. Standard events for `app`: `AchieveLevel`, `AddPaymentInfo`, `AddToCart`, `AddToWishlist`, `Checkout`, `CompleteTutorial`, `CreateGroup`, `CreateRole`, `GenerateLead`, `InAppADClick`, `InAppADImpr`, `InstallApp`, `JoinGroup`, `LaunchAPP`, `LoanApplication`, `LoanApproval`, `LoanDisbursal`, `Login`, `Purchase`, `Rate`, `Registration`, `Search`, `SpendCredits`, `StartTrial`, `Subscribe`, `UnlockAchievement`, `ViewContent`. Web, app, and CRM events also accept a custom event name; offline events accept only standard events. Do not use sensitive words in custom event names. See [Supported events](https://business-api.tiktok.com/portal/docs?id=1771101186666498).',
							},
							event_time: {
								type: 'number',
								description:
									'The time when the event happened, as a Unix timestamp in seconds (UTC), such as `1687758765`.',
							},
							event_id: {
								type: 'string',
								description:
									'For web, offline, and CRM events. The ID of a unique event, hashed or unhashed. TikTok deduplicates events by `event_source_id`, `event_id`, and `event`. Required when you send web events from both the TikTok pixel and the Events API, or CRM events from both the Events API and CSV uploads in Events Manager. See [Event Deduplication](https://business-api.tiktok.com/portal/docs?id=1771100965992450).',
							},
							user: {
								type: 'object',
								description:
									'For web, app, offline, and CRM events. Information about the customer. TikTok uses it to match the event with TikTok users; sending several kinds of matching data improves the match.',
								properties: {
									ttclid: {
										type: 'string',
										description:
											'For web events only. The TikTok Click ID (`ttclid`) that TikTok appends to the landing page URL when a user clicks a TikTok ad. It is valid for the CTA window set in Attribution Manager. See [Send TikTok Click ID](https://business-api.tiktok.com/portal/docs?id=1771100879787009).',
									},
									email: {
										type: 'array',
										description:
											'For web, app, offline, and CRM events. Email addresses of the customer, as plain text. The endpoint trims, lowercases, and SHA-256 hashes each value, as TikTok requires, so do not send hashed values.',
										items: {
											type: 'string',
											description:
												'An email address of the customer, as plain text.',
										},
									},
									phone: {
										type: 'array',
										description:
											'For web, app, offline, and CRM events. Phone numbers of the customer in E.164 format, such as `+12133734253`: the country code with `+`, and no spaces, letters, or other symbols. The endpoint trims and SHA-256 hashes each value, as TikTok requires, so do not send hashed values.',
										items: {
											type: 'string',
											description:
												'A phone number of the customer in E.164 format, as plain text.',
										},
									},
									external_id: {
										type: 'array',
										description:
											'For web and CRM events only. Unique identifiers of the customer on your side, such as loyalty membership IDs, user IDs, or external cookie IDs. The endpoint trims and SHA-256 hashes each value, as TikTok requires, so do not send hashed values. IDs are case-sensitive, so always send an ID in the same form, such as the one your TikTok pixel sends. See [Set up External ID](https://business-api.tiktok.com/portal/docs?id=1771100952291330).',
										items: {
											type: 'string',
											description:
												'An external ID of the customer, as plain text.',
										},
									},
									ttp: {
										type: 'string',
										description:
											'For web events only. The value of the `_ttp` cookie that the TikTok pixel saves when cookies are enabled. See [Send TikTok Cookie](https://business-api.tiktok.com/portal/docs?id=1771100936446977).',
									},
									ip: {
										type: 'string',
										description:
											"For web and app events only. The non-hashed public IP address of the user's device, IPv4 or IPv6 (full or compressed format). Send it together with `user_agent` to improve matching.",
									},
									user_agent: {
										type: 'string',
										description:
											"For web and app events only. The non-hashed user agent of the user's device. Send it together with `ip` to improve matching.",
									},
									idfa: {
										type: 'string',
										description:
											"For app events only. The iOS IDFA, raw or SHA-256 hashed. A raw IDFA must be uppercase. For a hashed IDFA, lowercase and trim the value before hashing. For iOS 14 and above, follow [Apple's policies](https://developer.apple.com/app-store/user-privacy-and-data-use/).",
									},
									idfv: {
										type: 'string',
										description: 'For app events only. The iOS IDFV.',
									},
									gaid: {
										type: 'string',
										description:
											'For app events only. The Google Advertising ID (GAID), raw or SHA-256 hashed. All characters must be lowercase, and leading and trailing spaces must be trimmed before hashing.',
									},
									locale: {
										type: 'string',
										description:
											'For web and app events only. The [BCP 47](https://www.rfc-editor.org/rfc/bcp/bcp47.txt) language identifier, such as `en-US`.',
									},
									att_status: {
										type: 'string',
										description:
											'For app events only (iOS). Whether the user has authorized your app to access app-related data for measuring the user or the device. With `DENIED`, TikTok does not use the personal data of the event (such as email or phone) for user-level matching. `NOT_APPLICABLE`: the iOS version is below 14 or the device runs Android.',
										default: '',
										enum: [
											'',
											'AUTHORIZED',
											'DENIED',
											'NOT_DETERMINED',
											'RESTRICTED',
											'NOT_APPLICABLE',
										],
									},
								},
								required: [],
							},
							properties: {
								type: 'object',
								description:
									'For web, app, offline, and CRM events. Information about the product, the order, and other details of the event. It helps TikTok optimize ad performance.',
								properties: {
									content_ids: {
										type: 'array',
										description:
											'Unique IDs of the products or content, such as `["987", "654"]`. If you have a catalog, use the `sku_id` or `item_group_id` set up there. Required for Video Shopping Ads (VSA).',
										items: {
											type: 'string',
											description: 'A product or content ID.',
										},
									},
									contents: {
										type: 'array',
										description:
											'The products in the event. Required for Video Shopping Ads (VSA).',
										items: {
											type: 'object',
											description: 'A product in the event.',
											properties: {
												price: {
													type: 'number',
													description:
														'The price of one item, such as `10` or `10.5`. `value` in `properties` is the total price of the order: two items for 10.00 each have `price` `10.00` and `value` `20.00`.',
												},
												quantity: {
													type: 'number',
													description: 'The number of items.',
												},
												content_id: {
													type: 'string',
													description:
														'Unique ID of the product or content. If you have a catalog, use the `sku_id` or `item_group_id` set up there. Required for Video Shopping Ads (VSA).',
												},
												content_category: {
													type: 'string',
													description: 'Category of the page or product.',
												},
												content_name: {
													type: 'string',
													description: 'Name of the page or product.',
												},
												brand: {
													type: 'string',
													description: 'Brand name of the product.',
												},
											},
											required: [],
										},
									},
									content_type: {
										type: 'string',
										description:
											'The type of content in the event: `product` when `content_id` in `contents` is a `sku_id`, `product_group` when it is an `item_group_id`. Required for Video Shopping Ads (VSA).',
										default: '',
										enum: ['', 'product', 'product_group'],
									},
									currency: {
										type: 'string',
										description:
											'The ISO 4217 currency code. Recommended for revenue-related events. Required for reporting Return on Ad Spend (ROAS) and for Value-based Optimization (VBO).',
										default: '',
										enum: [
											'',
											'AED',
											'ARS',
											'AUD',
											'BDT',
											'BHD',
											'BIF',
											'BOB',
											'BRL',
											'CAD',
											'CHF',
											'CLP',
											'CNY',
											'COP',
											'CRC',
											'CZK',
											'DKK',
											'DZD',
											'EGP',
											'EUR',
											'GBP',
											'GTQ',
											'HKD',
											'HNL',
											'HUF',
											'IDR',
											'ILS',
											'INR',
											'ISK',
											'JPY',
											'KES',
											'KHR',
											'KRW',
											'KWD',
											'KZT',
											'MAD',
											'MOP',
											'MXN',
											'MYR',
											'NGN',
											'NIO',
											'NOK',
											'NZD',
											'OMR',
											'PEN',
											'PHP',
											'PKR',
											'PLN',
											'PYG',
											'QAR',
											'RON',
											'RUB',
											'SAR',
											'SEK',
											'SGD',
											'THB',
											'TRY',
											'TWD',
											'UAH',
											'USD',
											'VES',
											'VND',
											'ZAR',
										],
									},
									value: {
										type: 'number',
										description:
											'The value of the order or the items sold, such as `20.00`, without currency symbols, letters, or commas. Two items for 10.00 each have `value` `20.00`. Recommended for revenue-related events. Required for reporting Return on Ad Spend (ROAS) and for Value-based Optimization (VBO).',
									},
									num_items: {
										type: 'number',
										description: 'The quantity of items.',
									},
									search_string: {
										type: 'string',
										description: 'The search string the user entered.',
									},
									description: {
										type: 'string',
										description: 'Description of the item or page.',
									},
									order_id: { type: 'string', description: 'Order ID.' },
									shop_id: { type: 'string', description: 'Shop ID.' },
									customer_type: {
										type: 'string',
										description:
											'For app and web events only. The customer segment of the conversion event.',
										default: '',
										enum: ['', 'new', 'returning'],
									},
								},
								required: [],
							},
							page: {
								type: 'object',
								description:
									'Information about the web page. Required for web events.',
								properties: {
									url: {
										type: 'string',
										description:
											'The browser URL where the event happened, such as the value of `location.href` in client-side JavaScript. Use the full URL, including all URL parameters. Required when `page` is sent.',
									},
									referrer: {
										type: 'string',
										description:
											'The referrer URL, such as `document.referrer` in client-side JavaScript or the server-side `Referer` header. Use the full URL, including all URL parameters.',
									},
								},
								required: [],
							},
							app: {
								type: 'object',
								description:
									'For app events only, and required for them. Information about your app. Reporting app events with the Events API 2.0 is an allowlist-only feature.',
								properties: {
									app_id: {
										type: 'string',
										description:
											'The mobile app ID: the ID in the App Store URL for iOS apps (`343200656`), the ID in the Google Play store URL for Android apps (`com.rovio.angrybirds`), or the package name for Android apps outside Google Play. Required when `app` is sent.',
									},
									app_name: { type: 'string', description: 'The app name.' },
									app_version: {
										type: 'string',
										description: 'The app version number, such as `3.0.2`.',
									},
								},
								required: [],
							},
							ad: {
								type: 'object',
								description:
									'For app and web events only. Information about the ad and the attribution of the event.',
								properties: {
									callback: {
										type: 'string',
										description:
											'For app events only. Callback information to help attribute events.',
									},
									campaign_id: {
										type: 'string',
										description:
											'For app and web events only. The TikTok campaign ID of the touchpoint, usually parsed from the landing URL or deep link.',
									},
									ad_id: {
										type: 'string',
										description:
											'For app and web events only. The TikTok ad group ID of the touchpoint, usually parsed from the landing URL or deep link.',
									},
									creative_id: {
										type: 'string',
										description:
											'For app and web events only. The TikTok ad ID of the touchpoint, usually parsed from the landing URL or deep link.',
									},
									is_retargeting: {
										type: 'boolean',
										description:
											'For app events only. Whether the user is a retargeting user.',
									},
									attributed: {
										type: 'boolean',
										description:
											'For app events only. Whether the event is attributed.',
									},
									attribution_type: {
										type: 'string',
										description:
											'For app events only. The attribution type, such as `click_through`.',
									},
									attribution_provider: {
										type: 'string',
										description:
											'For app and web events only. The attribution provider.',
									},
									attribution_share: {
										type: 'number',
										description:
											'For app and web events only. The share of credit for the conversion that TikTok should receive, such as `0.0` (no credit), `0.5` (partial credit), or `1.0` (full credit).',
									},
									attribution_value: {
										type: 'number',
										description:
											"For app and web events only. The part of the conversion's ROAS that your attribution system assigns to this TikTok touchpoint, usually the conversion value multiplied by `attribution_share`. For example, an order worth 120 credited 25% gives `30.0`.",
									},
									attribution_model: {
										type: 'string',
										description:
											'For app and web events only. The attribution model used to attribute the event, such as `even_weight`, `first_click`, `first_touch`, `last_click`, `last_touch`, or `linear`.',
									},
									touchpoint_type: {
										type: 'string',
										description:
											'For app and web events only. The type of TikTok touchpoint that received credit, such as `click`, `view`, `engaged_view`, `engaged_click`, `click_to_store`, `hybrid`, or `other`.',
									},
									touchpoint_ts: {
										type: 'number',
										description:
											'For app and web events only. The time of the TikTok touchpoint, as a Unix timestamp in seconds (UTC).',
									},
									touchpoint_url: {
										type: 'string',
										description:
											'For app and web events only. The URL where the touchpoint was captured, such as the landing page URL a user reached after clicking a TikTok ad.',
									},
									attribution_window_hr_click: {
										type: 'number',
										description:
											'For app and web events only. The click-through attribution window in hours: the longest time between a TikTok click and the conversion for which the click can still get credit. For example, `1`, `24`, `168`, or `720`.',
									},
									attribution_window_hr_view: {
										type: 'number',
										description:
											'For app and web events only. The view-through attribution window in hours: the longest time between a TikTok ad impression and the conversion for which the view can still get credit. For example, `1`, `24`, or `168`.',
									},
									attribution_method: {
										type: 'string',
										description:
											'For app and web events only. The method used to match the touchpoint with the conversion, such as `pixel`, `PPS`, `deeplink`, `modeled`, `SKAN`, or `shop`.',
									},
									decline_reason: {
										type: 'string',
										description:
											'For app and web events only. Why your system did not credit TikTok for this event, such as `attributed_to_other_source`, `organic`, `outside_attribution_window`, `invalid_event`, `fraud_detected`, `duplicate_event`, `low_confidence_match`, `missing_touchpoint`, `missing_click_id`, `privacy_threshold_filtered`, `unsupported_signal`, or `other`.',
									},
									utm_id: {
										type: 'string',
										description:
											'For app and web events only. The `utm_id` parameter of the landing URL: your identifier of the campaign or UTM parameter set, such as `summer2026_launch`.',
									},
									utm_source: {
										type: 'string',
										description:
											'For app and web events only. The `utm_source` parameter of the landing URL, such as `tiktok`.',
									},
									utm_medium: {
										type: 'string',
										description:
											'For app and web events only. The `utm_medium` parameter of the landing URL, such as `cpc`, `paid_social`, or `display`.',
									},
									utm_campaign: {
										type: 'string',
										description:
											'For app and web events only. The `utm_campaign` parameter of the landing URL, such as `summer2026_launch_us`.',
									},
								},
								required: [],
							},
							limited_data_use: {
								type: 'boolean',
								description:
									'For web and app events only. Whether TikTok processes the event under Limited Data Use. See [Limited Data Use](https://business-api.tiktok.com/portal/docs?id=1771101204435970).',
							},
							lead: {
								type: 'object',
								description:
									'For CRM events only, and required for them. Information about the lead.',
								properties: {
									lead_id: {
										type: 'string',
										description:
											'The ID of the TikTok lead, as in the lead export from TikTok (lead download or TikTok Leads Center). Required when `lead` is sent.',
									},
									lead_event_source: {
										type: 'string',
										description:
											'The lead event source, such as the name of your CRM system (`HubSpot`, `Salesforce`).',
									},
								},
								required: [],
							},
						},
						required: ['event', 'event_time'],
					},
					minItems: 1,
					maxItems: 1000,
				},
			},
			required: ['event_source', 'event_source_id', 'data'],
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
					description: 'The returned data. TikTok returns an empty object for this call.',
					properties: {},
					required: [],
					additionalProperties: true,
				},
			},
			required: [],
		},
	},
];
