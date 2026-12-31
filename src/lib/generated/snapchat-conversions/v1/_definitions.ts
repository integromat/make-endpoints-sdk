// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'snapchat-conversions',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the Snapchat Conversions API, mirroring the "Make an API Call" module.\n\nThe base URL is `https://tr.snapchat.com/`. Provide the remaining path in the URL parameter, including the API version\n(e.g. `v3/{pixel_id}/events/validate/stats`). Authentication comes from the app connection: the access token is sent as the `access_token` query parameter. Do not send `access_token` or an `Authorization` header yourself; a caller-supplied `access_token` is ignored.\n\nFor write requests (`POST`, `PUT`, `PATCH`), send `Content-Type: application/json` in the headers and the body as a JSON string.\nIdentifiers in `user_data` (`em`, `ph`, `fn`, `ln`, `ge`, `ct`, `st`, `zp`, `country`) must already be normalized and SHA-256\nhashed: unlike the sendEvents and validateEvents endpoints, this endpoint sends the body unchanged.\n\nRefer to the [Snapchat Conversions API reference](https://developers.snap.com/api/marketing-api/Conversions-API) for available\nendpoints, required parameters, and response schemas.\n',
		accounts: { 'snapchat-conversions': { scope: [] } },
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
						'Enter the part of the URL that comes after `https://tr.snapchat.com/`. For example, `v3/{pixel_id}/events/validate/stats`.',
				},
				method: {
					type: 'string',
					description: 'The HTTP request method.',
					enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
				},
				headers: {
					type: 'array',
					description:
						'The HTTP request headers. Do not add an `Authorization` header; authentication comes from the connection.',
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
						'The HTTP request query parameters. Do not add `access_token`; it is set from the connection and a caller value is ignored.',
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
		appName: 'snapchat-conversions',
		appVersion: 1,
		endpointName: 'getTestEventStats',
		label: 'Get test event stats',
		description:
			'Returns the number of test events received in the past hour and the time of the latest one.',
		context:
			"---\nname: getTestEventStats\ndescription: Returns the number of test events a Snap Pixel or Snap App ID received in the past hour and the time of the latest one.\n---\n\nReturns basic test event statistics of one asset with the [Conversions API stats endpoint](https://developers.snap.com/api/marketing-api/Conversions-API/VerifySetUp#check-stats) (`GET /v3/{asset_id}/events/validate/stats`): the number of test events received in the past hour and the timestamp of the latest one.\n\n- `asset_id` is the Pixel ID or Snap App ID, owned by the organization of the connected account.\n- Test events come from the validateEvents endpoint and from the sendEvents endpoint called with `test_event_code`. Use the listTestEventLogs endpoint for the events themselves.\n\nThe connection's access token is sent as the `access_token` query parameter, as the Conversions API documents.\n",
		accounts: { 'snapchat-conversions': { scope: [] } },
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
				asset_id: {
					type: 'string',
					description:
						'The Pixel ID or Snap App ID whose test events to read. It must belong to the organization of the connected account.',
				},
			},
			required: ['asset_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					description: 'The result of the request, for example `SUCCESS`.',
				},
				reason: {
					type: 'string',
					description:
						'A description of the result, for example `Stats retrieved successfully.`',
				},
				stats: {
					type: 'object',
					description: 'The statistics of the asset.',
					properties: {
						test: {
							type: 'object',
							description: 'The statistics of the test events.',
							properties: {
								latest_event_ts: {
									type: 'number',
									description:
										'The time of the latest test event as a Unix epoch timestamp in milliseconds.',
								},
								event_count_past_hour: {
									type: 'number',
									description:
										'The number of test events received in the past hour.',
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
		appName: 'snapchat-conversions',
		appVersion: 1,
		endpointName: 'listTestEventLogs',
		label: 'List test event logs',
		description:
			'Lists the test events received in the past 24 hours with their validation errors.',
		context:
			"---\nname: listTestEventLogs\ndescription: Lists the test events a Snap Pixel or Snap App ID received in the past 24 hours, with their validation errors.\n---\n\nReturns the test events of one asset received in the past 24 hours with the [Conversions API test event logs](https://developers.snap.com/api/marketing-api/Conversions-API/VerifySetUp#retrieve-test-event-metadata) (`GET /v3/{asset_id}/events/validate/logs`).\n\n- `asset_id` is the Pixel ID or Snap App ID, owned by the organization of the connected account.\n- Test events come from the validateEvents endpoint and from the sendEvents endpoint called with `test_event_code`. Production events are not listed.\n- Each log shows the validation `status` and the `error_records` of one event, so this endpoint also gives the per-event errors that validateEvents cannot return when Snap answers with HTTP `400`.\n- `event_metadata` repeats the event as Snap received it. Snap does not return customer information: each `user_data` field holds its own name, for example `Email Address`.\n- Snap describes the response as paginated but documents no paging parameter, so the endpoint has none.\n\nThe connection's access token is sent as the `access_token` query parameter, as the Conversions API documents.\n",
		accounts: { 'snapchat-conversions': { scope: [] } },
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
				asset_id: {
					type: 'string',
					description:
						'The Pixel ID or Snap App ID whose test events to read. It must belong to the organization of the connected account.',
				},
			},
			required: ['asset_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					description: 'The result of the request, for example `SUCCESS`.',
				},
				reason: {
					type: 'string',
					description:
						'A description of the result, for example `Logs retrieved successfully.`',
				},
				logs: {
					type: 'array',
					description: 'The test events received in the past 24 hours.',
					items: {
						type: 'object',
						description: 'One test event.',
						properties: {
							event_name: {
								type: 'string',
								description: 'The normalized event type, for example `PAGE_VIEW`.',
							},
							raw_event_name: {
								type: 'string',
								description: 'The event name as it was sent.',
							},
							event_time: {
								type: 'string',
								description:
									'The time of the event as a Unix epoch timestamp in milliseconds, returned as a string.',
							},
							action_source: {
								type: 'string',
								description:
									'Where the event took place: `WEB`, `OFFLINE`, or `MOBILE_APP`.',
							},
							status: {
								type: 'string',
								description:
									'The validation result of the event: `VALID` or `INVALID`.',
							},
							error_records: {
								type: 'array',
								description: 'The validation errors of the event.',
								items: {
									type: 'string',
									description: 'A validation error message.',
								},
							},
							asset_id: {
								type: 'string',
								description: 'The Pixel ID or Snap App ID that received the event.',
							},
							event_metadata: {
								type: 'object',
								description: 'The event as Snap received it.',
								properties: {
									pixel_id: {
										type: 'string',
										description:
											'The Pixel ID that received the event, for web and offline events.',
									},
									snap_app_id: {
										type: 'string',
										description:
											'The Snap App ID that received the event, for app events.',
									},
									conversion_info: {
										type: 'object',
										description: 'The received event.',
										properties: {
											event_name: {
												type: 'string',
												description:
													'The event type, for example `PAGE_VIEW`.',
											},
											event_time: {
												type: 'string',
												description:
													'The time of the event as a Unix epoch timestamp in milliseconds, returned as a string.',
											},
											action_source: {
												type: 'string',
												description:
													'Where the event took place: `WEB`, `OFFLINE`, or `MOBILE_APP`.',
											},
											event_id: {
												type: 'string',
												description: 'The deduplication ID of the event.',
											},
											event_source_url: {
												type: 'string',
												description:
													'The URL of the page where the event took place.',
											},
											data_processing_options: {
												type: 'array',
												description:
													'The data processing options of the event, for example `LMU`.',
												items: {
													type: 'string',
													description: 'A data processing option.',
												},
											},
											integration: {
												type: 'string',
												description: 'The integration that sent the event.',
											},
											user_data: {
												type: 'object',
												description:
													'The customer information fields the event carried. Snap does not return the values: each field holds its own name, for example `Email Address`.',
												properties: {
													em: {
														type: 'array',
														description:
															'Present when the event carried email addresses.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													ph: {
														type: 'array',
														description:
															'Present when the event carried phone numbers.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													fn: {
														type: 'array',
														description:
															'Present when the event carried first names.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													ln: {
														type: 'array',
														description:
															'Present when the event carried last names.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													ge: {
														type: 'array',
														description:
															'Present when the event carried genders.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													ct: {
														type: 'array',
														description:
															'Present when the event carried cities.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													st: {
														type: 'array',
														description:
															'Present when the event carried states.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													zp: {
														type: 'array',
														description:
															'Present when the event carried postal codes.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													country: {
														type: 'array',
														description:
															'Present when the event carried countries.',
														items: {
															type: 'string',
															description:
																'The field name Snap shows in place of the received value.',
														},
													},
													external_id: {
														type: 'string',
														description:
															'Present when the event carried an external ID. The field name Snap shows in place of the received value.',
													},
													client_ip_address: {
														type: 'string',
														description:
															'Present when the event carried an IP address. The field name Snap shows in place of the received value.',
													},
													client_user_agent: {
														type: 'string',
														description:
															'Present when the event carried a user agent. The field name Snap shows in place of the received value.',
													},
													subscription_id: {
														type: 'string',
														description:
															'Present when the event carried a subscription ID. The field name Snap shows in place of the received value.',
													},
													lead_id: {
														type: 'string',
														description:
															'Present when the event carried a lead ID. The field name Snap shows in place of the received value.',
													},
													mobile_ad_id: {
														type: 'string',
														description:
															'Present when the event carried a mobile advertiser ID (`madid`). The field name Snap shows in place of the received value.',
													},
													download_id: {
														type: 'string',
														description:
															'Present when the event carried a download ID. The field name Snap shows in place of the received value.',
													},
													sc_click_id: {
														type: 'string',
														description:
															'Present when the event carried a Snap click ID. The field name Snap shows in place of the received value.',
													},
													sc_cookie1: {
														type: 'string',
														description:
															'Present when the event carried a Snap cookie ID. The field name Snap shows in place of the received value.',
													},
													idfv: {
														type: 'string',
														description:
															'Present when the event carried an iOS identifier for vendors. The field name Snap shows in place of the received value.',
													},
													number_available_multitouch_points: {
														type: 'number',
														description:
															'How many customer information fields Snap can use to match the event.',
													},
												},
												required: [],
											},
											custom_data: {
												type: 'object',
												description:
													'The custom data the event carried, as Snap received it.',
												properties: {
													currency: {
														type: 'string',
														description: 'The ISO 4217 currency code.',
													},
													value: {
														type: 'number',
														description:
															'The monetary value of the event.',
													},
													content_category: {
														type: 'string',
														description: 'The category of the content.',
													},
													content_ids: {
														type: 'array',
														description: 'The product IDs or SKUs.',
														items: {
															type: 'string',
															description: 'A product ID or SKU.',
														},
													},
													content_name: {
														type: 'string',
														description: 'The name of the content.',
													},
													content_type: {
														type: 'string',
														description: 'The type of the content.',
													},
													contents: {
														type: 'array',
														description: 'The products of the event.',
														items: {
															type: 'object',
															description:
																'One product of the event.',
															properties: {
																id: {
																	type: 'string',
																	description:
																		'The product ID or SKU.',
																},
																quantity: {
																	type: 'string',
																	description:
																		'The number of items, returned as a string.',
																},
																item_price: {
																	type: 'string',
																	description:
																		'The price of one item, returned as a string.',
																},
																delivery_category: {
																	type: 'string',
																	description:
																		'The delivery category of the product.',
																},
																brand: {
																	type: 'string',
																	description:
																		'The brand of the product.',
																},
															},
															required: [],
														},
													},
													num_items: {
														type: 'number',
														description: 'The number of items.',
													},
													order_id: {
														type: 'string',
														description: 'The order or transaction ID.',
													},
													predicted_ltv: {
														type: 'number',
														description:
															'The predicted lifetime value of the customer.',
													},
													search_string: {
														type: 'string',
														description: 'The search text.',
													},
													status: {
														type: 'string',
														description:
															'The status of the registration or subscription.',
													},
													custom_fields: {
														type: 'object',
														description:
															'The custom key-value pairs of the event, with the keys that were sent.',
														properties: {},
														required: [],
														additionalProperties: true,
													},
													checkin_date: {
														type: 'string',
														description: 'The hotel check-in date.',
													},
													travel_start: {
														type: 'string',
														description:
															'The start date of the travel.',
													},
													travel_end: {
														type: 'string',
														description: 'The end date of the travel.',
													},
													suggested_destinations: {
														type: 'array',
														description:
															'The suggested destination IDs.',
														items: {
															type: 'string',
															description: 'A destination ID.',
														},
													},
													destination_airport: {
														type: 'string',
														description:
															'The IATA code of the destination airport.',
													},
													origin_airport: {
														type: 'string',
														description:
															'The IATA code of the origin airport.',
													},
													country: {
														type: 'string',
														description:
															'The country of the destination.',
													},
													city: {
														type: 'string',
														description: 'The city of the destination.',
													},
													region: {
														type: 'string',
														description:
															'The region of the destination.',
													},
													neighborhood: {
														type: 'string',
														description:
															'The neighborhood of the destination.',
													},
													postal_code: {
														type: 'string',
														description:
															'The postal code of the destination.',
													},
													departing_departure_date: {
														type: 'string',
														description:
															'The departure date of the outbound flight.',
													},
													departing_arrival_date: {
														type: 'string',
														description:
															'The arrival date of the outbound flight.',
													},
													returning_departure_date: {
														type: 'string',
														description:
															'The departure date of the return flight.',
													},
													returning_arrival_date: {
														type: 'string',
														description:
															'The arrival date of the return flight.',
													},
													num_adults: {
														type: 'number',
														description: 'The number of adults.',
													},
													num_children: {
														type: 'number',
														description: 'The number of children.',
													},
													num_infants: {
														type: 'number',
														description: 'The number of infants.',
													},
													hotel_score: {
														type: 'string',
														description:
															'The hotel rating, returned as a string.',
													},
													preferred_neighborhoods: {
														type: 'array',
														description: 'The preferred neighborhoods.',
														items: {
															type: 'string',
															description: 'A neighborhood.',
														},
													},
													preferred_star_ratings: {
														type: 'array',
														description: 'The preferred star ratings.',
														items: {
															type: 'string',
															description: 'A star rating.',
														},
													},
													suggested_hotels: {
														type: 'array',
														description: 'The suggested hotel IDs.',
														items: {
															type: 'string',
															description: 'A hotel ID.',
														},
													},
													destination_ids: {
														type: 'array',
														description: 'The destination IDs.',
														items: {
															type: 'string',
															description: 'A destination ID.',
														},
													},
												},
												required: [],
											},
											app_data: {
												type: 'object',
												description: 'The app information of an app event.',
												properties: {
													app_id: {
														type: 'string',
														description:
															'The ID of the app in the app store.',
													},
													advertiser_tracking_enabled: {
														type: 'boolean',
														description:
															'Whether the user opted in to App Tracking Transparency.',
													},
													extinfo: {
														type: 'array',
														description:
															'The device information of the app event, as 16 positional strings.',
														items: {
															type: 'string',
															description:
																'One value of the device information.',
														},
													},
												},
												required: [],
											},
											raw_request: {
												type: 'string',
												description:
													'The request body of the event as Snap received it, as a JSON string.',
											},
											asset_id: {
												type: 'string',
												description:
													'The Pixel ID or Snap App ID that received the event.',
											},
											is_test: {
												type: 'boolean',
												description: 'Whether the event is a test event.',
											},
											request_id: {
												type: 'string',
												description: 'The ID Snap assigned to the request.',
											},
											processing_source: {
												type: 'string',
												description:
													'The Snap pipeline that processed the event.',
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
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-conversions',
		appVersion: 1,
		endpointName: 'sendEvents',
		label: 'Send conversion events',
		description: 'Sends web, app, or offline conversion events to a Snap Pixel or Snap App ID.',
		context:
			"---\nname: sendEvents\ndescription: Sends web, app, or offline conversion events to a Snap Pixel or Snap App ID through the Conversions API.\n---\n\nSends up to 2,000 conversion events in one request with the [Conversions API](https://developers.snap.com/api/marketing-api/Conversions-API/UsingTheAPI) (`POST /v3/{asset_id}/events`). All parameters are described on the [Parameters](https://developers.snap.com/api/marketing-api/Conversions-API/Parameters) page.\n\n- `asset_id` is a Pixel ID for `WEB` and `OFFLINE` events and a Snap App ID for `MOBILE_APP` events. The ID must belong to the organization of the connected account, otherwise the request fails.\n- Every event needs `event_name`, `event_time`, and `action_source`. `WEB` events also need `event_source_url`. `MOBILE_APP` events need `app_data` with `app_id` and the 16 `extinfo` values.\n- Snap matches an event to Snapchatters only when `user_data` contains at least one of: `em`, `ph`, both `client_ip_address` and `client_user_agent`, or `madid` (app events only).\n- `PURCHASE` events need `currency` and `value` in `custom_data`.\n- `event_time` is a Unix epoch timestamp in seconds or milliseconds and cannot be more than 7 days in the past.\n- Send `event_id` on every event to deduplicate it against the Snap Pixel (`client_dedup_id`). For `PURCHASE` events, also send `order_id`. Snap deduplicates events with the same ID received within 48 hours.\n- With `test_event_code`, the whole request is test traffic: it is validated but not processed or attributed. The validateEvents endpoint returns a detailed result per event instead.\n- Repeating a request sends the events again; only `event_id` deduplication prevents double counting.\n\nTransformations done by the endpoint:\n\n- The values of `em`, `ph`, `fn`, `ln`, `ge`, `ct`, `st`, `zp`, `country`, and `external_id` in `user_data` are normalized and SHA-256 hashed before sending, because Snap accepts these identifiers only as hashes and an AI caller cannot compute them reliably. Normalization follows Snap's rules: lowercase and trim; `ph` keeps digits only and drops a leading `00`; `fn` and `ln` drop punctuation; `ct` and `st` drop punctuation and spaces; `zp` drops spaces and `-`; `external_id` is hashed as is. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged (lowercased). The other `user_data` fields are sent unhashed.\n- Empty fields of an event are left out of the request instead of being sent as `null`. Empty strings inside `extinfo` are kept, because Snap reads `extinfo` by position.\n- The connection's access token is sent as the `access_token` query parameter, as the Conversions API documents.\n\nRate limits: 10 requests per second for OAuth tokens. A `429` response means the limit was reached.\n",
		accounts: { 'snapchat-conversions': { scope: [] } },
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
				asset_id: {
					type: 'string',
					description:
						'The Pixel ID (for `WEB` and `OFFLINE` events) or the Snap App ID (for `MOBILE_APP` events). It must belong to the organization of the connected account. Find it in Snapchat Ads Manager under **Events Manager**.',
				},
				data: {
					type: 'array',
					description: 'The conversion events to send, up to 2,000 per request.',
					items: {
						type: 'object',
						description: 'A conversion event.',
						properties: {
							event_name: {
								type: 'string',
								description:
									'The type of the event. For `PURCHASE` events, `currency` and `value` in `custom_data` are required.',
								enum: [
									'PURCHASE',
									'SAVE',
									'START_CHECKOUT',
									'ADD_CART',
									'VIEW_CONTENT',
									'ADD_BILLING',
									'SIGN_UP',
									'SEARCH',
									'PAGE_VIEW',
									'SUBSCRIBE',
									'AD_CLICK',
									'AD_VIEW',
									'COMPLETE_TUTORIAL',
									'LEVEL_COMPLETE',
									'INVITE',
									'LOGIN',
									'SHARE',
									'RESERVE',
									'ACHIEVEMENT_UNLOCKED',
									'ADD_TO_WISHLIST',
									'SPENT_CREDITS',
									'RATE',
									'START_TRIAL',
									'LIST_VIEW',
									'APP_INSTALL',
									'APP_OPEN',
									'CUSTOM_EVENT_1',
									'CUSTOM_EVENT_2',
									'CUSTOM_EVENT_3',
									'CUSTOM_EVENT_4',
									'CUSTOM_EVENT_5',
								],
							},
							event_time: {
								type: 'number',
								description:
									'The time of the conversion as a Unix epoch timestamp in seconds or milliseconds; milliseconds are recommended. Cannot be more than 7 days in the past.',
							},
							action_source: {
								type: 'string',
								description:
									'Where the event took place. `WEB` and `OFFLINE` events go to a Pixel ID, `MOBILE_APP` events to a Snap App ID. For offline events (in-store, phone, email, chat) use `OFFLINE`; the source aliases Snap lists on its Offline Events page, such as `physical_store` or `phone_call`, are not accepted here.',
								enum: ['WEB', 'OFFLINE', 'MOBILE_APP'],
							},
							event_source_url: {
								type: 'string',
								description:
									'The URL of the web page where the event took place, including the protocol (`http` or `https`). Required for `WEB` events. When the URL contains the `ScCid` query parameter, Snap extracts the click ID from it.',
							},
							event_id: {
								type: 'string',
								description:
									'A unique ID of the event, such as a transaction or order ID, used with `event_name` to deduplicate events. When you also use the Snap Pixel, send the same value as its `client_dedup_id`. Recommended for all events.',
							},
							integration: {
								type: 'string',
								description:
									'The name of the partner or connector when you send events through a partner integration, for example `mparticle`. Leave empty for a direct integration.',
							},
							data_processing_options: {
								type: 'string',
								description:
									'The opt-out signal of `WEB` events. For users of iOS 14.5 and above who opted out of tracking, send a list with the single value `LMU`. Otherwise, leave empty. Snap also accepts `DELETE` but its documentation does not describe the effect, so use it only when Snap told you to.',
								default: '',
								enum: ['', 'LMU', 'DELETE'],
							},
							user_data: {
								type: 'object',
								description:
									'Customer information that matches the event to Snapchatters. Send at least one of these: `em`, `ph`, both `client_ip_address` and `client_user_agent`, or `madid` (app events only). `sc_cookie1` and `sc_click_id` are strongly recommended.',
								properties: {
									em: {
										type: 'array',
										description:
											'Email addresses of the customer. Before hashing, the endpoint trims spaces and converts the value to lowercase. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'An email address of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									ph: {
										type: 'array',
										description:
											'Phone numbers of the customer, including the country code. Before hashing, the endpoint removes every non-numeric character and a leading `00`. Remove a leading `0` of the national number yourself. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged. For example, `+44 844 412 4653` is sent as the hash of `448444124653`.',
										items: {
											type: 'string',
											description:
												'A phone number of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									fn: {
										type: 'array',
										description:
											'First names of the customer. Before hashing, the endpoint converts the value to lowercase and removes punctuation. Special characters are kept as UTF-8. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A first name of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									ln: {
										type: 'array',
										description:
											'Last names of the customer. Before hashing, the endpoint converts the value to lowercase and removes punctuation. Special characters are kept as UTF-8. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A last name of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									ge: {
										type: 'string',
										description:
											'The gender of the customer. The endpoint SHA-256 hashes the value before sending it.',
										default: '',
										enum: ['', 'f', 'm'],
									},
									ct: {
										type: 'array',
										description:
											'Cities of the customer, for example from a shipping or billing address. Before hashing, the endpoint converts the value to lowercase and removes punctuation and spaces. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged. For example, `New York` is sent as the hash of `newyork`.',
										items: {
											type: 'string',
											description:
												'A city of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									st: {
										type: 'array',
										description:
											'States of the customer, for example from a shipping or billing address. Use the 2-character ANSI abbreviation for U.S. states. Before hashing, the endpoint converts the value to lowercase and removes punctuation and spaces. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A state of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									zp: {
										type: 'array',
										description:
											'ZIP or postal codes of the customer. For U.S. addresses, use only the first 5 digits. For UK addresses, use the area, district, and sector format. Before hashing, the endpoint converts the value to lowercase and removes spaces and `-`. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A ZIP or postal code of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									country: {
										type: 'array',
										description:
											'Countries of the customer as two-letter ISO 3166 alpha-2 codes, for example `US`, `GB`, `JP`. Before hashing, the endpoint converts the value to lowercase. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A two-letter ISO 3166 alpha-2 country code, in plain text or as a SHA-256 hash.',
										},
									},
									client_ip_address: {
										type: 'string',
										description:
											'The IP address of the device (not of the server), in IPv4 or IPv6 format. Sent unhashed.',
									},
									client_user_agent: {
										type: 'string',
										description:
											'The user agent of the device that was used, for example `Chrome/87.0.4180.143`. Recommended for all web and app events. Sent unhashed.',
									},
									external_id: {
										type: 'string',
										description:
											'A unique ID such as a loyalty card ID or a first-party cookie identifier. The endpoint SHA-256 hashes the value as is. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
									},
									subscription_id: {
										type: 'string',
										description:
											'The subscription ID of the user who generated the event. Sent unhashed.',
									},
									lead_id: {
										type: 'string',
										description:
											'The identifier associated with your Snapchat Lead Ad. Sent unhashed.',
									},
									anon_id: {
										type: 'array',
										description:
											'Unique application install IDs. Only for app events. Sent unhashed.',
										items: {
											type: 'string',
											description: 'A unique application install ID.',
										},
									},
									madid: {
										type: 'string',
										description:
											'The mobile advertising ID (IDFA or AAID) in lowercase, with hyphens kept. Sent unhashed.',
									},
									download_id: {
										type: 'string',
										description:
											'The ID associated with an app download event. Sent unhashed.',
									},
									sc_click_id: {
										type: 'string',
										description:
											'The value of the `ScCid` query parameter of the landing page URL. Improves ad measurement. Sent unhashed.',
									},
									sc_cookie1: {
										type: 'string',
										description:
											'The value of the `_scid` first-party cookie set by the Snap Pixel under your domain. Increases the match rate. Sent unhashed.',
									},
									idfv: {
										type: 'string',
										description:
											'The plain-text Identifier for Vendors (IDFV). Highly recommended for app events. Sent unhashed.',
									},
									partner_id: {
										type: 'string',
										description:
											'A unique identifier provided by a partner. Available only to allowlisted partners: Snap rejects the request when the asset is not allowlisted to pass `partner_id`.',
									},
								},
								required: [],
							},
							custom_data: {
								type: 'object',
								description:
									'Event attributes for Dynamic Ads, Dynamic Travel Ads, and Custom Conversions. For `PURCHASE` events, `currency` and `value` are required.',
								properties: {
									content_category: {
										type: 'array',
										description:
											'The categories of the items or of the page, for example `shoes`.',
										items: {
											type: 'string',
											description: 'An item or page category.',
										},
									},
									content_ids: {
										type: 'array',
										description:
											'Product or category identifiers, such as the International Article Number (EAN) or the SKU, for example `sku001`.',
										items: {
											type: 'string',
											description: 'A product or category identifier.',
										},
									},
									content_name: {
										type: 'string',
										description:
											'The name of the page or product associated with the event.',
									},
									content_type: {
										type: 'string',
										description:
											'What the values in `content_ids` and `contents` represent. Use `product` for individual items and `product_group` for items that have variants, such as size or color.',
										default: '',
										enum: ['', 'product', 'product_group'],
									},
									contents: {
										type: 'array',
										description: 'The purchased items, one entry per item.',
										items: {
											type: 'object',
											description: 'A purchased item.',
											properties: {
												id: {
													type: 'string',
													description:
														'The ID of the item, for example its SKU.',
												},
												quantity: {
													type: 'number',
													description: 'The number of units of the item.',
												},
												item_price: {
													type: 'number',
													description:
														'The price of one unit of the item.',
												},
												delivery_category: {
													type: 'string',
													description:
														'The delivery category of the item.',
												},
												brand: {
													type: 'string',
													description: 'The brand of the item.',
												},
											},
											required: [],
										},
									},
									currency: {
										type: 'string',
										description:
											'The ISO 4217 currency code of `value`. Required for `PURCHASE` events.',
										default: '',
										enum: [
											'',
											'USD',
											'AED',
											'AUD',
											'BGN',
											'BRL',
											'CAD',
											'CHF',
											'CLP',
											'CNY',
											'COP',
											'CZK',
											'DKK',
											'EGP',
											'EUR',
											'GBP',
											'GIP',
											'HKD',
											'HRK',
											'HUF',
											'IDR',
											'ILS',
											'INR',
											'JPY',
											'KRW',
											'KWD',
											'KZT',
											'LBP',
											'MXN',
											'MYR',
											'NGN',
											'NOK',
											'NZD',
											'PEN',
											'PHP',
											'PKR',
											'PLN',
											'QAR',
											'RON',
											'RUB',
											'SAR',
											'SEK',
											'SGD',
											'THB',
											'TRY',
											'TWD',
											'TZS',
											'UAH',
											'VND',
											'ZAR',
											'ALL',
											'BHD',
											'DZD',
											'GHS',
											'IQD',
											'ISK',
											'JOD',
											'KES',
											'MAD',
											'OMR',
											'XOF',
										],
									},
									value: {
										type: 'number',
										description:
											'The monetary value of the event. Required for `PURCHASE` events.',
									},
									num_items: {
										type: 'string',
										description: 'The total number of items, as a string.',
									},
									order_id: {
										type: 'string',
										description:
											'The ID of the order. For `PURCHASE` events, send the same value as `transaction_id` of the Snap Pixel to deduplicate the purchase.',
									},
									predicted_ltv: {
										type: 'number',
										description:
											'The predicted lifetime value of the conversion.',
									},
									search_string: {
										type: 'string',
										description: 'The text that was searched for.',
									},
									checkin_date: {
										type: 'string',
										description:
											"The desired hotel check-in date in the hotel's time zone, in the format `YYYYMMDD`, `YYYY-MM-DD`, `YYYY-MM-DDThh:mmTZD`, or `YYYY-MM-DDThh:mm:ssTZD`.",
									},
									travel_start: {
										type: 'string',
										description: 'The start date of the travel.',
									},
									travel_end: {
										type: 'string',
										description: 'The end date of the travel.',
									},
									suggested_destinations: {
										type: 'array',
										description: 'The suggested destinations.',
										items: {
											type: 'string',
											description: 'A suggested destination.',
										},
									},
									destination_airport: {
										type: 'string',
										description: 'The IATA code of the destination airport.',
									},
									country: {
										type: 'string',
										description:
											'The country of the location the user intends to visit. Sent unhashed.',
									},
									city: {
										type: 'string',
										description:
											'The city of the location the user intends to visit. Sent unhashed.',
									},
									region: {
										type: 'string',
										description:
											'The state, district, or region of interest to the user.',
									},
									neighborhood: {
										type: 'string',
										description: 'The neighborhood the user is interested in.',
									},
									departing_departure_date: {
										type: 'string',
										description:
											'The date and time of the start of the travel.',
									},
									departing_arrival_date: {
										type: 'string',
										description:
											'The date and time of the arrival at the destination.',
									},
									returning_departure_date: {
										type: 'string',
										description:
											'The date and time of the start of the return journey.',
									},
									returning_arrival_date: {
										type: 'string',
										description:
											'The date and time when the return journey is complete.',
									},
									origin_airport: {
										type: 'string',
										description: 'The IATA code of the origin airport.',
									},
									num_adults: {
										type: 'number',
										description: 'The number of adults staying.',
									},
									num_children: {
										type: 'number',
										description: 'The number of children staying.',
									},
									num_infants: {
										type: 'number',
										description: 'The number of infants staying.',
									},
									hotel_score: {
										type: 'string',
										description:
											"The hotel's score relative to other hotels of the advertiser.",
									},
									postal_code: {
										type: 'string',
										description:
											'The postal or ZIP code of the location the user intends to visit.',
									},
									preferred_neighborhoods: {
										type: 'array',
										description: 'The preferred neighborhoods for the stay.',
										items: {
											type: 'string',
											description: 'A preferred neighborhood.',
										},
									},
									preferred_star_ratings: {
										type: 'array',
										description:
											'The minimum and maximum hotel star rating the user filters by, for example `["3", "5"]`.',
										items: {
											type: 'string',
											description: 'A hotel star rating.',
										},
									},
									suggested_hotels: {
										type: 'array',
										description: 'The suggested hotels.',
										items: {
											type: 'string',
											description: 'A suggested hotel.',
										},
									},
									destination_ids: {
										type: 'array',
										description: 'The IDs of the destinations in the catalog.',
										items: {
											type: 'string',
											description: 'The ID of a destination in the catalog.',
										},
									},
									status: {
										type: 'string',
										description:
											'The registration status of the customer. Suggested values: `new`, `returning`, `reactivated`. Matched by the `customer_status` Custom Conversion rule key.',
									},
									event_tag: {
										type: 'string',
										description:
											'A custom label of the event, for example `in-store` or `back-to-school campaign`. Also usable as the `event_tag` Custom Conversion rule key.',
									},
									custom_fields: {
										description:
											'An object with additional custom fields as key-value pairs, for example `{"membership": "gold"}`.',
									},
								},
								required: [],
							},
							app_data: {
								type: 'object',
								description:
									'App information. Required for `MOBILE_APP` events, including `extinfo`.',
								properties: {
									app_id: {
										type: 'string',
										description:
											'The ID of the app in the app store: numeric for iOS (for example `447188370`) and the package name for Android (for example `com.snapchat.android`). Required for app events.',
									},
									advertiser_tracking_enabled: {
										type: 'string',
										description:
											"The App Tracking Transparency status of the user: `1` (opt-in) or `0` (opt-out). For users of iOS 14.5 and above, send the user's ATT authorization status.",
										default: '',
										enum: ['', 1, 0],
									},
									extinfo: {
										type: 'array',
										description:
											'Device information of the app event as a list of exactly 16 strings in this order, required for app events. Use an empty string `""` for a missing value; empty strings are kept in place. 0: extinfo version (`a2` for Android, `i2` for iOS), 1: app package name, 2: short version, 3: long version, 4: OS version, 5: device model name, 6: locale, 7: time zone abbreviation, 8: carrier, 9: screen width, 10: screen height, 11: screen density, 12: CPU cores, 13: external storage size in GB, 14: free space on external storage in GB, 15: device time zone. For example, `["i2", "com.some.app", "771", "Version 7.7.1", "10.1.1", "OnePlus6", "en_US", "GMT-1", "TMobile", "1920", "1080", "2.00", "2", "128", "8", "USA/New York"]`.',
										items: {
											type: 'string',
											description:
												'One value of the device information, as a string.',
										},
									},
								},
								required: [],
							},
						},
						required: ['event_name', 'event_time', 'action_source'],
					},
				},
				test_event_code: {
					type: 'string',
					description:
						'Any string, for example `my-test-run`. When set, the whole request is treated as test traffic: the events are validated but not processed or attributed, and they appear in Events Manager under **Test Events** for 24 hours.',
				},
			},
			required: ['asset_id', 'data'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					description:
						'The result of the request. `VALID` when the events were accepted.',
				},
				reason: {
					type: 'string',
					description:
						'A description of the result, for example `Events have been processed successfully.`',
				},
			},
			required: [],
		},
	},
	{
		appName: 'snapchat-conversions',
		appVersion: 1,
		endpointName: 'validateEvents',
		label: 'Validate conversion events',
		description:
			'Validates conversion events without processing them and returns the result of each event.',
		context:
			"---\nname: validateEvents\ndescription: Validates conversion events without processing them and returns the validation result of each event.\n---\n\nValidates up to 2,000 conversion events with the [Conversions API validation endpoint](https://developers.snap.com/api/marketing-api/Conversions-API/VerifySetUp) (`POST /v3/{asset_id}/events/validate`). The events are not processed or attributed. They appear in Events Manager under **Test Events** for 24 hours, and the listTestEventLogs and getTestEventStats endpoints read them back.\n\nThe request has the same shape as the sendEvents endpoint, without `test_event_code`; see that endpoint and the [Parameters](https://developers.snap.com/api/marketing-api/Conversions-API/Parameters) page for every field.\n\n- `asset_id` is a Pixel ID for `WEB` and `OFFLINE` events and a Snap App ID for `MOBILE_APP` events, owned by the organization of the connected account.\n- Snap rejects an event as `INVALID` when a required field is missing, `currency` or `value` is missing on a `PURCHASE` event, the IP address is hashed, the timestamp is invalid or out of range, PII is unhashed, or there is not enough PII to match the event.\n- When at least one event is invalid, Snap answers with HTTP `400`. The call then fails with Snap's `reason` (for example `At least one of the events is invalid.`) and the per-event `event_logs` are not returned. Use the listTestEventLogs endpoint to read the error of each event.\n- The call validates only; it changes no data, so it is marked read-only.\n\nTransformations done by the endpoint (the same as sendEvents):\n\n- The values of `em`, `ph`, `fn`, `ln`, `ge`, `ct`, `st`, `zp`, `country`, and `external_id` in `user_data` are normalized and SHA-256 hashed before sending, because Snap accepts these identifiers only as hashes. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged (lowercased).\n- Empty fields of an event are left out of the request instead of being sent as `null`. Empty strings inside `extinfo` are kept, because Snap reads `extinfo` by position.\n- The connection's access token is sent as the `access_token` query parameter, as the Conversions API documents.\n",
		accounts: { 'snapchat-conversions': { scope: [] } },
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
				asset_id: {
					type: 'string',
					description:
						'The Pixel ID (for `WEB` and `OFFLINE` events) or the Snap App ID (for `MOBILE_APP` events). It must belong to the organization of the connected account. Find it in Snapchat Ads Manager under **Events Manager**.',
				},
				data: {
					type: 'array',
					description:
						'The conversion events to validate, up to 2,000 per request. They are validated but not processed.',
					items: {
						type: 'object',
						description: 'A conversion event.',
						properties: {
							event_name: {
								type: 'string',
								description:
									'The type of the event. For `PURCHASE` events, `currency` and `value` in `custom_data` are required.',
								enum: [
									'PURCHASE',
									'SAVE',
									'START_CHECKOUT',
									'ADD_CART',
									'VIEW_CONTENT',
									'ADD_BILLING',
									'SIGN_UP',
									'SEARCH',
									'PAGE_VIEW',
									'SUBSCRIBE',
									'AD_CLICK',
									'AD_VIEW',
									'COMPLETE_TUTORIAL',
									'LEVEL_COMPLETE',
									'INVITE',
									'LOGIN',
									'SHARE',
									'RESERVE',
									'ACHIEVEMENT_UNLOCKED',
									'ADD_TO_WISHLIST',
									'SPENT_CREDITS',
									'RATE',
									'START_TRIAL',
									'LIST_VIEW',
									'APP_INSTALL',
									'APP_OPEN',
									'CUSTOM_EVENT_1',
									'CUSTOM_EVENT_2',
									'CUSTOM_EVENT_3',
									'CUSTOM_EVENT_4',
									'CUSTOM_EVENT_5',
								],
							},
							event_time: {
								type: 'number',
								description:
									'The time of the conversion as a Unix epoch timestamp in seconds or milliseconds; milliseconds are recommended. Cannot be more than 7 days in the past.',
							},
							action_source: {
								type: 'string',
								description:
									'Where the event took place. `WEB` and `OFFLINE` events go to a Pixel ID, `MOBILE_APP` events to a Snap App ID. For offline events (in-store, phone, email, chat) use `OFFLINE`; the source aliases Snap lists on its Offline Events page, such as `physical_store` or `phone_call`, are not accepted here.',
								enum: ['WEB', 'OFFLINE', 'MOBILE_APP'],
							},
							event_source_url: {
								type: 'string',
								description:
									'The URL of the web page where the event took place, including the protocol (`http` or `https`). Required for `WEB` events. When the URL contains the `ScCid` query parameter, Snap extracts the click ID from it.',
							},
							event_id: {
								type: 'string',
								description:
									'A unique ID of the event, such as a transaction or order ID, used with `event_name` to deduplicate events. When you also use the Snap Pixel, send the same value as its `client_dedup_id`. Recommended for all events.',
							},
							integration: {
								type: 'string',
								description:
									'The name of the partner or connector when you send events through a partner integration, for example `mparticle`. Leave empty for a direct integration.',
							},
							data_processing_options: {
								type: 'string',
								description:
									'The opt-out signal of `WEB` events. For users of iOS 14.5 and above who opted out of tracking, send a list with the single value `LMU`. Otherwise, leave empty. Snap also accepts `DELETE` but its documentation does not describe the effect, so use it only when Snap told you to.',
								default: '',
								enum: ['', 'LMU', 'DELETE'],
							},
							user_data: {
								type: 'object',
								description:
									'Customer information that matches the event to Snapchatters. Send at least one of these: `em`, `ph`, both `client_ip_address` and `client_user_agent`, or `madid` (app events only). `sc_cookie1` and `sc_click_id` are strongly recommended.',
								properties: {
									em: {
										type: 'array',
										description:
											'Email addresses of the customer. Before hashing, the endpoint trims spaces and converts the value to lowercase. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'An email address of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									ph: {
										type: 'array',
										description:
											'Phone numbers of the customer, including the country code. Before hashing, the endpoint removes every non-numeric character and a leading `00`. Remove a leading `0` of the national number yourself. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged. For example, `+44 844 412 4653` is sent as the hash of `448444124653`.',
										items: {
											type: 'string',
											description:
												'A phone number of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									fn: {
										type: 'array',
										description:
											'First names of the customer. Before hashing, the endpoint converts the value to lowercase and removes punctuation. Special characters are kept as UTF-8. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A first name of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									ln: {
										type: 'array',
										description:
											'Last names of the customer. Before hashing, the endpoint converts the value to lowercase and removes punctuation. Special characters are kept as UTF-8. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A last name of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									ge: {
										type: 'string',
										description:
											'The gender of the customer. The endpoint SHA-256 hashes the value before sending it.',
										default: '',
										enum: ['', 'f', 'm'],
									},
									ct: {
										type: 'array',
										description:
											'Cities of the customer, for example from a shipping or billing address. Before hashing, the endpoint converts the value to lowercase and removes punctuation and spaces. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged. For example, `New York` is sent as the hash of `newyork`.',
										items: {
											type: 'string',
											description:
												'A city of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									st: {
										type: 'array',
										description:
											'States of the customer, for example from a shipping or billing address. Use the 2-character ANSI abbreviation for U.S. states. Before hashing, the endpoint converts the value to lowercase and removes punctuation and spaces. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A state of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									zp: {
										type: 'array',
										description:
											'ZIP or postal codes of the customer. For U.S. addresses, use only the first 5 digits. For UK addresses, use the area, district, and sector format. Before hashing, the endpoint converts the value to lowercase and removes spaces and `-`. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A ZIP or postal code of the customer, in plain text or as a SHA-256 hash.',
										},
									},
									country: {
										type: 'array',
										description:
											'Countries of the customer as two-letter ISO 3166 alpha-2 codes, for example `US`, `GB`, `JP`. Before hashing, the endpoint converts the value to lowercase. Send plain text: the endpoint normalizes and SHA-256 hashes each value before sending it. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
										items: {
											type: 'string',
											description:
												'A two-letter ISO 3166 alpha-2 country code, in plain text or as a SHA-256 hash.',
										},
									},
									client_ip_address: {
										type: 'string',
										description:
											'The IP address of the device (not of the server), in IPv4 or IPv6 format. Sent unhashed.',
									},
									client_user_agent: {
										type: 'string',
										description:
											'The user agent of the device that was used, for example `Chrome/87.0.4180.143`. Recommended for all web and app events. Sent unhashed.',
									},
									external_id: {
										type: 'string',
										description:
											'A unique ID such as a loyalty card ID or a first-party cookie identifier. The endpoint SHA-256 hashes the value as is. A value that is already a 64-character hexadecimal SHA-256 hash is sent unchanged.',
									},
									subscription_id: {
										type: 'string',
										description:
											'The subscription ID of the user who generated the event. Sent unhashed.',
									},
									lead_id: {
										type: 'string',
										description:
											'The identifier associated with your Snapchat Lead Ad. Sent unhashed.',
									},
									anon_id: {
										type: 'array',
										description:
											'Unique application install IDs. Only for app events. Sent unhashed.',
										items: {
											type: 'string',
											description: 'A unique application install ID.',
										},
									},
									madid: {
										type: 'string',
										description:
											'The mobile advertising ID (IDFA or AAID) in lowercase, with hyphens kept. Sent unhashed.',
									},
									download_id: {
										type: 'string',
										description:
											'The ID associated with an app download event. Sent unhashed.',
									},
									sc_click_id: {
										type: 'string',
										description:
											'The value of the `ScCid` query parameter of the landing page URL. Improves ad measurement. Sent unhashed.',
									},
									sc_cookie1: {
										type: 'string',
										description:
											'The value of the `_scid` first-party cookie set by the Snap Pixel under your domain. Increases the match rate. Sent unhashed.',
									},
									idfv: {
										type: 'string',
										description:
											'The plain-text Identifier for Vendors (IDFV). Highly recommended for app events. Sent unhashed.',
									},
									partner_id: {
										type: 'string',
										description:
											'A unique identifier provided by a partner. Available only to allowlisted partners: Snap rejects the request when the asset is not allowlisted to pass `partner_id`.',
									},
								},
								required: [],
							},
							custom_data: {
								type: 'object',
								description:
									'Event attributes for Dynamic Ads, Dynamic Travel Ads, and Custom Conversions. For `PURCHASE` events, `currency` and `value` are required.',
								properties: {
									content_category: {
										type: 'array',
										description:
											'The categories of the items or of the page, for example `shoes`.',
										items: {
											type: 'string',
											description: 'An item or page category.',
										},
									},
									content_ids: {
										type: 'array',
										description:
											'Product or category identifiers, such as the International Article Number (EAN) or the SKU, for example `sku001`.',
										items: {
											type: 'string',
											description: 'A product or category identifier.',
										},
									},
									content_name: {
										type: 'string',
										description:
											'The name of the page or product associated with the event.',
									},
									content_type: {
										type: 'string',
										description:
											'What the values in `content_ids` and `contents` represent. Use `product` for individual items and `product_group` for items that have variants, such as size or color.',
										default: '',
										enum: ['', 'product', 'product_group'],
									},
									contents: {
										type: 'array',
										description: 'The purchased items, one entry per item.',
										items: {
											type: 'object',
											description: 'A purchased item.',
											properties: {
												id: {
													type: 'string',
													description:
														'The ID of the item, for example its SKU.',
												},
												quantity: {
													type: 'number',
													description: 'The number of units of the item.',
												},
												item_price: {
													type: 'number',
													description:
														'The price of one unit of the item.',
												},
												delivery_category: {
													type: 'string',
													description:
														'The delivery category of the item.',
												},
												brand: {
													type: 'string',
													description: 'The brand of the item.',
												},
											},
											required: [],
										},
									},
									currency: {
										type: 'string',
										description:
											'The ISO 4217 currency code of `value`. Required for `PURCHASE` events.',
										default: '',
										enum: [
											'',
											'USD',
											'AED',
											'AUD',
											'BGN',
											'BRL',
											'CAD',
											'CHF',
											'CLP',
											'CNY',
											'COP',
											'CZK',
											'DKK',
											'EGP',
											'EUR',
											'GBP',
											'GIP',
											'HKD',
											'HRK',
											'HUF',
											'IDR',
											'ILS',
											'INR',
											'JPY',
											'KRW',
											'KWD',
											'KZT',
											'LBP',
											'MXN',
											'MYR',
											'NGN',
											'NOK',
											'NZD',
											'PEN',
											'PHP',
											'PKR',
											'PLN',
											'QAR',
											'RON',
											'RUB',
											'SAR',
											'SEK',
											'SGD',
											'THB',
											'TRY',
											'TWD',
											'TZS',
											'UAH',
											'VND',
											'ZAR',
											'ALL',
											'BHD',
											'DZD',
											'GHS',
											'IQD',
											'ISK',
											'JOD',
											'KES',
											'MAD',
											'OMR',
											'XOF',
										],
									},
									value: {
										type: 'number',
										description:
											'The monetary value of the event. Required for `PURCHASE` events.',
									},
									num_items: {
										type: 'string',
										description: 'The total number of items, as a string.',
									},
									order_id: {
										type: 'string',
										description:
											'The ID of the order. For `PURCHASE` events, send the same value as `transaction_id` of the Snap Pixel to deduplicate the purchase.',
									},
									predicted_ltv: {
										type: 'number',
										description:
											'The predicted lifetime value of the conversion.',
									},
									search_string: {
										type: 'string',
										description: 'The text that was searched for.',
									},
									checkin_date: {
										type: 'string',
										description:
											"The desired hotel check-in date in the hotel's time zone, in the format `YYYYMMDD`, `YYYY-MM-DD`, `YYYY-MM-DDThh:mmTZD`, or `YYYY-MM-DDThh:mm:ssTZD`.",
									},
									travel_start: {
										type: 'string',
										description: 'The start date of the travel.',
									},
									travel_end: {
										type: 'string',
										description: 'The end date of the travel.',
									},
									suggested_destinations: {
										type: 'array',
										description: 'The suggested destinations.',
										items: {
											type: 'string',
											description: 'A suggested destination.',
										},
									},
									destination_airport: {
										type: 'string',
										description: 'The IATA code of the destination airport.',
									},
									country: {
										type: 'string',
										description:
											'The country of the location the user intends to visit. Sent unhashed.',
									},
									city: {
										type: 'string',
										description:
											'The city of the location the user intends to visit. Sent unhashed.',
									},
									region: {
										type: 'string',
										description:
											'The state, district, or region of interest to the user.',
									},
									neighborhood: {
										type: 'string',
										description: 'The neighborhood the user is interested in.',
									},
									departing_departure_date: {
										type: 'string',
										description:
											'The date and time of the start of the travel.',
									},
									departing_arrival_date: {
										type: 'string',
										description:
											'The date and time of the arrival at the destination.',
									},
									returning_departure_date: {
										type: 'string',
										description:
											'The date and time of the start of the return journey.',
									},
									returning_arrival_date: {
										type: 'string',
										description:
											'The date and time when the return journey is complete.',
									},
									origin_airport: {
										type: 'string',
										description: 'The IATA code of the origin airport.',
									},
									num_adults: {
										type: 'number',
										description: 'The number of adults staying.',
									},
									num_children: {
										type: 'number',
										description: 'The number of children staying.',
									},
									num_infants: {
										type: 'number',
										description: 'The number of infants staying.',
									},
									hotel_score: {
										type: 'string',
										description:
											"The hotel's score relative to other hotels of the advertiser.",
									},
									postal_code: {
										type: 'string',
										description:
											'The postal or ZIP code of the location the user intends to visit.',
									},
									preferred_neighborhoods: {
										type: 'array',
										description: 'The preferred neighborhoods for the stay.',
										items: {
											type: 'string',
											description: 'A preferred neighborhood.',
										},
									},
									preferred_star_ratings: {
										type: 'array',
										description:
											'The minimum and maximum hotel star rating the user filters by, for example `["3", "5"]`.',
										items: {
											type: 'string',
											description: 'A hotel star rating.',
										},
									},
									suggested_hotels: {
										type: 'array',
										description: 'The suggested hotels.',
										items: {
											type: 'string',
											description: 'A suggested hotel.',
										},
									},
									destination_ids: {
										type: 'array',
										description: 'The IDs of the destinations in the catalog.',
										items: {
											type: 'string',
											description: 'The ID of a destination in the catalog.',
										},
									},
									status: {
										type: 'string',
										description:
											'The registration status of the customer. Suggested values: `new`, `returning`, `reactivated`. Matched by the `customer_status` Custom Conversion rule key.',
									},
									event_tag: {
										type: 'string',
										description:
											'A custom label of the event, for example `in-store` or `back-to-school campaign`. Also usable as the `event_tag` Custom Conversion rule key.',
									},
									custom_fields: {
										description:
											'An object with additional custom fields as key-value pairs, for example `{"membership": "gold"}`.',
									},
								},
								required: [],
							},
							app_data: {
								type: 'object',
								description:
									'App information. Required for `MOBILE_APP` events, including `extinfo`.',
								properties: {
									app_id: {
										type: 'string',
										description:
											'The ID of the app in the app store: numeric for iOS (for example `447188370`) and the package name for Android (for example `com.snapchat.android`). Required for app events.',
									},
									advertiser_tracking_enabled: {
										type: 'string',
										description:
											"The App Tracking Transparency status of the user: `1` (opt-in) or `0` (opt-out). For users of iOS 14.5 and above, send the user's ATT authorization status.",
										default: '',
										enum: ['', 1, 0],
									},
									extinfo: {
										type: 'array',
										description:
											'Device information of the app event as a list of exactly 16 strings in this order, required for app events. Use an empty string `""` for a missing value; empty strings are kept in place. 0: extinfo version (`a2` for Android, `i2` for iOS), 1: app package name, 2: short version, 3: long version, 4: OS version, 5: device model name, 6: locale, 7: time zone abbreviation, 8: carrier, 9: screen width, 10: screen height, 11: screen density, 12: CPU cores, 13: external storage size in GB, 14: free space on external storage in GB, 15: device time zone. For example, `["i2", "com.some.app", "771", "Version 7.7.1", "10.1.1", "OnePlus6", "en_US", "GMT-1", "TMobile", "1920", "1080", "2.00", "2", "128", "8", "USA/New York"]`.',
										items: {
											type: 'string',
											description:
												'One value of the device information, as a string.',
										},
									},
								},
								required: [],
							},
						},
						required: ['event_name', 'event_time', 'action_source'],
					},
				},
			},
			required: ['asset_id', 'data'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				status: {
					type: 'string',
					description:
						'The validation result of the whole request: `VALID` or `INVALID`.',
				},
				test_event: {
					type: 'boolean',
					description:
						'Whether the events were handled as test events. Always `true` for this endpoint.',
				},
				reason: {
					type: 'string',
					description:
						'A description of the result, for example `At least one of the events is invalid.`',
				},
				event_logs: {
					type: 'array',
					description:
						'The validation result of each event, in the order of the request.',
					items: {
						type: 'object',
						description: 'The validation result of one event.',
						properties: {
							event: {
								type: 'number',
								description:
									'The position of the event in the request, starting at 1.',
							},
							status: {
								type: 'string',
								description:
									'The validation result of the event: `VALID` or `INVALID`.',
							},
							errors: {
								type: 'object',
								description: 'The validation errors of the event.',
								properties: {
									codes: {
										type: 'array',
										description: 'The error codes, for example `517`.',
										items: { type: 'string', description: 'An error code.' },
									},
									error_msgs: {
										type: 'array',
										description: 'The error messages, in the order of `codes`.',
										items: { type: 'string', description: 'An error message.' },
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
