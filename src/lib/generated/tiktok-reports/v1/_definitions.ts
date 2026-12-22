// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'tiktok-reports',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the TikTok API for Business, like a "Make an API Call" module.\n\nThe base URL is `https://business-api.tiktok.com/open_api/`. Provide the remaining path, including the API version,\nin the URL parameter (e.g. `v1.3/user/info/`). Authentication is handled automatically via the app\'s connection\n(the `Access-Token` header).\n\n- Array and object values in GET query parameters (for example `dimensions`, `metrics`, `filtering`) must be sent as JSON strings, such as `["campaign_id","stat_time_day"]`.\n- On write requests (`POST`, `PUT`, `PATCH`), send the `Content-Type: application/json` header explicitly in `headers`.\n- TikTok returns a non-zero `code` in the response body when a request fails. Such responses are returned as errors.\n- For security, URLs that contain `access_token` are blocked. These are the `oauth2/access_token/` routes, including `oauth2/access_token/tip_sdk/create/`, `oauth2/access_token/tip_sdk/renew/` and `oauth2/access_token/tip_sdk/validate/`, which create or return access tokens. For such a URL the endpoint sends no request and returns only `body.message` with the reason. It is not an error.\n\nRefer to the [TikTok API for Business reference](https://business-api.tiktok.com/portal/docs) for available\nendpoints, required parameters, and response schemas.\n',
		accounts: { 'tiktok-reports': { scope: [] } },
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
		appName: 'tiktok-reports',
		appVersion: 1,
		endpointName: 'listAdvertisers',
		label: 'List advertisers',
		description: 'Lists the advertiser accounts that authorized the connection.',
		context:
			'---\nname: listAdvertisers\ndescription: Lists the advertiser accounts that authorized the connection.\n---\n\nLists the advertiser accounts that authorized this TikTok connection, with `GET /open_api/v1.3/oauth2/advertiser/get/`. Returns the raw TikTok response: `code`, `message`, `request_id`, and `data.list` with `advertiser_id` and `advertiser_name`.\n\nUse the returned `advertiser_id` values as `advertiser_id` or `advertiser_ids` in the runSyncReport endpoint.\n\nThe call takes no inputs and returns all authorized advertisers in one response; TikTok documents no paging for it.\n\n## Transformations\n\n- The TikTok app ID and app secret that this call requires are taken from the connection and sent in the query string. They are not inputs, are masked in logs, and are not returned.\n',
		accounts: { 'tiktok-reports': { scope: [] } },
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
		appName: 'tiktok-reports',
		appVersion: 1,
		endpointName: 'listBusinessCenters',
		label: 'List Business Centers',
		description: 'Lists the TikTok Business Centers you have access to.',
		context:
			'---\nname: listBusinessCenters\ndescription: Lists the TikTok Business Centers you have access to.\n---\n\nLists the Business Centers the connected user has access to, with `GET /open_api/v1.3/bc/get/`. Returns the raw TikTok response: `code`, `message`, `request_id`, and `data` with `list`, `page_info`, and `parent_bc`.\n\nUse `data.list[].bc_info.bc_id` as `bc_id` in the runSyncReport endpoint when `report_type` is `BC`.\n\nSend `bc_id` to return one Business Center only.\n\n## Paging\n\nOne call returns one page. Send `page` (default 1) and `page_size` (default 10, maximum 50), and call again with the next `page` while `page` is lower than `data.page_info.total_page`.\n\n## Transformations\n\nNone. Inputs are sent as query parameters as they are.\n',
		accounts: { 'tiktok-reports': { scope: [] } },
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
				bc_id: {
					type: 'string',
					description:
						'The ID of one Business Center to return. When omitted, all Business Centers you have access to are returned.',
				},
				page: {
					type: 'number',
					description:
						'The page number. Default: `1`. Compare with `page_info.total_page` in the response to see if more pages exist.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description:
						'The number of Business Centers per page. Default: `10`. Maximum: `50`.',
					minimum: 1,
					maximum: 50,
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
							description: 'The Business Centers you have access to.',
							items: {
								type: 'object',
								description: 'A Business Center and your role in it.',
								properties: {
									bc_info: {
										type: 'object',
										description: 'The Business Center details.',
										properties: {
											bc_id: {
												type: 'string',
												description: 'The Business Center ID.',
											},
											name: {
												type: 'string',
												description: 'The Business Center name.',
											},
											company: {
												type: 'string',
												description: 'The Business Center company name.',
											},
											currency: {
												type: 'string',
												description:
													'The Business Center payment currency. See [Currency](https://business-api.tiktok.com/portal/docs?id=1737585839634433).',
											},
											registered_area: {
												type: 'string',
												description:
													'The Business Center registration location code. See [Location code](https://business-api.tiktok.com/portal/docs?id=1737585867307010).',
											},
											status: {
												type: 'string',
												description:
													'The Business Center status: `REVIEWING` (under review), `DENY` (rejected), `ENABLE` (passed), or `PUNISH` (disabled).',
											},
											timezone: {
												type: 'string',
												description:
													'The Business Center time zone, for example `Asia/Jakarta`. See [Time zone](https://business-api.tiktok.com/portal/docs?id=1737586324313089).',
											},
											type: {
												type: 'string',
												description:
													'The Business Center type: `NORMAL` (regular), `DIRECT` (non-self-serve direct), `AGENCY` (non-self-serve agency), `SELF_SERVICE` (self-serve direct), or `SELF_SERVICE_AGENCY` (self-serve agency).',
											},
											verification_status: {
												type: 'string',
												description:
													'The business verification status: `NOT_SUBMITTED`, `REVIEWING`, `VERIFIED`, `FAILED`, or `EXPIRED`.',
											},
											organization_type: {
												type: 'string',
												description:
													'The organization type of the Business Center, for example `STANDARD`.',
											},
										},
										required: [],
									},
									user_role: {
										type: 'string',
										description:
											'Your basic role in the Business Center: `ADMIN` (administrator) or `STANDARD` (standard).',
									},
									ext_user_role: {
										type: 'object',
										description:
											'Your advanced roles in the Business Center, besides the basic role. Optional.',
										properties: {
											finance_role: {
												type: 'string',
												description:
													'Your finance role: `MANAGER` (finance manager) or `ANALYST` (finance analyst).',
											},
										},
										required: [],
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'The pagination information.',
							properties: {
								page: { type: 'number', description: 'The current page number.' },
								page_size: { type: 'number', description: 'The page size.' },
								total_number: {
									type: 'number',
									description: 'The total number of Business Centers.',
								},
								total_page: {
									type: 'number',
									description:
										'The total number of pages. Request the next `page` while it is lower than this value.',
								},
							},
							required: [],
						},
						parent_bc: {
							type: 'object',
							description:
								'The parent Business Center. `bc_info` is empty when there is none.',
							properties: {
								bc_info: {
									type: 'object',
									description:
										'The parent Business Center details, with the same fields as `list[].bc_info`.',
									properties: {
										bc_id: {
											type: 'string',
											description: 'The Business Center ID.',
										},
										name: {
											type: 'string',
											description: 'The Business Center name.',
										},
										company: {
											type: 'string',
											description: 'The Business Center company name.',
										},
										currency: {
											type: 'string',
											description: 'The Business Center payment currency.',
										},
										registered_area: {
											type: 'string',
											description:
												'The Business Center registration location code.',
										},
										status: {
											type: 'string',
											description:
												'The Business Center status: `REVIEWING`, `DENY`, `ENABLE`, or `PUNISH`.',
										},
										timezone: {
											type: 'string',
											description: 'The Business Center time zone.',
										},
										type: {
											type: 'string',
											description:
												'The Business Center type: `NORMAL`, `DIRECT`, `AGENCY`, `SELF_SERVICE`, or `SELF_SERVICE_AGENCY`.',
										},
										verification_status: {
											type: 'string',
											description:
												'The business verification status: `NOT_SUBMITTED`, `REVIEWING`, `VERIFIED`, `FAILED`, or `EXPIRED`.',
										},
										organization_type: {
											type: 'string',
											description:
												'The organization type of the Business Center, for example `STANDARD`.',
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
	{
		appName: 'tiktok-reports',
		appVersion: 1,
		endpointName: 'runSyncReport',
		label: 'Run a synchronous report',
		description: 'Runs a synchronous TikTok Ads report and returns one page of rows.',
		context:
			'---\nname: runSyncReport\ndescription: Runs a synchronous TikTok Ads report and returns one page of rows.\n---\n\nRuns a synchronous report with `GET /open_api/v1.3/report/integrated/get/` and returns the raw TikTok response: `code`, `message`, `request_id`, and `data` with `list`, `page_info`, and (when requested) `total_metrics`.\n\n## Which ID to send\n\n- `BASIC` and `AUDIENCE` reports: `advertiser_id`, or `advertiser_ids` (up to 5 advertisers of the same TikTok for Business user). When both are sent, `advertiser_id` is ignored.\n- `PLAYABLE_MATERIAL` and `CATALOG` reports: `advertiser_id`.\n- `BC` reports: `bc_id`. Do not send `service_type` or `data_level` with `BC` reports.\n\nGet advertiser IDs with the listAdvertisers endpoint and Business Center IDs with the listBusinessCenters endpoint. This endpoint does not look them up itself.\n\n## Other conditional rules\n\n- `data_level` is required for `BASIC`, `AUDIENCE`, and `CATALOG` reports.\n- `start_date` and `end_date` (format `YYYY-MM-DD`, ad account time zone) are required unless `query_lifetime` is `true`. `query_lifetime` works only for `BASIC` and `PLAYABLE_MATERIAL` reports.\n- Date range limits outside `BC` reports: 365 days, 30 days when `dimensions` contains `stat_time_day`, 1 day when it contains `stat_time_hour`. `BC` reports: 365 days.\n- `filtering` conditions are combined with AND. `filter_value` is always a string; `IN`, `CONTAIN_ANY_OF`, `NOT_IN`, and `BETWEEN` take a JSON array string such as `["123","456"]`.\n- By default, campaign, ad group, and ad levels return only undeleted items. Add the filter `{"field_name": "ad_status", "filter_type": "IN", "filter_value": "[\\"STATUS_ALL\\"]"}` to include deleted ads.\n- `enable_total_metrics` works only in auction basic reports with one ID dimension and/or `stat_time_day`.\n\n## Paging\n\nOne call returns one page. Send `page` (default 1) and `page_size` (default 10, maximum 1000), and call again with the next `page` while `page` is lower than `data.page_info.total_page`.\n\n## Limits\n\nTikTok returns data for up to 20,000 ads per report. It reports the cut only in the `X-Tt-Ads-Throttle` response header, which this endpoint does not return. For larger accounts, filter by `campaign_ids`, `adgroup_ids`, or `ad_ids` (up to 100 IDs per filter) and run the report in batches.\n\nDimension and metric values in `data.list[].dimensions` and `data.list[].metrics` are keyed by the names you requested. Values are strings, even for numbers.\n\n## Transformations\n\n- `advertiser_ids`, `dimensions`, `metrics`, and `filtering` are sent as JSON strings in the query string, because TikTok expects array query values in that form.\n- Before that, empty values are removed from these four inputs (empty lists, and empty fields inside filters), so an omitted input is not sent as `[]`.\n\n## Not covered\n\n`TT_SHOP` (GMV max ads) reports are not offered, because TikTok is deprecating them in favor of the GMV Max Campaign report API. Reservation service types and data levels, and `query_mode`, are left out because TikTok marks them deprecated.\n',
		accounts: { 'tiktok-reports': { scope: [] } },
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
				report_type: {
					type: 'string',
					description:
						'The report type. It decides which ID you must send: `advertiser_id` or `advertiser_ids` for `BASIC` and `AUDIENCE`, `advertiser_id` for `PLAYABLE_MATERIAL` and `CATALOG`, and `bc_id` for `BC`.',
					enum: ['BASIC', 'AUDIENCE', 'PLAYABLE_MATERIAL', 'CATALOG', 'BC'],
				},
				advertiser_id: {
					type: 'string',
					description:
						'The advertiser ID. Required when `report_type` is `PLAYABLE_MATERIAL` or `CATALOG`. For `BASIC` and `AUDIENCE`, send either `advertiser_id` or `advertiser_ids`; when both are sent, `advertiser_id` is ignored. Use the listAdvertisers endpoint to get advertiser IDs.',
				},
				advertiser_ids: {
					type: 'array',
					description:
						'A list of advertiser IDs, up to 5. Valid only when `report_type` is `BASIC` or `AUDIENCE`. All advertisers must belong to the same TikTok for Business user. When used, the returned `metrics` also include `currency`, `timezone`, and `advertiser_id`. Use the listAdvertisers endpoint to get advertiser IDs.',
					items: { type: 'string', description: 'An advertiser ID.' },
					maxItems: 5,
				},
				bc_id: {
					type: 'string',
					description:
						'The ID of a Business Center that you have access to. Required when `report_type` is `BC`. Use the listBusinessCenters endpoint to get Business Center IDs.',
				},
				service_type: {
					type: 'string',
					description:
						'The ad service type. `AUCTION` covers auction ads, or both auction ads and reservation ads. Not supported when `report_type` is `BC`. Default when `report_type` is not `BC`: `AUCTION`.',
					default: '',
					enum: ['', 'AUCTION'],
				},
				data_level: {
					type: 'string',
					description:
						'The data level to query. Required when `report_type` is `BASIC`, `AUDIENCE`, or `CATALOG`. Not supported when `report_type` is `BC`. By default, the campaign, ad group, and ad levels return only undeleted items; to include deleted ads, add an `ad_status` filter with the value `["STATUS_ALL"]`.',
					default: '',
					enum: [
						'',
						'AUCTION_AD',
						'AUCTION_ADGROUP',
						'AUCTION_CAMPAIGN',
						'AUCTION_ADVERTISER',
					],
				},
				dimensions: {
					type: 'array',
					description:
						'The grouping conditions, for example `campaign_id` and `stat_time_day`. Supported dimensions depend on the report type: [basic](https://business-api.tiktok.com/portal/docs?id=1751443956638721), [audience](https://business-api.tiktok.com/portal/docs?id=1751454103714818), [playable ads and DSA](https://business-api.tiktok.com/portal/docs?id=1751617879104514), and [Business Center](https://business-api.tiktok.com/portal/docs?id=1775747465089026) reports. Outside `BC` reports, the date range can be at most 30 days with `stat_time_day` and at most 1 day with `stat_time_hour`.',
					items: {
						type: 'string',
						description: 'A dimension name, for example `campaign_id`.',
					},
				},
				metrics: {
					type: 'array',
					description:
						"The metrics to query, for example `spend` and `impressions`. Supported metrics depend on the report type; see [Report types](https://business-api.tiktok.com/portal/docs?id=1738864835805186). Default for `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, and `CATALOG`: `spend` and `impressions`. Default for `BC`: all metrics supported by the chosen `dimensions`. Currency metrics use the advertiser account's currency.",
					items: { type: 'string', description: 'A metric name, for example `spend`.' },
				},
				start_date: {
					type: 'string',
					description:
						'The first day of the query range (inclusive), in the format `YYYY-MM-DD`, in the ad account time zone. Required unless `query_lifetime` is `true`. The maximum range is 365 days, or 30 days when `dimensions` contains `stat_time_day` (outside `BC` reports).',
					pattern: String.raw`^\d{4}-\d{2}-\d{2}$`,
				},
				end_date: {
					type: 'string',
					description:
						'The last day of the query range (inclusive), in the format `YYYY-MM-DD`, in the ad account time zone. Required unless `query_lifetime` is `true`.',
					pattern: String.raw`^\d{4}-\d{2}-\d{2}$`,
				},
				query_lifetime: {
					type: 'boolean',
					description:
						'Whether to request lifetime metrics. Supported only when `report_type` is `BASIC` or `PLAYABLE_MATERIAL`. When `true`, `start_date` and `end_date` are ignored, and breakdowns by time, audience, or `country_code` are not supported. Default: `false`.',
				},
				multi_adv_report_in_utc_time: {
					type: 'boolean',
					description:
						"Supported only when `advertiser_ids` is sent. When `true`, the returned metrics use the UTC+0 time zone for all advertisers; when `false`, each advertiser's local time zone. Default: `false`.",
				},
				enable_total_metrics: {
					type: 'boolean',
					description:
						'Whether to return `total_metrics`, the totals of the requested metrics across all pages (for up to 20,000 IDs). Supported only in auction basic reports, and only when `dimensions` holds one ID dimension and/or `stat_time_day`. You only need to send it for the first page. Not available in the sandbox environment. Default: `false`.',
				},
				filtering: {
					type: 'array',
					description:
						'Filtering conditions, combined with AND. Supported when `report_type` is `BASIC`, `AUDIENCE`, `PLAYABLE_MATERIAL`, `CATALOG`, or `BC`. The supported filter fields depend on the report type and `data_level`; see [Supported filters](https://business-api.tiktok.com/portal/docs?id=1751443975608321) for basic reports.',
					items: {
						type: 'object',
						description:
							'A filtering condition. Send `field_name`, `filter_type`, and `filter_value` together.',
						properties: {
							field_name: {
								type: 'string',
								description:
									'The filter field name, for example `campaign_ids` or `ad_status`. It must match `data_level`.',
							},
							filter_type: {
								type: 'string',
								description: 'The filter type.',
								enum: [
									'IN',
									'CONTAIN_ANY_OF',
									'NOT_IN',
									'MATCH',
									'GREATER_EQUAL',
									'GREATER_THAN',
									'LOWER_EQUAL',
									'LOWER_THAN',
									'BETWEEN',
								],
							},
							filter_value: {
								type: 'string',
								description:
									'The value to filter by, as a string. For `IN`, `CONTAIN_ANY_OF`, and `NOT_IN`, send a JSON array string, for example `["ID1","ID2"]`. For `BETWEEN`, send a JSON array string with exactly two values, for example `["2026-11-01 00:00:00","2026-11-30 23:59:59"]`.',
							},
						},
						required: ['field_name', 'filter_type', 'filter_value'],
					},
				},
				order_field: {
					type: 'string',
					description:
						'The metric to sort by. Every supported metric except attribute metrics can be used. Results are not sorted by default.',
				},
				order_type: {
					type: 'string',
					description: 'The sort order. Default: `DESC`.',
					default: '',
					enum: ['', 'ASC', 'DESC'],
				},
				page: {
					type: 'number',
					description:
						'The page number. Default: `1`. Compare with `page_info.total_page` in the response to see if more pages exist.',
					minimum: 1,
				},
				page_size: {
					type: 'number',
					description: 'The number of rows per page. Default: `10`. Maximum: `1000`.',
					minimum: 1,
					maximum: 1000,
				},
			},
			required: ['report_type', 'dimensions'],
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
					description: 'The report data.',
					properties: {
						list: {
							type: 'array',
							description:
								'The report rows. Results stop at 20,000 IDs; to get more, filter by `campaign_ids`, `adgroup_ids`, or `ad_ids` (up to 100 IDs each) and run the report in batches.',
							items: {
								type: 'object',
								description: 'One report row.',
								properties: {
									dimensions: {
										type: 'object',
										description:
											'The requested dimension values of this row, keyed by dimension name, for example `campaign_id`, `ad_id`, `stat_time_day` (format `2020-01-01 00:00:00`), `country_code`, `gender`, or `age`. All values are strings.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
									metrics: {
										type: 'object',
										description:
											'The requested metric values of this row, keyed by metric name, for example `spend`, `impressions`, `reach`, or `campaign_name`. Values are strings; some metrics of Upgraded Smart+ Ads, such as `ad_text_list`, are lists of strings. When `advertiser_ids` is sent, it also holds `advertiser_id`, `timezone`, and `currency`.',
										properties: {},
										required: [],
										additionalProperties: true,
									},
								},
								required: [],
							},
						},
						page_info: {
							type: 'object',
							description: 'The pagination information.',
							properties: {
								page: { type: 'number', description: 'The current page number.' },
								page_size: { type: 'number', description: 'The page size.' },
								total_number: {
									type: 'number',
									description: 'The total number of rows.',
								},
								total_page: {
									type: 'number',
									description:
										'The total number of pages. Request the next `page` while it is lower than this value.',
								},
							},
							required: [],
						},
						total_metrics: {
							type: 'object',
							description:
								'The totals of the requested metrics across all pages, keyed by metric name. Returned when `enable_total_metrics` is `true`. Values are strings; metrics that cannot be added up, such as `campaign_name`, are returned as `-`.',
							properties: {},
							required: [],
							additionalProperties: true,
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
];
