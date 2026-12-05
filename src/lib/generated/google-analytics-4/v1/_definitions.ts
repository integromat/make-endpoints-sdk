// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'google-analytics-4',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the Google Analytics Data API, mirroring the "Make an API Call" module.\n\nThe base URL is `https://analyticsdata.googleapis.com`. Provide the remaining path in the URL parameter\n(e.g. `/v1beta/properties/0/metadata`). Authentication is handled automatically via the app\'s connection.\n\nOn write requests (`POST`, `PUT`, `PATCH`), send the `Content-Type: application/json` header explicitly in `headers`; the default value is not applied when `headers` is omitted.\n\nThe connection grants read-only Google Analytics access by default.\n\nRefer to the [Google Analytics Data API reference](https://developers.google.com/analytics/devguides/reporting/data/v1/rest) for available\nendpoints, required parameters, and response schemas.\n',
		accounts: { 'google-analytics-4': { scope: [] } },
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
						'Enter the part of the URL that comes after `https://analyticsdata.googleapis.com`. For example, `/v1beta/properties/0/metadata`.',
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
		appName: 'google-analytics-4',
		appVersion: 1,
		endpointName: 'createAnEvent',
		label: 'Create an event',
		description:
			'Sends events to a Google Analytics 4 data stream with the Measurement Protocol.',
		context:
			'---\nname: createAnEvent\ndescription: Sends events to a Google Analytics 4 data stream with the Measurement Protocol.\n---\n\nWraps the Measurement Protocol [collect](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference) call: `POST https://www.google-analytics.com/mp/collect`.\n\n## Inputs\n\n- Web stream: send `measurement_id` and `client_id`. Firebase app stream: send `firebase_app_id` and `app_instance_id`. `api_secret` is always required. The connection\'s Google account is not used to authorize this call; the API secret is.\n- `events[].params` and `user_properties` are JSON objects keyed by parameter or property name, passed as an object or as a JSON string. A string is parsed into an object before the request; the keys and values are not changed, for example `{"currency": "USD", "value": 30.03}` and `{"customer_tier": {"value": "premium"}}`.\n- `timestamp_micros` is a Unix timestamp in microseconds.\n- `user_data` fields starting with `sha256_` must contain hex-encoded SHA-256 hashes of normalized values; the endpoint does not hash them.\n\n## Response\n\nThe Measurement Protocol returns a 2xx status with an empty body whenever it receives the request, so the result is empty. It returns no error for a malformed payload or for data Google Analytics does not process. Call the validateEvents endpoint with the same inputs first to check the payload; it reports problems without recording the events.\n\n## Limitations\n\n- Events are sent to the global host `www.google-analytics.com`. The EU host `region1.google-analytics.com` is not available from this endpoint.\n- Up to 25 events per request; the JSON body must be smaller than 130 kB.\n',
		accounts: { 'google-analytics-4': { scope: [] } },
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
				api_secret: {
					type: 'string',
					description:
						'The Measurement Protocol API secret of the data stream. Create it in Google Analytics under **Admin > Data streams > choose your stream > Measurement Protocol API secrets**.',
				},
				events: {
					type: 'array',
					description: 'The events to send. Up to 25 events per request.',
					items: {
						type: 'object',
						description: 'An event.',
						properties: {
							name: {
								type: 'string',
								description:
									'The name of the event, for example `purchase` or `level_up`. 40 characters or fewer, starting with a letter; [reserved event names](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference#reserved_names) are rejected.',
								maximum: 40,
							},
							params: {
								description:
									'The event parameters as a JSON object of parameter names and values, for example `{"currency": "USD", "value": 30.03, "session_id": "123", "engagement_time_msec": 100}`. Up to 25 parameters per event. Names are 40 characters or fewer; values 100 characters or fewer (500 for Google Analytics 360). Include `session_id` and `engagement_time_msec` for the event to count in Realtime and engagement reports. `timestamp_micros` overrides the event time.',
							},
						},
						required: ['name'],
					},
					minItems: 1,
					maxItems: 25,
				},
				measurement_id: {
					type: 'string',
					description:
						'The measurement ID of a web data stream, for example `G-XXXXXXXXXX`. Found under **Admin > Data streams > choose your stream > Measurement ID**. Required for web streams, together with `client_id`; leave empty for Firebase app streams.',
				},
				firebase_app_id: {
					type: 'string',
					description:
						'The Firebase app ID of an app data stream. Found in the Firebase console under **Project settings > General > Your apps > App ID**. Required for app streams, together with `app_instance_id`; leave empty for web streams.',
				},
				client_id: {
					type: 'string',
					description:
						'Uniquely identifies a user instance of a web client (the gtag.js `client_id`). Required with `measurement_id`. Not the same as `app_instance_id`.',
				},
				app_instance_id: {
					type: 'string',
					description:
						'Uniquely identifies a specific installation of a Firebase app, retrieved with the Firebase SDK. Required with `firebase_app_id`. Not the same as `firebase_app_id` or `client_id`.',
				},
				user_id: {
					type: 'string',
					description:
						'A unique identifier for the user, for cross-platform analysis. UTF-8 characters only. Recommended whenever `user_data` is sent.',
				},
				timestamp_micros: {
					type: 'number',
					description:
						'A Unix timestamp in microseconds (not milliseconds) for the time of the events, for example `1795773600000000`. Set it only for events that happened in the past, up to 72 hours ago. Event and user property timestamps override it.',
				},
				user_properties: {
					description:
						'The user properties as a JSON object where each key is a property name and each value is an object with `value`, for example `{"customer_tier": {"value": "premium"}}`. Up to 25 user properties. Names are 24 characters or fewer, values 36 characters or fewer.',
				},
				user_data: {
					type: 'object',
					description:
						'[User-provided data](https://developers.google.com/analytics/devguides/collection/ga4/uid-data) that identifies the user. Email addresses, phone numbers, names, and streets must be normalized, hashed with SHA-256, and hex-encoded before they are sent.',
					properties: {
						sha256_email_address: {
							type: 'array',
							description:
								'Up to 3 hashed email addresses of the user. Before hashing: lowercase, remove spaces, and for `gmail.com` and `googlemail.com` remove the periods before `@`.',
							items: {
								type: 'string',
								description:
									'A hex-encoded SHA-256 hash of a normalized email address.',
							},
							maxItems: 3,
						},
						sha256_phone_number: {
							type: 'array',
							description:
								'Up to 3 hashed phone numbers of the user. Before hashing: format in E.164 (remove all non-digit characters and add the `+` prefix).',
							items: {
								type: 'string',
								description: 'A hex-encoded SHA-256 hash of an E.164 phone number.',
							},
							maxItems: 3,
						},
						address: {
							type: 'array',
							description: 'Up to 2 physical addresses of the user.',
							items: {
								type: 'object',
								description: 'A physical address of the user.',
								properties: {
									sha256_first_name: {
										type: 'string',
										description:
											'Hashed first name. Before hashing: remove digits and symbols, lowercase, and trim spaces.',
									},
									sha256_last_name: {
										type: 'string',
										description:
											'Hashed last name. Before hashing: remove digits and symbols, lowercase, and trim spaces.',
									},
									sha256_street: {
										type: 'string',
										description:
											'Hashed street and number. Before hashing: remove symbols, lowercase, and trim spaces.',
									},
									city: {
										type: 'string',
										description:
											'City, not hashed. Remove digits and symbols, lowercase, and trim spaces.',
									},
									region: {
										type: 'string',
										description:
											'State or territory, not hashed. Remove digits and symbols, lowercase, and trim spaces.',
									},
									postal_code: {
										type: 'string',
										description:
											'Postal code, not hashed. Remove `.` and `~` characters and trim spaces.',
									},
									country: {
										type: 'string',
										description:
											'Country code in ISO 3166-1 alpha-2 format, for example `US`.',
									},
								},
								required: [],
							},
							maxItems: 2,
						},
					},
					required: [],
				},
				consent: {
					type: 'object',
					description:
						'Consent settings for the request. If empty, Google Analytics uses the consent settings of the corresponding online interactions.',
					properties: {
						ad_user_data: {
							type: 'string',
							description:
								'Consent for sending the user data of this request to Google for advertising purposes.',
							default: '',
							enum: ['', 'GRANTED', 'DENIED'],
						},
						ad_personalization: {
							type: 'string',
							description: 'Consent for personalized advertising for the user.',
							default: '',
							enum: ['', 'GRANTED', 'DENIED'],
						},
					},
					required: [],
				},
				user_location: {
					type: 'object',
					description:
						'Geographic information of the request. Takes precedence over `ip_override`. Provide at least `country_id` and `region_id`.',
					properties: {
						city: {
							type: 'string',
							description:
								'The city name. For a US city, also set `country_id` and `region_id`.',
						},
						region_id: {
							type: 'string',
							description:
								'The ISO 3166 country and subdivision, for example `US-CA` or `GB-LND`.',
						},
						country_id: {
							type: 'string',
							description:
								'The country in ISO 3166-1 alpha-2 format, for example `US` or `FR`.',
						},
						subcontinent_id: {
							type: 'string',
							description: 'The subcontinent in UN M49 format, for example `021`.',
						},
						continent_id: {
							type: 'string',
							description: 'The continent in UN M49 format, for example `019`.',
						},
					},
					required: [],
				},
				ip_override: {
					type: 'string',
					description:
						'An IP address Google Analytics uses to derive the geographic information of the request. Ignored when `user_location` is set.',
				},
				device: {
					type: 'object',
					description: 'Device information of the request. Provide at least `category`.',
					properties: {
						category: {
							type: 'string',
							description:
								'The device category, for example `desktop`, `tablet`, `mobile`, or `smart TV`.',
						},
						language: {
							type: 'string',
							description:
								'The language in ISO 639-1 format, for example `en` or `en-US`.',
						},
						screen_resolution: {
							type: 'string',
							description:
								'The screen resolution as `WIDTHxHEIGHT`, for example `1280x2856`.',
						},
						operating_system: {
							type: 'string',
							description: 'The operating system or platform, for example `MacOS`.',
						},
						operating_system_version: {
							type: 'string',
							description: 'The version of the operating system, for example `13.5`.',
						},
						model: {
							type: 'string',
							description: 'The device model, for example `Pixel 9 Pro`.',
						},
						brand: {
							type: 'string',
							description: 'The device brand, for example `Google`.',
						},
						browser: {
							type: 'string',
							description: 'The browser brand or type, for example `Chrome`.',
						},
						browser_version: {
							type: 'string',
							description: 'The browser version, for example `136.0.7103.60`.',
						},
					},
					required: [],
				},
				validation_behavior: {
					type: 'string',
					description:
						'`RELAXED` (the default) rejects only malformed requests. `ENFORCE_RECOMMENDATIONS` also rejects events and parameters with the wrong type, over the limits, or with a timestamp older than 72 hours.',
					default: '',
					enum: ['', 'RELAXED', 'ENFORCE_RECOMMENDATIONS'],
				},
			},
			required: ['api_secret', 'events'],
		},
		outputSchema: { type: 'object', properties: {}, required: [] },
	},
	{
		appName: 'google-analytics-4',
		appVersion: 1,
		endpointName: 'getMetadata',
		label: 'Get metadata',
		description:
			'Returns the dimensions, metrics, and comparisons available for reports on a property.',
		context:
			'---\nname: getMetadata\ndescription: Returns the dimensions, metrics, and comparisons available for reports on a property.\n---\n\nWraps the Google Analytics Data API [properties.getMetadata](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/getMetadata) call: `GET /v1beta/properties/{property}/metadata`.\n\nUse it before runReport or runPivotReport to find the API names to pass in `dimensions[].name` and `metrics[].name`. `apiName` is the name to use in requests; `uiName` is the name shown in the Google Analytics UI. The response includes the custom dimensions and metrics of the property (`customDefinition` is true) and its saved comparisons.\n\n- `property` is the numeric property ID. When empty, the Property ID stored in the connection is used. With `0`, the response lists only the dimensions and metrics common to all properties.\n- The full list is returned in one response; there is no paging.\n- `metrics[].blockedReasons` lists why your access to a metric is blocked; reports then return zeros for it.\n',
		accounts: {
			'google-analytics-4': { scope: ['https://www.googleapis.com/auth/analytics.readonly'] },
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
				property: {
					type: 'string',
					description:
						'The numeric ID of the Google Analytics 4 property, for example `123456789`, without the `properties/` prefix. Set it to `0` for the dimensions and metrics common to all properties; custom dimensions and metrics are then not returned. When empty, the Property ID from the connection is used.',
					pattern: '^[0-9]+$',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				name: { type: 'string', description: 'Resource name of this metadata.' },
				dimensions: {
					type: 'array',
					description: 'The dimension descriptions.',
					items: {
						type: 'object',
						description: 'Explains a dimension.',
						properties: {
							category: {
								type: 'string',
								description:
									'The display name of the category that this dimension belongs to. Similar dimensions and metrics are categorized together.',
							},
							deprecatedApiNames: {
								type: 'array',
								description:
									'Still usable but deprecated names for this dimension. If populated, this dimension is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the dimension will be available only by `apiName`.',
								items: {
									type: 'string',
									description: 'One entry of `deprecatedApiNames`.',
								},
							},
							uiName: {
								type: 'string',
								description:
									"This dimension's name within the Google Analytics user interface. For example, `Event name`.",
							},
							apiName: {
								type: 'string',
								description:
									"This dimension's name. Useable in Dimension's `name`. For example, `eventName`.",
							},
							customDefinition: {
								type: 'boolean',
								description:
									'True if the dimension is custom to this property. This includes user, event, & item scoped custom dimensions; to learn more about custom dimensions, see https://support.google.com/analytics/answer/14240153. This also include custom channel groups; to learn more about custom channel groups, see https://support.google.com/analytics/answer/13051316.',
							},
							description: {
								type: 'string',
								description:
									'Description of how this dimension is used and calculated.',
							},
						},
						required: [],
					},
				},
				metrics: {
					type: 'array',
					description: 'The metric descriptions.',
					items: {
						type: 'object',
						description: 'Explains a metric.',
						properties: {
							customDefinition: {
								type: 'boolean',
								description:
									'True if the metric is a custom metric for this property.',
							},
							type: {
								type: 'string',
								description:
									'The type of this metric. Possible values: `TYPE_INTEGER`, `TYPE_FLOAT`, `TYPE_SECONDS`, `TYPE_MILLISECONDS`, `TYPE_MINUTES`, `TYPE_HOURS`, `TYPE_STANDARD`, `TYPE_CURRENCY`, `TYPE_FEET`, `TYPE_MILES`, `TYPE_METERS`, `TYPE_KILOMETERS`.',
							},
							description: {
								type: 'string',
								description:
									'Description of how this metric is used and calculated.',
							},
							blockedReasons: {
								type: 'array',
								description:
									'If reasons are specified, your access is blocked to this metric for this property. API requests from you to this property for this metric will succeed; however, the report will contain only zeros for this metric. API requests with metric filters on blocked metrics will fail. If reasons are empty, you have access to this metric. Possible values: `NO_REVENUE_METRICS`, `NO_COST_METRICS`.',
								items: {
									type: 'string',
									description: 'One entry of `blockedReasons`.',
								},
							},
							category: {
								type: 'string',
								description:
									'The display name of the category that this metrics belongs to. Similar dimensions and metrics are categorized together.',
							},
							expression: {
								type: 'string',
								description:
									"The mathematical expression for this derived metric. Can be used in Metric's `expression` field for equivalent reports. Most metrics are not expressions, and for non-expressions, this field is empty.",
							},
							uiName: {
								type: 'string',
								description:
									"This metric's name within the Google Analytics user interface. For example, `Event count`.",
							},
							apiName: {
								type: 'string',
								description:
									"A metric name. Useable in Metric's `name`. For example, `eventCount`.",
							},
							deprecatedApiNames: {
								type: 'array',
								description:
									'Still usable but deprecated names for this metric. If populated, this metric is available by either `apiName` or one of `deprecatedApiNames` for a period of time. After the deprecation period, the metric will be available only by `apiName`.',
								items: {
									type: 'string',
									description: 'One entry of `deprecatedApiNames`.',
								},
							},
						},
						required: [],
					},
				},
				comparisons: {
					type: 'array',
					description: 'The comparison descriptions.',
					items: {
						type: 'object',
						description: 'The metadata for a single comparison.',
						properties: {
							uiName: {
								type: 'string',
								description:
									"This comparison's name within the Google Analytics user interface.",
							},
							apiName: {
								type: 'string',
								description:
									"This comparison's resource name. Useable in Comparison's `comparison` field. For example, 'comparisons/1234'.",
							},
							description: {
								type: 'string',
								description: "This comparison's description.",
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
		appName: 'google-analytics-4',
		appVersion: 1,
		endpointName: 'listAccountSummaries',
		label: 'List account summaries',
		description:
			'Lists the Google Analytics accounts and properties the connected user can access.',
		context:
			'---\nname: listAccountSummaries\ndescription: Lists the Google Analytics accounts and properties the connected user can access.\n---\n\nWraps the Google Analytics Admin API [accountSummaries.list](https://developers.google.com/analytics/devguides/config/admin/v1/rest/v1beta/accountSummaries/list) call: `GET https://analyticsadmin.googleapis.com/v1beta/accountSummaries`.\n\nUse it to find property IDs for runReport, runPivotReport, and getMetadata. Each `propertySummaries[].property` is a resource name like `properties/123456789`; pass only the number (`123456789`) as the `property` input of those endpoints.\n\n## Paging\n\nOne call returns one page. When `nextPageToken` is in the response, call again with `pageToken` set to it and the same `pageSize` to get the next page. No `nextPageToken` means there are no more pages.\n',
		accounts: {
			'google-analytics-4': { scope: ['https://www.googleapis.com/auth/analytics.readonly'] },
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
				pageSize: {
					type: 'number',
					description:
						'The maximum number of account summaries to return. If empty, at most 50 are returned. The maximum is 200; higher values are coerced to 200. The service may return fewer, even when more pages exist.',
					minimum: 1,
					maximum: 200,
				},
				pageToken: {
					type: 'string',
					description:
						'The `nextPageToken` from a previous call, to retrieve the next page. All other inputs must match the call that returned the token.',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				accountSummaries: {
					type: 'array',
					description: 'Account summaries of all accounts the caller has access to.',
					items: {
						type: 'object',
						description:
							'A virtual resource representing an overview of an account and all its child Google Analytics properties.',
						properties: {
							account: {
								type: 'string',
								description:
									'Resource name of account referred to by this account summary Format: accounts/{account_id} Example: "accounts/1000"',
							},
							propertySummaries: {
								type: 'array',
								description:
									'List of summaries for child accounts of this account.',
								items: {
									type: 'object',
									description:
										'A virtual resource representing metadata for a Google Analytics property.',
									properties: {
										parent: {
											type: 'string',
											description:
												'Resource name of this property\'s logical parent. Note: The Property-Moving UI can be used to change the parent. Format: accounts/{account}, properties/{property} Example: "accounts/100", "properties/200"',
										},
										displayName: {
											type: 'string',
											description:
												'Display name for the property referred to in this property summary.',
										},
										property: {
											type: 'string',
											description:
												'Resource name of property referred to by this property summary Format: properties/{property_id} Example: "properties/1000"',
										},
										canEdit: {
											type: 'boolean',
											description:
												'If true, then the user has a Google Analytics role that permits them to edit the property.',
										},
										propertyType: {
											type: 'string',
											description:
												"The property's property type. Possible values: `PROPERTY_TYPE_ORDINARY`, `PROPERTY_TYPE_SUBPROPERTY`, `PROPERTY_TYPE_ROLLUP`.",
										},
									},
									required: [],
								},
							},
							name: {
								type: 'string',
								description:
									'Resource name for this account summary. Format: accountSummaries/{account_id} Example: "accountSummaries/1000"',
							},
							displayName: {
								type: 'string',
								description:
									'Display name for the account referred to in this account summary.',
							},
						},
						required: [],
					},
				},
				nextPageToken: {
					type: 'string',
					description:
						'A token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'google-analytics-4',
		appVersion: 1,
		endpointName: 'runPivotReport',
		label: 'Run a pivot report',
		description: 'Returns a customized pivot report of Google Analytics 4 event data.',
		context:
			"---\nname: runPivotReport\ndescription: Returns a customized pivot report of Google Analytics 4 event data.\n---\n\nWraps the Google Analytics Data API [properties.runPivotReport](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runPivotReport) call: `POST /v1beta/properties/{property}:runPivotReport`. A pivot report lays dimensions out in rows and columns, like a spreadsheet pivot table.\n\n## Inputs\n\n- `property` is the numeric property ID. When empty, the Property ID stored in the connection is used. Call listAccountSummaries to find property IDs.\n- Every dimension in `dimensions` must be listed in the `fieldNames` of exactly one pivot, otherwise it is not visible. Each pivot needs `limit`; the product of all pivot limits must not exceed 250,000.\n- Dimension and metric names are API names. Call getMetadata to list the names available on the property. In a pivot report, a field used in a filter must also be in `dimensions` or `metrics`.\n- `dateRanges` accept `YYYY-MM-DD` dates and `today`, `yesterday`, `NdaysAgo`. Leave them empty when `cohortSpec` is set.\n- `dimensionFilter`, `metricFilter`, and `comparisons[].dimensionFilter` are FilterExpression JSON objects (an object or a JSON string; a string is parsed into an object before the request) with the structure described on the runReport endpoint: exactly one of `filter`, `andGroup`, `orGroup`, or `notExpression`. See [Dimension filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters).\n- Ordering is set per pivot in `pivots[].orderBys`. The request has no top-level `orderBys`.\n- With `comparisons`, the `comparison` dimension must be in `dimensions` and in the `fieldNames` of one pivot. Unlike runReport, the API does not add it, and the request fails with a 400 error.\n\n## Paging\n\nPaging is per pivot: `pivotHeaders[].rowCount` is the total number of dimension value combinations of that pivot. Call again with `pivots[].offset` increased by `pivots[].limit` to get the next combinations.\n\n## Limitations\n\n- Row values are strings, as the API returns them. `metricHeaders[].type` gives each metric's data type.\n- Aggregates requested with `pivots[].metricAggregations` are returned in `aggregates`; the aggregation type of each row is shown by dimension values starting with `RESERVED_`.\n- The request is limited by the property's API quota. Set `returnPropertyQuota` to true to receive it in `propertyQuota`.\n",
		accounts: {
			'google-analytics-4': { scope: ['https://www.googleapis.com/auth/analytics.readonly'] },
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
				property: {
					type: 'string',
					description:
						'The numeric ID of the Google Analytics 4 property to report on, for example `123456789`, without the `properties/` prefix. Use the listAccountSummaries endpoint to find the IDs of the properties you can access. When empty, the Property ID from the connection is used.',
					pattern: '^[0-9]+$',
				},
				dimensions: {
					type: 'array',
					description:
						'The dimensions requested and displayed. See [API dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) or call the getMetadata endpoint for the dimension names available on the property.',
					items: {
						type: 'object',
						description: 'A dimension of the report.',
						properties: {
							name: {
								type: 'string',
								description:
									'The API name of the dimension, for example `country` or `date`. When `dimensionExpression` is set, this is any name you choose for the derived dimension; use the same name in filters and `orderBys`.',
							},
							dimensionExpression: {
								type: 'object',
								description:
									'Derives this dimension from other dimensions of the request. Set exactly one of `lowerCase`, `upperCase`, or `concatenate`.',
								properties: {
									lowerCase: {
										type: 'object',
										description: 'Converts a dimension value to lower case.',
										properties: {
											dimensionName: {
												type: 'string',
												description:
													'Name of a dimension. The name must refer back to a name in the `dimensions` field of the request.',
											},
										},
										required: [],
									},
									upperCase: {
										type: 'object',
										description: 'Converts a dimension value to upper case.',
										properties: {
											dimensionName: {
												type: 'string',
												description:
													'Name of a dimension. The name must refer back to a name in the `dimensions` field of the request.',
											},
										},
										required: [],
									},
									concatenate: {
										type: 'object',
										description:
											'Combines the values of several dimensions into a single dimension, for example `country, city`.',
										properties: {
											dimensionNames: {
												type: 'array',
												description:
													'Names of dimensions. The names must refer back to names in the `dimensions` field of the request.',
												items: {
													type: 'string',
													description:
														'Name of a dimension from the `dimensions` field of the request.',
												},
											},
											delimiter: {
												type: 'string',
												description:
													'The delimiter placed between dimension values, for example `|` or `, `. If a dimension value contains the delimiter, both are present in the response with no distinction.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
						required: ['name'],
					},
				},
				metrics: {
					type: 'array',
					description:
						'The metrics requested and displayed. See [API metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) or call the getMetadata endpoint for the metric names available on the property.',
					items: {
						type: 'object',
						description: 'A metric of the report.',
						properties: {
							name: {
								type: 'string',
								description:
									'The API name of the metric, for example `activeUsers` or `eventCount`. When `expression` is set, this is any name you choose for the derived metric; use the same name in filters and `orderBys`.',
							},
							expression: {
								type: 'string',
								description:
									'A mathematical expression for a derived metric, for example `eventCount/totalUsers`.',
							},
							invisible: {
								type: 'boolean',
								description:
									'If true, the metric does not produce a column in the response, but can still be used in `metricFilter`, `orderBys`, or a metric `expression`.',
							},
						},
						required: ['name'],
					},
				},
				dateRanges: {
					type: 'array',
					description:
						'Date ranges of data to read. If multiple date ranges are requested, each response row contains a zero-based date range index. Overlapping days are included in the rows of both date ranges. Leave empty in a cohort request (when `cohortSpec` is set).',
					items: {
						type: 'object',
						description: 'A contiguous set of days.',
						properties: {
							startDate: {
								type: 'string',
								description:
									"The inclusive start date in `YYYY-MM-DD` format, or a relative value: `today`, `yesterday`, or `NdaysAgo` (for example `7daysAgo`). Relative values use the property's reporting time zone. Cannot be after `endDate`.",
							},
							endDate: {
								type: 'string',
								description:
									"The inclusive end date in `YYYY-MM-DD` format, or a relative value: `today`, `yesterday`, or `NdaysAgo`. Relative values use the property's reporting time zone. Cannot be before `startDate`.",
							},
							name: {
								type: 'string',
								description:
									'A name for this date range. The `dateRange` dimension is valued to this name in the response. Cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero-based index: `date_range_0`, `date_range_1`, and so on.',
							},
						},
						required: ['startDate', 'endDate'],
					},
				},
				pivots: {
					type: 'array',
					description:
						"Describes how the dimensions are laid out in rows and columns. The `fieldNames` of all pivots together must be a subset of the request's `dimensions`, and no two pivots can share a dimension. A dimension is only visible if it appears in a pivot. When `comparisons` is set, add the `comparison` dimension to `dimensions` and to the `fieldNames` of one pivot.",
					items: {
						type: 'object',
						description: 'A pivot of the report.',
						properties: {
							fieldNames: {
								type: 'array',
								description:
									'Dimension names for the visible columns of this pivot. Including `dateRange` produces a date range column that shows which requested date range each row belongs to.',
								items: {
									type: 'string',
									description:
										'A dimension name from the `dimensions` field of the request, or `dateRange`.',
								},
							},
							orderBys: {
								type: 'array',
								description:
									"How the dimensions of this pivot are ordered. In the first pivot, they set the row and pivot header ordering; in later pivots, only the pivot header ordering. The dimensions used must be in this pivot's `fieldNames`.",
								items: {
									type: 'object',
									description:
										'One sort rule. Set exactly one of `metric`, `dimension`, or `pivot`.',
									properties: {
										metric: {
											type: 'object',
											description: "Sorts results by a metric's values.",
											properties: {
												metricName: {
													type: 'string',
													description:
														'A metric name in the request to order by.',
												},
											},
											required: [],
										},
										dimension: {
											type: 'object',
											description: "Sorts results by a dimension's values.",
											properties: {
												dimensionName: {
													type: 'string',
													description:
														'A dimension name in the request to order by.',
												},
												orderType: {
													type: 'string',
													description:
														'Controls the rule for dimension value ordering. `ALPHANUMERIC` sorts by Unicode code point ("2" < "A" < "X" < "b" < "z"). `CASE_INSENSITIVE_ALPHANUMERIC` sorts by lower-case Unicode code point ("2" < "A" < "b" < "X" < "z"). `NUMERIC` converts values to numbers before sorting ("25" < "100"); non-numeric values sort below all numeric values.',
													default: '',
													enum: [
														'',
														'ALPHANUMERIC',
														'CASE_INSENSITIVE_ALPHANUMERIC',
														'NUMERIC',
													],
												},
											},
											required: [],
										},
										pivot: {
											type: 'object',
											description:
												"Sorts results by a metric's values within a pivot column group.",
											properties: {
												metricName: {
													type: 'string',
													description:
														'Orders rows by this metric column. Must be a metric name from the request.',
												},
												pivotSelections: {
													type: 'array',
													description:
														'Dimension name and value pairs that select the pivot column. If multiple pivot selections are given, the sort uses the rows where all pairs match.',
													items: {
														type: 'object',
														description:
															'A dimension name and value pair.',
														properties: {
															dimensionName: {
																type: 'string',
																description:
																	'Must be a dimension name from the request.',
															},
															dimensionValue: {
																type: 'string',
																description:
																	'Order by only when the named dimension has this value.',
															},
														},
														required: [],
													},
												},
											},
											required: [],
										},
										desc: {
											type: 'boolean',
											description: 'If true, sorts in descending order.',
										},
									},
									required: [],
								},
							},
							metricAggregations: {
								type: 'string',
								description:
									'Aggregations of the metrics by the dimensions of this pivot, returned in `aggregates`.',
								default: '',
								enum: ['', 'TOTAL', 'MINIMUM', 'MAXIMUM', 'COUNT'],
							},
							offset: {
								type: 'number',
								description:
									'The zero-based index of the first dimension value combination to return in this pivot.',
							},
							limit: {
								type: 'number',
								description:
									'Required. The number of unique dimension value combinations to return in this pivot. A limit of 10,000 is common for a single pivot. The product of the limits of all pivots must not exceed 250,000.',
								minimum: 1,
								maximum: 250_000,
							},
						},
						required: ['fieldNames', 'limit'],
					},
				},
				dimensionFilter: {
					description:
						'Filters the rows by dimension values before aggregation, similar to an SQL WHERE clause. Metrics cannot be used in this filter. See [Dimension filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters). Pass a FilterExpression JSON object with exactly one of `filter`, `andGroup`, `orGroup`, or `notExpression`. `andGroup` and `orGroup` hold `expressions`, an array of FilterExpression objects; `notExpression` holds one FilterExpression. A `filter` has `fieldName` and exactly one of `stringFilter` (`matchType`: `EXACT`, `BEGINS_WITH`, `ENDS_WITH`, `CONTAINS`, `FULL_REGEXP`, `PARTIAL_REGEXP`; `value`; `caseSensitive`), `inListFilter` (`values`, `caseSensitive`), `numericFilter` (`operation`: `EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`; `value`), `betweenFilter` (`fromValue`, `toValue`), or `emptyFilter` (`{}`). Numeric values are objects with `int64Value` or `doubleValue`. Example: `{"filter": {"fieldName": "country", "stringFilter": {"matchType": "EXACT", "value": "France"}}}`.',
				},
				metricFilter: {
					description:
						'Filters the rows by metric values after aggregation, similar to an SQL HAVING clause. Dimensions cannot be used in this filter. Pass a FilterExpression JSON object with exactly one of `filter`, `andGroup`, `orGroup`, or `notExpression`. `andGroup` and `orGroup` hold `expressions`, an array of FilterExpression objects; `notExpression` holds one FilterExpression. A `filter` has `fieldName` and exactly one of `stringFilter` (`matchType`: `EXACT`, `BEGINS_WITH`, `ENDS_WITH`, `CONTAINS`, `FULL_REGEXP`, `PARTIAL_REGEXP`; `value`; `caseSensitive`), `inListFilter` (`values`, `caseSensitive`), `numericFilter` (`operation`: `EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`; `value`), `betweenFilter` (`fromValue`, `toValue`), or `emptyFilter` (`{}`). Numeric values are objects with `int64Value` or `doubleValue`. Example: `{"filter": {"fieldName": "activeUsers", "numericFilter": {"operation": "GREATER_THAN", "value": {"int64Value": "100"}}}}`.',
				},
				currencyCode: {
					type: 'string',
					description:
						"A currency code in ISO 4217 format, such as `AED`, `USD`, or `JPY`. If empty, the report uses the property's default currency.",
					pattern: '^[A-Z]{3}$',
				},
				cohortSpec: {
					type: 'object',
					description:
						'Cohort group of the request. When set, the `cohort` dimension must be in `dimensions` and `dateRanges` must be empty.',
					properties: {
						cohorts: {
							type: 'array',
							description:
								'Selection criteria that group users into cohorts. Most cohort reports define a single cohort. Required when `cohortSpec` is set.',
							items: {
								type: 'object',
								description: 'A cohort selection criterion.',
								properties: {
									name: {
										type: 'string',
										description:
											'A name for this cohort. The `cohort` dimension is valued to this name in the response. Cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named `cohort_0`, `cohort_1`, and so on.',
									},
									dimension: {
										type: 'string',
										description:
											'Dimension used by the cohort. Required; only `firstSessionDate` is supported.',
										default: '',
										enum: ['', 'firstSessionDate'],
									},
									dateRange: {
										type: 'object',
										description:
											'Selects users whose first touch date is in this range. Required. Align it with the cohort granularity: a single day for `DAILY`, Sunday to Saturday for `WEEKLY`, the first to the last day of a month for `MONTHLY`.',
										properties: {
											startDate: {
												type: 'string',
												description:
													'The inclusive start date in `YYYY-MM-DD` format. Relative values such as `today`, `yesterday`, or `NdaysAgo` are not accepted in a cohort date range. Cannot be after `endDate`.',
											},
											endDate: {
												type: 'string',
												description:
													'The inclusive end date in `YYYY-MM-DD` format. Relative values such as `today`, `yesterday`, or `NdaysAgo` are not accepted in a cohort date range. Cannot be before `startDate`.',
											},
											name: {
												type: 'string',
												description:
													'A name for this date range. The `dateRange` dimension is valued to this name in the response. Cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero-based index: `date_range_0`, `date_range_1`, and so on.',
											},
										},
										required: ['startDate', 'endDate'],
									},
								},
								required: [],
							},
						},
						cohortsRange: {
							type: 'object',
							description:
								'The extended reporting date range the cohorts are followed over. Required when `cohortSpec` is set.',
							properties: {
								granularity: {
									type: 'string',
									description:
										'Required. How `startOffset` and `endOffset` are interpreted: days (`DAILY`), weeks (`WEEKLY`), or 30-day months (`MONTHLY`).',
									default: '',
									enum: ['', 'DAILY', 'WEEKLY', 'MONTHLY'],
								},
								startOffset: {
									type: 'number',
									description:
										'The start of the extended reporting date range, in `granularity` units after the cohort start date. Commonly `0`.',
								},
								endOffset: {
									type: 'number',
									description:
										'Required. The end of the extended reporting date range, in `granularity` units after the cohort end date. Commonly 5 to 10.',
								},
							},
							required: [],
						},
						cohortReportSettings: {
							type: 'object',
							description: 'Optional settings for a cohort report.',
							properties: {
								accumulate: {
									type: 'boolean',
									description:
										'If true, accumulates the result from the first touch day to the end day.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				keepEmptyRows: {
					type: 'boolean',
					description:
						'If true, rows where all metrics equal 0 are returned, unless a filter removes them. If false or empty, those rows are not returned. Only data the property recorded can appear: an event the property never logged has no row.',
				},
				returnPropertyQuota: {
					type: 'boolean',
					description:
						'If true, the response includes `propertyQuota`, the current quota state of the property.',
				},
				comparisons: {
					type: 'array',
					description:
						'Comparisons to request and display. Each comparison produces separate rows, identified by the `comparison` dimension. In a pivot report, the `comparison` dimension must be in `dimensions` and in the `fieldNames` of one pivot, otherwise the request fails. Set either `comparison` or `dimensionFilter` in each item.',
					items: {
						type: 'object',
						description: 'A comparison.',
						properties: {
							name: {
								type: 'string',
								description:
									'Identifies this comparison in the response. If empty, the display name of the saved comparison is used.',
							},
							comparison: {
								type: 'string',
								description:
									'The resource name of a saved comparison, for example `comparisons/1234`. The getMetadata endpoint lists them in `comparisons`.',
							},
							dimensionFilter: {
								description:
									"A basic comparison as a FilterExpression JSON object, with the same structure as the request's `dimensionFilter`.",
							},
						},
						required: [],
					},
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				pivotHeaders: {
					type: 'array',
					description:
						'Summarizes the columns and rows created by a pivot. Each pivot in the request produces one header in the response.',
					items: {
						type: 'object',
						description: "Dimensions' values in a single pivot.",
						properties: {
							rowCount: {
								type: 'number',
								description:
									"The cardinality of the pivot. The total number of rows for this pivot's fields regardless of how the parameters `offset` and `limit` are specified in the request.",
							},
							pivotDimensionHeaders: {
								type: 'array',
								description:
									'The size is the same as the cardinality of the corresponding dimension combinations.',
								items: {
									type: 'object',
									description:
										'Summarizes dimension values from a row for this pivot.',
									properties: {
										dimensionValues: {
											type: 'array',
											description:
												'Values of multiple dimensions in a pivot.',
											items: {
												type: 'object',
												description: 'The value of a dimension.',
												properties: {
													value: {
														type: 'string',
														description:
															'Value as a string if the dimension type is a string.',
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
				dimensionHeaders: {
					type: 'array',
					description:
						'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
					items: {
						type: 'object',
						description: 'Describes a dimension column in the report.',
						properties: {
							name: { type: 'string', description: "The dimension's name." },
						},
						required: [],
					},
				},
				metricHeaders: {
					type: 'array',
					description:
						'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
					items: {
						type: 'object',
						description: 'Describes a metric column in the report.',
						properties: {
							name: { type: 'string', description: "The metric's name." },
							type: {
								type: 'string',
								description:
									"The metric's data type. Possible values: `TYPE_INTEGER`, `TYPE_FLOAT`, `TYPE_SECONDS`, `TYPE_MILLISECONDS`, `TYPE_MINUTES`, `TYPE_HOURS`, `TYPE_STANDARD`, `TYPE_CURRENCY`, `TYPE_FEET`, `TYPE_MILES`, `TYPE_METERS`, `TYPE_KILOMETERS`.",
							},
						},
						required: [],
					},
				},
				rows: {
					type: 'array',
					description:
						'Rows of dimension value combinations and metric values in the report.',
					items: {
						type: 'object',
						description: 'Report data for each row.',
						properties: {
							dimensionValues: {
								type: 'array',
								description:
									'List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.',
								items: {
									type: 'object',
									description: 'The value of a dimension.',
									properties: {
										value: {
											type: 'string',
											description:
												'Value as a string if the dimension type is a string.',
										},
									},
									required: [],
								},
							},
							metricValues: {
								type: 'array',
								description: 'List of requested visible metric values.',
								items: {
									type: 'object',
									description: 'The value of a metric.',
									properties: {
										value: {
											type: 'string',
											description:
												'Measurement value. See MetricHeader for type.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				aggregates: {
					type: 'array',
					description:
						'Aggregation of metric values. Can be totals, minimums, or maximums. The returned aggregations are controlled by the `metricAggregations` in the pivot. The type of aggregation returned in each row is shown by the `dimensionValues` which are set to "RESERVED_".',
					items: {
						type: 'object',
						description: 'Report data for each row.',
						properties: {
							dimensionValues: {
								type: 'array',
								description:
									'List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.',
								items: {
									type: 'object',
									description: 'The value of a dimension.',
									properties: {
										value: {
											type: 'string',
											description:
												'Value as a string if the dimension type is a string.',
										},
									},
									required: [],
								},
							},
							metricValues: {
								type: 'array',
								description: 'List of requested visible metric values.',
								items: {
									type: 'object',
									description: 'The value of a metric.',
									properties: {
										value: {
											type: 'string',
											description:
												'Measurement value. See MetricHeader for type.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				metadata: {
					type: 'object',
					description: 'Metadata for the report.',
					properties: {
						schemaRestrictionResponse: {
							type: 'object',
							description:
								'Describes the schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
							properties: {
								activeMetricRestrictions: {
									type: 'array',
									description:
										"All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.",
									items: {
										type: 'object',
										description:
											'A metric actively restricted in creating the report.',
										properties: {
											restrictedMetricTypes: {
												type: 'array',
												description:
													"The reason for this metric's restriction. Possible values: `COST_DATA`, `REVENUE_DATA`.",
												items: {
													type: 'string',
													description:
														'One entry of `restrictedMetricTypes`.',
												},
											},
											metricName: {
												type: 'string',
												description: 'The name of the restricted metric.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						emptyReason: {
							type: 'string',
							description:
								'If empty reason is specified, the report is empty for this reason.',
						},
						currencyCode: {
							type: 'string',
							description:
								"The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If `currencyCode` was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property's current `currencyCode`.",
						},
						samplingMetadatas: {
							type: 'array',
							description:
								'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.',
							items: {
								type: 'object',
								description:
									'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report.',
								properties: {
									samplingSpaceSize: {
										type: 'string',
										description:
											"The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`. Returned as a string.",
									},
									samplesReadCount: {
										type: 'string',
										description:
											"The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report. Returned as a string.",
									},
								},
								required: [],
							},
						},
						dataLossFromOtherRow: {
							type: 'boolean',
							description:
								'If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report.',
						},
						subjectToThresholding: {
							type: 'boolean',
							description:
								'If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).',
						},
						dataTruncationReasons: {
							type: 'array',
							description: 'If set, indicate there is data truncation in the report.',
							items: {
								type: 'object',
								description:
									'Describes a reason for data truncation in the report.',
								properties: {
									dataTruncationDate: {
										type: 'string',
										description:
											'The data truncation date in the format YYYY-MM-DD. Indicates data before this date is truncated.',
									},
									dataTruncationType: {
										type: 'string',
										description:
											'The type of data truncation. Possible values: `DATA_TRUNCATION_TYPE_RULES_BASED_MODELS`, `DATA_TRUNCATION_TYPE_DATA_DRIVEN_ATTRIBUTION`, `DATA_TRUNCATION_TYPE_DV360`, `DATA_TRUNCATION_TYPE_CM360`, `DATA_TRUNCATION_TYPE_ITEM_SCOPED_ECOMMERCE_METRICS`, `DATA_TRUNCATION_TYPE_EVENT_SCOPED_ECOMMERCE_METRICS`, `DATA_TRUNCATION_TYPE_DATE_RANGE`, `DATA_TRUNCATION_TYPE_PROPERTY`, `DATA_TRUNCATION_TYPE_CONVERSIONS`, `DATA_TRUNCATION_TYPE_GOOGLE_ADS`.',
									},
									dataTruncationMessage: {
										type: 'string',
										description:
											'A descriptive message explaining the data truncation.',
									},
									dataTruncationDateRanges: {
										type: 'array',
										description: 'The truncated date ranges.',
										items: {
											type: 'object',
											description:
												'Define the truncated date range from `startDate` to `endDate`.',
											properties: {
												startDate: {
													type: 'string',
													description:
														'The start date in the format YYYY-MM-DD (inclusive).',
												},
												endDate: {
													type: 'string',
													description:
														'The end date in the format YYYY-MM-DD (inclusive).',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						timeZone: {
							type: 'string',
							description:
								'The property\'s current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
						},
					},
					required: [],
				},
				propertyQuota: {
					type: 'object',
					description:
						"This Google Analytics property's quota state including this request.",
					properties: {
						tokensPerProjectPerHour: {
							type: 'object',
							description:
								'Analytics Properties can use up to 35% of their tokens per project per hour. This amounts to standard Analytics Properties can use up to 14,000 tokens per project per hour, and Analytics 360 Properties can use 140,000 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						tokensPerDay: {
							type: 'object',
							description:
								'Standard Analytics Properties can use up to 200,000 tokens per day; Analytics 360 Properties can use 2,000,000 tokens per day. Most requests consume fewer than 10 tokens.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						tokensPerHour: {
							type: 'object',
							description:
								'Standard Analytics Properties can use up to 40,000 tokens per hour; Analytics 360 Properties can use 400,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						serverErrorsPerProjectPerHour: {
							type: 'object',
							description:
								'Standard Analytics Properties and cloud project pairs can have up to 10 server errors per hour; Analytics 360 Properties and cloud project pairs can have up to 50 server errors per hour.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						potentiallyThresholdedRequestsPerHour: {
							type: 'object',
							description:
								'Analytics Properties can send up to 120 requests with potentially thresholded dimensions per hour. In a batch request, each report request is individually counted for this quota if the request contains potentially thresholded dimensions.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						concurrentRequests: {
							type: 'object',
							description:
								'Standard Analytics Properties can send up to 10 concurrent requests; Analytics 360 Properties can use up to 50 concurrent requests.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				kind: {
					type: 'string',
					description:
						'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runPivotReport". Useful to distinguish between response types in JSON.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'google-analytics-4',
		appVersion: 1,
		endpointName: 'runReport',
		label: 'Run a report',
		description: 'Returns a customized report of Google Analytics 4 event data.',
		context:
			'---\nname: runReport\ndescription: Returns a customized report of Google Analytics 4 event data.\n---\n\nWraps the Google Analytics Data API [properties.runReport](https://developers.google.com/analytics/devguides/reporting/data/v1/rest/v1beta/properties/runReport) call: `POST /v1beta/properties/{property}:runReport`. The report rows are dimension and metric values for the requested date ranges.\n\n## Inputs\n\n- `property` is the numeric property ID. When empty, the Property ID stored in the connection is used. Call listAccountSummaries to find property IDs.\n- Dimension and metric names are API names (`country`, `activeUsers`), not the names shown in the Google Analytics UI. Call getMetadata with the property ID to list the names available on the property, including custom dimensions and metrics.\n- `dateRanges` accept `YYYY-MM-DD` dates and the relative values `today`, `yesterday`, and `NdaysAgo`. Leave `dateRanges` empty when `cohortSpec` is set; each cohort then carries its own `dateRange`, and the `cohort` dimension must be requested.\n- `dimensionFilter`, `metricFilter`, and `comparisons[].dimensionFilter` are FilterExpression JSON objects passed to the API as they are. They are recursive, so they are typed as free-form JSON. Each one can be an object or a JSON string; a string is parsed into an object before the request. Shape:\n\n```json\n{\n    "andGroup": {\n        "expressions": [\n            { "filter": { "fieldName": "country", "stringFilter": { "matchType": "EXACT", "value": "France" } } },\n            { "notExpression": { "filter": { "fieldName": "city", "emptyFilter": {} } } }\n        ]\n    }\n}\n```\n\n  A `filter` takes exactly one of `stringFilter`, `inListFilter`, `numericFilter`, `betweenFilter`, or `emptyFilter`. Numeric values are `{ "int64Value": "100" }` or `{ "doubleValue": 1.5 }`. See [Dimension filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters).\n- Each `orderBys` item sets exactly one of `metric`, `dimension`, or `pivot`.\n- `metricAggregations` offers `TOTAL`, `MINIMUM`, and `MAXIMUM`. The API rejects `COUNT` in this request with a 400 error, although its reference lists the value; `COUNT` works only in runPivotReport.\n\n## Paging\n\nA single request returns one page of rows. `rowCount` in the response is the total number of rows. To get the next page, call again with the same inputs and `offset` set to the previous `offset` plus `limit`, until `offset` reaches `rowCount`.\n\n## Limitations\n\n- The response is returned as the API sends it: every row value (`dimensionValues[].value`, `metricValues[].value`) is a string, and `metricHeaders[].type` gives the metric\'s data type.\n- The request is limited by the property\'s API quota. Set `returnPropertyQuota` to true to receive the remaining quota in `propertyQuota`.\n- Reports can be sampled or thresholded. Check `metadata.samplingMetadatas` and `metadata.subjectToThresholding`.\n',
		accounts: {
			'google-analytics-4': { scope: ['https://www.googleapis.com/auth/analytics.readonly'] },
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
				property: {
					type: 'string',
					description:
						'The numeric ID of the Google Analytics 4 property to report on, for example `123456789`, without the `properties/` prefix. Use the listAccountSummaries endpoint to find the IDs of the properties you can access. When empty, the Property ID from the connection is used.',
					pattern: '^[0-9]+$',
				},
				dimensions: {
					type: 'array',
					description:
						'The dimensions requested and displayed. See [API dimensions](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#dimensions) or call the getMetadata endpoint for the dimension names available on the property.',
					items: {
						type: 'object',
						description: 'A dimension of the report.',
						properties: {
							name: {
								type: 'string',
								description:
									'The API name of the dimension, for example `country` or `date`. When `dimensionExpression` is set, this is any name you choose for the derived dimension; use the same name in filters and `orderBys`.',
							},
							dimensionExpression: {
								type: 'object',
								description:
									'Derives this dimension from other dimensions of the request. Set exactly one of `lowerCase`, `upperCase`, or `concatenate`.',
								properties: {
									lowerCase: {
										type: 'object',
										description: 'Converts a dimension value to lower case.',
										properties: {
											dimensionName: {
												type: 'string',
												description:
													'Name of a dimension. The name must refer back to a name in the `dimensions` field of the request.',
											},
										},
										required: [],
									},
									upperCase: {
										type: 'object',
										description: 'Converts a dimension value to upper case.',
										properties: {
											dimensionName: {
												type: 'string',
												description:
													'Name of a dimension. The name must refer back to a name in the `dimensions` field of the request.',
											},
										},
										required: [],
									},
									concatenate: {
										type: 'object',
										description:
											'Combines the values of several dimensions into a single dimension, for example `country, city`.',
										properties: {
											dimensionNames: {
												type: 'array',
												description:
													'Names of dimensions. The names must refer back to names in the `dimensions` field of the request.',
												items: {
													type: 'string',
													description:
														'Name of a dimension from the `dimensions` field of the request.',
												},
											},
											delimiter: {
												type: 'string',
												description:
													'The delimiter placed between dimension values, for example `|` or `, `. If a dimension value contains the delimiter, both are present in the response with no distinction.',
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
						required: ['name'],
					},
				},
				metrics: {
					type: 'array',
					description:
						'The metrics requested and displayed. See [API metrics](https://developers.google.com/analytics/devguides/reporting/data/v1/api-schema#metrics) or call the getMetadata endpoint for the metric names available on the property.',
					items: {
						type: 'object',
						description: 'A metric of the report.',
						properties: {
							name: {
								type: 'string',
								description:
									'The API name of the metric, for example `activeUsers` or `eventCount`. When `expression` is set, this is any name you choose for the derived metric; use the same name in filters and `orderBys`.',
							},
							expression: {
								type: 'string',
								description:
									'A mathematical expression for a derived metric, for example `eventCount/totalUsers`.',
							},
							invisible: {
								type: 'boolean',
								description:
									'If true, the metric does not produce a column in the response, but can still be used in `metricFilter`, `orderBys`, or a metric `expression`.',
							},
						},
						required: ['name'],
					},
				},
				dateRanges: {
					type: 'array',
					description:
						'Date ranges of data to read. If multiple date ranges are requested, each response row contains a zero-based date range index. Overlapping days are included in the rows of both date ranges. Leave empty in a cohort request (when `cohortSpec` is set).',
					items: {
						type: 'object',
						description: 'A contiguous set of days.',
						properties: {
							startDate: {
								type: 'string',
								description:
									"The inclusive start date in `YYYY-MM-DD` format, or a relative value: `today`, `yesterday`, or `NdaysAgo` (for example `7daysAgo`). Relative values use the property's reporting time zone. Cannot be after `endDate`.",
							},
							endDate: {
								type: 'string',
								description:
									"The inclusive end date in `YYYY-MM-DD` format, or a relative value: `today`, `yesterday`, or `NdaysAgo`. Relative values use the property's reporting time zone. Cannot be before `startDate`.",
							},
							name: {
								type: 'string',
								description:
									'A name for this date range. The `dateRange` dimension is valued to this name in the response. Cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero-based index: `date_range_0`, `date_range_1`, and so on.',
							},
						},
						required: ['startDate', 'endDate'],
					},
				},
				dimensionFilter: {
					description:
						'Filters the rows by dimension values before aggregation, similar to an SQL WHERE clause. Metrics cannot be used in this filter. See [Dimension filters](https://developers.google.com/analytics/devguides/reporting/data/v1/basics#dimension_filters). Pass a FilterExpression JSON object with exactly one of `filter`, `andGroup`, `orGroup`, or `notExpression`. `andGroup` and `orGroup` hold `expressions`, an array of FilterExpression objects; `notExpression` holds one FilterExpression. A `filter` has `fieldName` and exactly one of `stringFilter` (`matchType`: `EXACT`, `BEGINS_WITH`, `ENDS_WITH`, `CONTAINS`, `FULL_REGEXP`, `PARTIAL_REGEXP`; `value`; `caseSensitive`), `inListFilter` (`values`, `caseSensitive`), `numericFilter` (`operation`: `EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`; `value`), `betweenFilter` (`fromValue`, `toValue`), or `emptyFilter` (`{}`). Numeric values are objects with `int64Value` or `doubleValue`. Example: `{"filter": {"fieldName": "country", "stringFilter": {"matchType": "EXACT", "value": "France"}}}`.',
				},
				metricFilter: {
					description:
						'Filters the rows by metric values after aggregation, similar to an SQL HAVING clause. Dimensions cannot be used in this filter. Pass a FilterExpression JSON object with exactly one of `filter`, `andGroup`, `orGroup`, or `notExpression`. `andGroup` and `orGroup` hold `expressions`, an array of FilterExpression objects; `notExpression` holds one FilterExpression. A `filter` has `fieldName` and exactly one of `stringFilter` (`matchType`: `EXACT`, `BEGINS_WITH`, `ENDS_WITH`, `CONTAINS`, `FULL_REGEXP`, `PARTIAL_REGEXP`; `value`; `caseSensitive`), `inListFilter` (`values`, `caseSensitive`), `numericFilter` (`operation`: `EQUAL`, `LESS_THAN`, `LESS_THAN_OR_EQUAL`, `GREATER_THAN`, `GREATER_THAN_OR_EQUAL`; `value`), `betweenFilter` (`fromValue`, `toValue`), or `emptyFilter` (`{}`). Numeric values are objects with `int64Value` or `doubleValue`. Example: `{"filter": {"fieldName": "activeUsers", "numericFilter": {"operation": "GREATER_THAN", "value": {"int64Value": "100"}}}}`.',
				},
				metricAggregations: {
					type: 'string',
					description:
						'Aggregations of the metrics to compute. The requested aggregates are returned in `totals`, `minimums`, and `maximums`, in rows whose dimension values are set to `RESERVED_(MetricAggregation)`. Requests with both comparisons and multiple date ranges are aggregated by date range.',
					default: '',
					enum: ['', 'TOTAL', 'MINIMUM', 'MAXIMUM'],
				},
				currencyCode: {
					type: 'string',
					description:
						"A currency code in ISO 4217 format, such as `AED`, `USD`, or `JPY`. If empty, the report uses the property's default currency.",
					pattern: '^[A-Z]{3}$',
				},
				cohortSpec: {
					type: 'object',
					description:
						'Cohort group of the request. When set, the `cohort` dimension must be in `dimensions` and `dateRanges` must be empty.',
					properties: {
						cohorts: {
							type: 'array',
							description:
								'Selection criteria that group users into cohorts. Most cohort reports define a single cohort. Required when `cohortSpec` is set.',
							items: {
								type: 'object',
								description: 'A cohort selection criterion.',
								properties: {
									name: {
										type: 'string',
										description:
											'A name for this cohort. The `cohort` dimension is valued to this name in the response. Cannot begin with `cohort_` or `RESERVED_`. If not set, cohorts are named `cohort_0`, `cohort_1`, and so on.',
									},
									dimension: {
										type: 'string',
										description:
											'Dimension used by the cohort. Required; only `firstSessionDate` is supported.',
										default: '',
										enum: ['', 'firstSessionDate'],
									},
									dateRange: {
										type: 'object',
										description:
											'Selects users whose first touch date is in this range. Required. Align it with the cohort granularity: a single day for `DAILY`, Sunday to Saturday for `WEEKLY`, the first to the last day of a month for `MONTHLY`.',
										properties: {
											startDate: {
												type: 'string',
												description:
													'The inclusive start date in `YYYY-MM-DD` format. Relative values such as `today`, `yesterday`, or `NdaysAgo` are not accepted in a cohort date range. Cannot be after `endDate`.',
											},
											endDate: {
												type: 'string',
												description:
													'The inclusive end date in `YYYY-MM-DD` format. Relative values such as `today`, `yesterday`, or `NdaysAgo` are not accepted in a cohort date range. Cannot be before `startDate`.',
											},
											name: {
												type: 'string',
												description:
													'A name for this date range. The `dateRange` dimension is valued to this name in the response. Cannot begin with `date_range_` or `RESERVED_`. If not set, date ranges are named by their zero-based index: `date_range_0`, `date_range_1`, and so on.',
											},
										},
										required: ['startDate', 'endDate'],
									},
								},
								required: [],
							},
						},
						cohortsRange: {
							type: 'object',
							description:
								'The extended reporting date range the cohorts are followed over. Required when `cohortSpec` is set.',
							properties: {
								granularity: {
									type: 'string',
									description:
										'Required. How `startOffset` and `endOffset` are interpreted: days (`DAILY`), weeks (`WEEKLY`), or 30-day months (`MONTHLY`).',
									default: '',
									enum: ['', 'DAILY', 'WEEKLY', 'MONTHLY'],
								},
								startOffset: {
									type: 'number',
									description:
										'The start of the extended reporting date range, in `granularity` units after the cohort start date. Commonly `0`.',
								},
								endOffset: {
									type: 'number',
									description:
										'Required. The end of the extended reporting date range, in `granularity` units after the cohort end date. Commonly 5 to 10.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				keepEmptyRows: {
					type: 'boolean',
					description:
						'If true, rows where all metrics equal 0 are returned, unless a filter removes them. If false or empty, those rows are not returned. Only data the property recorded can appear: an event the property never logged has no row.',
				},
				returnPropertyQuota: {
					type: 'boolean',
					description:
						'If true, the response includes `propertyQuota`, the current quota state of the property.',
				},
				comparisons: {
					type: 'array',
					description:
						'Comparisons to request and display. Each comparison produces separate rows, identified by the `comparison` dimension. Set either `comparison` or `dimensionFilter` in each item.',
					items: {
						type: 'object',
						description: 'A comparison.',
						properties: {
							name: {
								type: 'string',
								description:
									'Identifies this comparison in the response. If empty, the display name of the saved comparison is used.',
							},
							comparison: {
								type: 'string',
								description:
									'The resource name of a saved comparison, for example `comparisons/1234`. The getMetadata endpoint lists them in `comparisons`.',
							},
							dimensionFilter: {
								description:
									"A basic comparison as a FilterExpression JSON object, with the same structure as the request's `dimensionFilter`.",
							},
						},
						required: [],
					},
				},
				orderBys: {
					type: 'array',
					description:
						'How the rows are ordered in the response. In requests with both comparisons and multiple date ranges, ordering is applied on the comparisons.',
					items: {
						type: 'object',
						description:
							'One sort rule. Set exactly one of `metric`, `dimension`, or `pivot`.',
						properties: {
							metric: {
								type: 'object',
								description: "Sorts results by a metric's values.",
								properties: {
									metricName: {
										type: 'string',
										description: 'A metric name in the request to order by.',
									},
								},
								required: [],
							},
							dimension: {
								type: 'object',
								description: "Sorts results by a dimension's values.",
								properties: {
									dimensionName: {
										type: 'string',
										description: 'A dimension name in the request to order by.',
									},
									orderType: {
										type: 'string',
										description:
											'Controls the rule for dimension value ordering. `ALPHANUMERIC` sorts by Unicode code point ("2" < "A" < "X" < "b" < "z"). `CASE_INSENSITIVE_ALPHANUMERIC` sorts by lower-case Unicode code point ("2" < "A" < "b" < "X" < "z"). `NUMERIC` converts values to numbers before sorting ("25" < "100"); non-numeric values sort below all numeric values.',
										default: '',
										enum: [
											'',
											'ALPHANUMERIC',
											'CASE_INSENSITIVE_ALPHANUMERIC',
											'NUMERIC',
										],
									},
								},
								required: [],
							},
							pivot: {
								type: 'object',
								description:
									"Sorts results by a metric's values within a pivot column group.",
								properties: {
									metricName: {
										type: 'string',
										description:
											'Orders rows by this metric column. Must be a metric name from the request.',
									},
									pivotSelections: {
										type: 'array',
										description:
											'Dimension name and value pairs that select the pivot column. If multiple pivot selections are given, the sort uses the rows where all pairs match.',
										items: {
											type: 'object',
											description: 'A dimension name and value pair.',
											properties: {
												dimensionName: {
													type: 'string',
													description:
														'Must be a dimension name from the request.',
												},
												dimensionValue: {
													type: 'string',
													description:
														'Order by only when the named dimension has this value.',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
							desc: {
								type: 'boolean',
								description: 'If true, sorts in descending order.',
							},
						},
						required: [],
					},
				},
				offset: {
					type: 'number',
					description:
						'The zero-based row index of the first row to return. To get the next page, set `offset` to the previous `offset` plus `limit`, while it is lower than `rowCount` in the response.',
				},
				limit: {
					type: 'number',
					description:
						'The number of rows to return. If empty, 10,000 rows are returned. The API returns at most 250,000 rows per request, and fewer rows when there are not as many dimension value combinations.',
					minimum: 1,
					maximum: 250_000,
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				dimensionHeaders: {
					type: 'array',
					description:
						'Describes dimension columns. The number of DimensionHeaders and ordering of DimensionHeaders matches the dimensions present in rows.',
					items: {
						type: 'object',
						description: 'Describes a dimension column in the report.',
						properties: {
							name: { type: 'string', description: "The dimension's name." },
						},
						required: [],
					},
				},
				metricHeaders: {
					type: 'array',
					description:
						'Describes metric columns. The number of MetricHeaders and ordering of MetricHeaders matches the metrics present in rows.',
					items: {
						type: 'object',
						description: 'Describes a metric column in the report.',
						properties: {
							name: { type: 'string', description: "The metric's name." },
							type: {
								type: 'string',
								description:
									"The metric's data type. Possible values: `TYPE_INTEGER`, `TYPE_FLOAT`, `TYPE_SECONDS`, `TYPE_MILLISECONDS`, `TYPE_MINUTES`, `TYPE_HOURS`, `TYPE_STANDARD`, `TYPE_CURRENCY`, `TYPE_FEET`, `TYPE_MILES`, `TYPE_METERS`, `TYPE_KILOMETERS`.",
							},
						},
						required: [],
					},
				},
				rows: {
					type: 'array',
					description:
						'Rows of dimension value combinations and metric values in the report.',
					items: {
						type: 'object',
						description: 'Report data for each row.',
						properties: {
							dimensionValues: {
								type: 'array',
								description:
									'List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.',
								items: {
									type: 'object',
									description: 'The value of a dimension.',
									properties: {
										value: {
											type: 'string',
											description:
												'Value as a string if the dimension type is a string.',
										},
									},
									required: [],
								},
							},
							metricValues: {
								type: 'array',
								description: 'List of requested visible metric values.',
								items: {
									type: 'object',
									description: 'The value of a metric.',
									properties: {
										value: {
											type: 'string',
											description:
												'Measurement value. See MetricHeader for type.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				totals: {
					type: 'array',
					description: 'If requested, the totaled values of metrics.',
					items: {
						type: 'object',
						description: 'Report data for each row.',
						properties: {
							dimensionValues: {
								type: 'array',
								description:
									'List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.',
								items: {
									type: 'object',
									description: 'The value of a dimension.',
									properties: {
										value: {
											type: 'string',
											description:
												'Value as a string if the dimension type is a string.',
										},
									},
									required: [],
								},
							},
							metricValues: {
								type: 'array',
								description: 'List of requested visible metric values.',
								items: {
									type: 'object',
									description: 'The value of a metric.',
									properties: {
										value: {
											type: 'string',
											description:
												'Measurement value. See MetricHeader for type.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				maximums: {
					type: 'array',
					description: 'If requested, the maximum values of metrics.',
					items: {
						type: 'object',
						description: 'Report data for each row.',
						properties: {
							dimensionValues: {
								type: 'array',
								description:
									'List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.',
								items: {
									type: 'object',
									description: 'The value of a dimension.',
									properties: {
										value: {
											type: 'string',
											description:
												'Value as a string if the dimension type is a string.',
										},
									},
									required: [],
								},
							},
							metricValues: {
								type: 'array',
								description: 'List of requested visible metric values.',
								items: {
									type: 'object',
									description: 'The value of a metric.',
									properties: {
										value: {
											type: 'string',
											description:
												'Measurement value. See MetricHeader for type.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				minimums: {
					type: 'array',
					description: 'If requested, the minimum values of metrics.',
					items: {
						type: 'object',
						description: 'Report data for each row.',
						properties: {
							dimensionValues: {
								type: 'array',
								description:
									'List of requested dimension values. In a PivotReport, `dimensionValues` are only listed for dimensions included in a pivot.',
								items: {
									type: 'object',
									description: 'The value of a dimension.',
									properties: {
										value: {
											type: 'string',
											description:
												'Value as a string if the dimension type is a string.',
										},
									},
									required: [],
								},
							},
							metricValues: {
								type: 'array',
								description: 'List of requested visible metric values.',
								items: {
									type: 'object',
									description: 'The value of a metric.',
									properties: {
										value: {
											type: 'string',
											description:
												'Measurement value. See MetricHeader for type.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				rowCount: {
					type: 'number',
					description:
						'The total number of rows in the query result. `rowCount` is independent of the number of rows returned in the response, the `limit` request parameter, and the `offset` request parameter. For example if a query returns 175 rows and includes `limit` of 50 in the API request, the response will contain `rowCount` of 175 but only 50 rows.',
				},
				metadata: {
					type: 'object',
					description: 'Metadata for the report.',
					properties: {
						schemaRestrictionResponse: {
							type: 'object',
							description:
								'Describes the schema restrictions actively enforced in creating this report. To learn more, see [Access and data-restriction management](https://support.google.com/analytics/answer/10851388).',
							properties: {
								activeMetricRestrictions: {
									type: 'array',
									description:
										"All restrictions actively enforced in creating the report. For example, `purchaseRevenue` always has the restriction type `REVENUE_DATA`. However, this active response restriction is only populated if the user's custom role disallows access to `REVENUE_DATA`.",
									items: {
										type: 'object',
										description:
											'A metric actively restricted in creating the report.',
										properties: {
											restrictedMetricTypes: {
												type: 'array',
												description:
													"The reason for this metric's restriction. Possible values: `COST_DATA`, `REVENUE_DATA`.",
												items: {
													type: 'string',
													description:
														'One entry of `restrictedMetricTypes`.',
												},
											},
											metricName: {
												type: 'string',
												description: 'The name of the restricted metric.',
											},
										},
										required: [],
									},
								},
							},
							required: [],
						},
						emptyReason: {
							type: 'string',
							description:
								'If empty reason is specified, the report is empty for this reason.',
						},
						currencyCode: {
							type: 'string',
							description:
								"The currency code used in this report. Intended to be used in formatting currency metrics like `purchaseRevenue` for visualization. If `currencyCode` was specified in the request, this response parameter will echo the request parameter; otherwise, this response parameter is the property's current `currencyCode`.",
						},
						samplingMetadatas: {
							type: 'array',
							description:
								'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report. One `samplingMetadatas` is populated for each date range. Each `samplingMetadatas` corresponds to a date range in order that date ranges were specified in the request. However if the results are not sampled, this field will not be defined.',
							items: {
								type: 'object',
								description:
									'If this report results is [sampled](https://support.google.com/analytics/answer/13331292), this describes the percentage of events used in this report.',
								properties: {
									samplingSpaceSize: {
										type: 'string',
										description:
											"The total number of events present in this property's data that could have been analyzed in this report for a date range. Sampling uncovers the meaningful information about the larger data set, and this is the size of the larger data set. To calculate the percentage of available data that was used in this report, compute `samplesReadCount/samplingSpaceSize`. Returned as a string.",
									},
									samplesReadCount: {
										type: 'string',
										description:
											"The total number of events read in this sampled report for a date range. This is the size of the subset this property's data that was analyzed in this report. Returned as a string.",
									},
								},
								required: [],
							},
						},
						dataLossFromOtherRow: {
							type: 'boolean',
							description:
								'If true, indicates some buckets of dimension combinations are rolled into "(other)" row. This can happen for high cardinality reports. The metadata parameter dataLossFromOtherRow is populated based on the aggregated data table used in the report. The parameter will be accurately populated regardless of the filters and limits in the report.',
						},
						subjectToThresholding: {
							type: 'boolean',
							description:
								'If `subjectToThresholding` is true, this report is subject to thresholding and only returns data that meets the minimum aggregation thresholds. It is possible for a request to be subject to thresholding thresholding and no data is absent from the report, and this happens when all data is above the thresholds. To learn more, see [Data thresholds](https://support.google.com/analytics/answer/9383630).',
						},
						dataTruncationReasons: {
							type: 'array',
							description: 'If set, indicate there is data truncation in the report.',
							items: {
								type: 'object',
								description:
									'Describes a reason for data truncation in the report.',
								properties: {
									dataTruncationDate: {
										type: 'string',
										description:
											'The data truncation date in the format YYYY-MM-DD. Indicates data before this date is truncated.',
									},
									dataTruncationType: {
										type: 'string',
										description:
											'The type of data truncation. Possible values: `DATA_TRUNCATION_TYPE_RULES_BASED_MODELS`, `DATA_TRUNCATION_TYPE_DATA_DRIVEN_ATTRIBUTION`, `DATA_TRUNCATION_TYPE_DV360`, `DATA_TRUNCATION_TYPE_CM360`, `DATA_TRUNCATION_TYPE_ITEM_SCOPED_ECOMMERCE_METRICS`, `DATA_TRUNCATION_TYPE_EVENT_SCOPED_ECOMMERCE_METRICS`, `DATA_TRUNCATION_TYPE_DATE_RANGE`, `DATA_TRUNCATION_TYPE_PROPERTY`, `DATA_TRUNCATION_TYPE_CONVERSIONS`, `DATA_TRUNCATION_TYPE_GOOGLE_ADS`.',
									},
									dataTruncationMessage: {
										type: 'string',
										description:
											'A descriptive message explaining the data truncation.',
									},
									dataTruncationDateRanges: {
										type: 'array',
										description: 'The truncated date ranges.',
										items: {
											type: 'object',
											description:
												'Define the truncated date range from `startDate` to `endDate`.',
											properties: {
												startDate: {
													type: 'string',
													description:
														'The start date in the format YYYY-MM-DD (inclusive).',
												},
												endDate: {
													type: 'string',
													description:
														'The end date in the format YYYY-MM-DD (inclusive).',
												},
											},
											required: [],
										},
									},
								},
								required: [],
							},
						},
						timeZone: {
							type: 'string',
							description:
								'The property\'s current timezone. Intended to be used to interpret time-based dimensions like `hour` and `minute`. Formatted as strings from the IANA Time Zone database (https://www.iana.org/time-zones); for example "America/New_York" or "Asia/Tokyo".',
						},
					},
					required: [],
				},
				propertyQuota: {
					type: 'object',
					description:
						"This Google Analytics property's quota state including this request.",
					properties: {
						tokensPerProjectPerHour: {
							type: 'object',
							description:
								'Analytics Properties can use up to 35% of their tokens per project per hour. This amounts to standard Analytics Properties can use up to 14,000 tokens per project per hour, and Analytics 360 Properties can use 140,000 tokens per project per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						tokensPerDay: {
							type: 'object',
							description:
								'Standard Analytics Properties can use up to 200,000 tokens per day; Analytics 360 Properties can use 2,000,000 tokens per day. Most requests consume fewer than 10 tokens.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						tokensPerHour: {
							type: 'object',
							description:
								'Standard Analytics Properties can use up to 40,000 tokens per hour; Analytics 360 Properties can use 400,000 tokens per hour. An API request consumes a single number of tokens, and that number is deducted from all of the hourly, daily, and per project hourly quotas.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						serverErrorsPerProjectPerHour: {
							type: 'object',
							description:
								'Standard Analytics Properties and cloud project pairs can have up to 10 server errors per hour; Analytics 360 Properties and cloud project pairs can have up to 50 server errors per hour.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						potentiallyThresholdedRequestsPerHour: {
							type: 'object',
							description:
								'Analytics Properties can send up to 120 requests with potentially thresholded dimensions per hour. In a batch request, each report request is individually counted for this quota if the request contains potentially thresholded dimensions.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
						concurrentRequests: {
							type: 'object',
							description:
								'Standard Analytics Properties can send up to 10 concurrent requests; Analytics 360 Properties can use up to 50 concurrent requests.',
							properties: {
								remaining: {
									type: 'number',
									description: 'Quota remaining after this request.',
								},
								consumed: {
									type: 'number',
									description: 'Quota consumed by this request.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				kind: {
					type: 'string',
					description:
						'Identifies what kind of resource this message is. This `kind` is always the fixed string "analyticsData#runReport". Useful to distinguish between response types in JSON.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'google-analytics-4',
		appVersion: 1,
		endpointName: 'validateEvents',
		label: 'Validate events',
		description:
			'Validates a Measurement Protocol events payload without recording the events.',
		context:
			'---\nname: validateEvents\ndescription: Validates a Measurement Protocol events payload without recording the events.\n---\n\nWraps the Measurement Protocol [validation server](https://developers.google.com/analytics/devguides/collection/protocol/ga4/validating-events) call: `POST https://www.google-analytics.com/debug/mp/collect`. It takes the same inputs as the createAnEvent endpoint. Events sent here do not appear in reports.\n\n## Inputs\n\n- Web stream: send `measurement_id` and `client_id`. Firebase app stream: send `firebase_app_id` and `app_instance_id`. `api_secret` is always required. The connection\'s Google account is not used to authorize this call; the API secret is.\n- `events[].params` and `user_properties` are JSON objects keyed by parameter or property name, passed as an object or as a JSON string. A string is parsed into an object before the request; the keys and values are not changed, for example `{"currency": "USD", "value": 30.03}` and `{"customer_tier": {"value": "premium"}}`.\n- `timestamp_micros` is a Unix timestamp in microseconds.\n- `user_data` fields starting with `sha256_` must contain hex-encoded SHA-256 hashes of normalized values; the endpoint does not hash them.\n\n## Response\n\n`validationMessages` lists the problems found; an empty list means the payload is valid. Set `validation_behavior` to `ENFORCE_RECOMMENDATIONS` for the strictest check.\n\n## Limitations\n\nThe validation server does not check `api_secret` or `firebase_app_id`. A valid result does not prove those values are correct.\n',
		accounts: { 'google-analytics-4': { scope: [] } },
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
				api_secret: {
					type: 'string',
					description:
						'The Measurement Protocol API secret of the data stream. Create it in Google Analytics under **Admin > Data streams > choose your stream > Measurement Protocol API secrets**.',
				},
				events: {
					type: 'array',
					description: 'The events to send. Up to 25 events per request.',
					items: {
						type: 'object',
						description: 'An event.',
						properties: {
							name: {
								type: 'string',
								description:
									'The name of the event, for example `purchase` or `level_up`. 40 characters or fewer, starting with a letter; [reserved event names](https://developers.google.com/analytics/devguides/collection/protocol/ga4/reference#reserved_names) are rejected.',
								maximum: 40,
							},
							params: {
								description:
									'The event parameters as a JSON object of parameter names and values, for example `{"currency": "USD", "value": 30.03, "session_id": "123", "engagement_time_msec": 100}`. Up to 25 parameters per event. Names are 40 characters or fewer; values 100 characters or fewer (500 for Google Analytics 360). Include `session_id` and `engagement_time_msec` for the event to count in Realtime and engagement reports. `timestamp_micros` overrides the event time.',
							},
						},
						required: ['name'],
					},
					minItems: 1,
					maxItems: 25,
				},
				measurement_id: {
					type: 'string',
					description:
						'The measurement ID of a web data stream, for example `G-XXXXXXXXXX`. Found under **Admin > Data streams > choose your stream > Measurement ID**. Required for web streams, together with `client_id`; leave empty for Firebase app streams.',
				},
				firebase_app_id: {
					type: 'string',
					description:
						'The Firebase app ID of an app data stream. Found in the Firebase console under **Project settings > General > Your apps > App ID**. Required for app streams, together with `app_instance_id`; leave empty for web streams.',
				},
				client_id: {
					type: 'string',
					description:
						'Uniquely identifies a user instance of a web client (the gtag.js `client_id`). Required with `measurement_id`. Not the same as `app_instance_id`.',
				},
				app_instance_id: {
					type: 'string',
					description:
						'Uniquely identifies a specific installation of a Firebase app, retrieved with the Firebase SDK. Required with `firebase_app_id`. Not the same as `firebase_app_id` or `client_id`.',
				},
				user_id: {
					type: 'string',
					description:
						'A unique identifier for the user, for cross-platform analysis. UTF-8 characters only. Recommended whenever `user_data` is sent.',
				},
				timestamp_micros: {
					type: 'number',
					description:
						'A Unix timestamp in microseconds (not milliseconds) for the time of the events, for example `1795773600000000`. Set it only for events that happened in the past, up to 72 hours ago. Event and user property timestamps override it.',
				},
				user_properties: {
					description:
						'The user properties as a JSON object where each key is a property name and each value is an object with `value`, for example `{"customer_tier": {"value": "premium"}}`. Up to 25 user properties. Names are 24 characters or fewer, values 36 characters or fewer.',
				},
				user_data: {
					type: 'object',
					description:
						'[User-provided data](https://developers.google.com/analytics/devguides/collection/ga4/uid-data) that identifies the user. Email addresses, phone numbers, names, and streets must be normalized, hashed with SHA-256, and hex-encoded before they are sent.',
					properties: {
						sha256_email_address: {
							type: 'array',
							description:
								'Up to 3 hashed email addresses of the user. Before hashing: lowercase, remove spaces, and for `gmail.com` and `googlemail.com` remove the periods before `@`.',
							items: {
								type: 'string',
								description:
									'A hex-encoded SHA-256 hash of a normalized email address.',
							},
							maxItems: 3,
						},
						sha256_phone_number: {
							type: 'array',
							description:
								'Up to 3 hashed phone numbers of the user. Before hashing: format in E.164 (remove all non-digit characters and add the `+` prefix).',
							items: {
								type: 'string',
								description: 'A hex-encoded SHA-256 hash of an E.164 phone number.',
							},
							maxItems: 3,
						},
						address: {
							type: 'array',
							description: 'Up to 2 physical addresses of the user.',
							items: {
								type: 'object',
								description: 'A physical address of the user.',
								properties: {
									sha256_first_name: {
										type: 'string',
										description:
											'Hashed first name. Before hashing: remove digits and symbols, lowercase, and trim spaces.',
									},
									sha256_last_name: {
										type: 'string',
										description:
											'Hashed last name. Before hashing: remove digits and symbols, lowercase, and trim spaces.',
									},
									sha256_street: {
										type: 'string',
										description:
											'Hashed street and number. Before hashing: remove symbols, lowercase, and trim spaces.',
									},
									city: {
										type: 'string',
										description:
											'City, not hashed. Remove digits and symbols, lowercase, and trim spaces.',
									},
									region: {
										type: 'string',
										description:
											'State or territory, not hashed. Remove digits and symbols, lowercase, and trim spaces.',
									},
									postal_code: {
										type: 'string',
										description:
											'Postal code, not hashed. Remove `.` and `~` characters and trim spaces.',
									},
									country: {
										type: 'string',
										description:
											'Country code in ISO 3166-1 alpha-2 format, for example `US`.',
									},
								},
								required: [],
							},
							maxItems: 2,
						},
					},
					required: [],
				},
				consent: {
					type: 'object',
					description:
						'Consent settings for the request. If empty, Google Analytics uses the consent settings of the corresponding online interactions.',
					properties: {
						ad_user_data: {
							type: 'string',
							description:
								'Consent for sending the user data of this request to Google for advertising purposes.',
							default: '',
							enum: ['', 'GRANTED', 'DENIED'],
						},
						ad_personalization: {
							type: 'string',
							description: 'Consent for personalized advertising for the user.',
							default: '',
							enum: ['', 'GRANTED', 'DENIED'],
						},
					},
					required: [],
				},
				user_location: {
					type: 'object',
					description:
						'Geographic information of the request. Takes precedence over `ip_override`. Provide at least `country_id` and `region_id`.',
					properties: {
						city: {
							type: 'string',
							description:
								'The city name. For a US city, also set `country_id` and `region_id`.',
						},
						region_id: {
							type: 'string',
							description:
								'The ISO 3166 country and subdivision, for example `US-CA` or `GB-LND`.',
						},
						country_id: {
							type: 'string',
							description:
								'The country in ISO 3166-1 alpha-2 format, for example `US` or `FR`.',
						},
						subcontinent_id: {
							type: 'string',
							description: 'The subcontinent in UN M49 format, for example `021`.',
						},
						continent_id: {
							type: 'string',
							description: 'The continent in UN M49 format, for example `019`.',
						},
					},
					required: [],
				},
				ip_override: {
					type: 'string',
					description:
						'An IP address Google Analytics uses to derive the geographic information of the request. Ignored when `user_location` is set.',
				},
				device: {
					type: 'object',
					description: 'Device information of the request. Provide at least `category`.',
					properties: {
						category: {
							type: 'string',
							description:
								'The device category, for example `desktop`, `tablet`, `mobile`, or `smart TV`.',
						},
						language: {
							type: 'string',
							description:
								'The language in ISO 639-1 format, for example `en` or `en-US`.',
						},
						screen_resolution: {
							type: 'string',
							description:
								'The screen resolution as `WIDTHxHEIGHT`, for example `1280x2856`.',
						},
						operating_system: {
							type: 'string',
							description: 'The operating system or platform, for example `MacOS`.',
						},
						operating_system_version: {
							type: 'string',
							description: 'The version of the operating system, for example `13.5`.',
						},
						model: {
							type: 'string',
							description: 'The device model, for example `Pixel 9 Pro`.',
						},
						brand: {
							type: 'string',
							description: 'The device brand, for example `Google`.',
						},
						browser: {
							type: 'string',
							description: 'The browser brand or type, for example `Chrome`.',
						},
						browser_version: {
							type: 'string',
							description: 'The browser version, for example `136.0.7103.60`.',
						},
					},
					required: [],
				},
				validation_behavior: {
					type: 'string',
					description:
						'`RELAXED` (the default) rejects only malformed requests. `ENFORCE_RECOMMENDATIONS` also rejects events and parameters with the wrong type, over the limits, or with a timestamp older than 72 hours.',
					default: '',
					enum: ['', 'RELAXED', 'ENFORCE_RECOMMENDATIONS'],
				},
			},
			required: ['api_secret', 'events'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				validationMessages: {
					type: 'array',
					description:
						'The problems found in the request. Empty when the request is valid.',
					items: {
						type: 'object',
						description: 'A problem found in the request.',
						properties: {
							fieldPath: {
								type: 'string',
								description:
									'The path to the field that was invalid, for example `events`.',
							},
							description: {
								type: 'string',
								description: 'A description of the problem.',
							},
							validationCode: {
								type: 'string',
								description:
									'The type of the problem. Possible values: `VALUE_INVALID`, `VALUE_REQUIRED`, `NAME_INVALID`, `NAME_RESERVED`, `VALUE_OUT_OF_BOUNDS`, `EXCEEDED_MAX_ENTITIES`, `NAME_DUPLICATED`.',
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
