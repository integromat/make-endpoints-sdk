// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'arbitraryCall',
		label: 'Arbitrary call',
		description: 'Performs an arbitrary authorized API call.',
		context:
			'---\nname: arbitraryCall\ndescription: Performs an arbitrary authorized API call.\n---\n\nThis Endpoint is not scoped to a single route — it forwards an arbitrary call (method, path, query string,\nheaders and body) to the LinkedIn Marketing API, mirroring the "Make an API Call" module.\n\nThe base URL is `https://api.linkedin.com/rest`. Provide the remaining path in the URL parameter\n(e.g. `/adAccounts?q=search`). Authentication is handled automatically via the app\'s connection.\n\n- The URL must be a path that starts with `/`, never a full URL: a full URL is appended to the base URL and the call fails.\n- Every request includes the `X-RestLi-Protocol-Version: 2.0.0` and `LinkedIn-Version: 202605` headers. Send a header with the same name in **Headers** to use another value.\n- Pass URN values (for example `urn:li:sponsoredAccount:516848833`) as **Query string** parameters rather than inside the URL, so they are URL-encoded as Rest.li protocol 2.0.0 requires.\n- On write requests (`POST`, `PUT`, `PATCH`), send `Content-Type: application/json` in **Headers**.\n\nRefer to the [LinkedIn Marketing API documentation](https://learn.microsoft.com/en-us/linkedin/marketing/) for available\nendpoints, required parameters, and response schemas. The Matched Audiences APIs are described in\n[DMP Segments](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-segments).\n',
		accounts: { linkedin2: { scope: [] } },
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
						'Enter the part of the URL that comes after `https://api.linkedin.com/rest`. For example, `/adAccounts?q=search`.',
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
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'createListUpload',
		label: 'Create a DMP segment list upload',
		description: 'Attaches an uploaded CSV list file to a list upload DMP segment.',
		context:
			'---\nname: createListUpload\ndescription: Attaches an uploaded CSV list file to a LinkedIn list upload DMP segment (matched audience).\n---\n\nAttaches a CSV list file to a DMP segment with the [DMP Segment List Uploads API](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-list-uploads).\n\n- The segment must have the `LIST_UPLOAD` source platform and the type `USER_LIST_UPLOAD` (contact list) or `COMPANY_LIST_UPLOAD` (company list). Create it with the createSegment endpoint and wait about 5 seconds before attaching the file.\n- A DMP segment can have only one list upload.\n- **Input file** is the media URN of a CSV file already uploaded to LinkedIn. The upload itself is a separate two-step LinkedIn flow (`POST /dmpSegments?action=generateUploadUrl`, then the binary file sent to the returned URL). No endpoint covers it, because endpoints cannot send binary files. The URN is `urn:li:media:` followed by the `location` header of the upload response.\n- The list takes up to 48 hours to process. Use the getSegment endpoint to follow the segment status; when it is `READY`, `destinations[].destinationSegmentId` holds the ad segment URN.\n\nLinkedIn answers `201` with an empty body. The endpoint returns the ID of the new list upload from the `x-restli-id` response header as **ID**.\n',
		accounts: { linkedin2: { scope: ['r_ads', 'rw_dmp_segments'] } },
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
				dmpSegmentId: {
					type: 'number',
					description:
						'The ID of a DMP segment with the `LIST_UPLOAD` source platform (type `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD`), for example `22685`.',
				},
				inputFile: {
					type: 'string',
					description:
						'The media URN of the uploaded CSV list file, for example `urn:li:media:/AAYAAwEvAAQAAQAAAAAAAAv-R5Tyj8t6SZGT6Wjwlp-3Qg.csv`. It is the `location` header of the file upload response prefixed with `urn:li:media:`.',
				},
			},
			required: ['dmpSegmentId', 'inputFile'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The ID of the created list upload, for example `52105`. LinkedIn returns it in the `x-restli-id` response header.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'createSegment',
		label: 'Create a DMP segment',
		description: 'Creates an empty DMP segment (matched audience) in a LinkedIn ad account.',
		context:
			'---\nname: createSegment\ndescription: Creates an empty DMP segment (matched audience) in a LinkedIn ad account.\n---\n\nCreates an empty DMP segment with the [DMP Segments API](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-segments). The segment is always created with the `LINKEDIN` destination, the only destination LinkedIn accepts, so the endpoint sets it and has no input for it.\n\n- **Account** is the URN of a sponsored ad account (`urn:li:sponsoredAccount:{id}`). The arbitraryCall endpoint can list the ad accounts of the user with `GET /adAccounts?q=search`.\n- Pick **Type** and **Source platform** together:\n  - Users or companies added through the API (the updateSegmentUsers and updateSegmentCompanies endpoints): type `USER` or `COMPANY`, any source platform except `LIST_UPLOAD`. Segments created from Make use `INTEGROMAT`.\n  - A CSV list file (the createListUpload endpoint): source platform `LIST_UPLOAD` with type `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD`. Users or companies cannot be added to such a segment through the API.\n- A sponsored ad account can have at most 1,000 DMP segments. LinkedIn answers `429` with code `SEGMENT_LIMIT_EXCEEDED` beyond that limit; delete unused segments with the deleteSegment endpoint.\n- Wait about 5 seconds after creating a segment before adding users, companies or a list file to it.\n\nLinkedIn answers `201` with an empty body. The endpoint returns the ID of the new segment from the `x-restli-id` response header as **ID**. Use the getSegment endpoint to read the segment.\n\nEmpty optional inputs (**Description**, **Source segment ID**) are left out of the request body instead of being sent as `null`.\n',
		accounts: { linkedin2: { scope: ['r_ads', 'rw_dmp_segments'] } },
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
				account: {
					type: 'string',
					description:
						'The URN of the sponsored ad account that the DMP segment belongs to, for example `urn:li:sponsoredAccount:516848833`.',
				},
				name: { type: 'string', description: 'The name of the DMP segment.' },
				type: {
					type: 'string',
					description:
						'The content type of the profiles imported into the DMP segment. Use `USER` or `COMPANY` for segments that receive users or companies through the API. Use `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD` together with the `LIST_UPLOAD` source platform for segments that receive a CSV list file.',
					enum: ['USER', 'COMPANY', 'USER_LIST_UPLOAD', 'COMPANY_LIST_UPLOAD'],
				},
				sourcePlatform: {
					type: 'string',
					description:
						'The platform from which profiles are imported. `INTEGROMAT` is the source platform of segments created from Make. `LIST_UPLOAD` is required for the list upload types. `DIRECT_API` is for an advertiser managing its own ad accounts, `AGENCY_API` for an agency managing audiences of its clients, and `PARTNER_API` for a platform that syncs audiences for many advertisers.',
					enum: ['INTEGROMAT', 'LIST_UPLOAD', 'DIRECT_API', 'AGENCY_API', 'PARTNER_API'],
				},
				description: { type: 'string', description: 'A description of the DMP segment.' },
				sourceSegmentId: {
					type: 'string',
					description:
						'The ID of the segment on the source platform. LinkedIn indexes it, so it can be used to find the segment with the listSegments endpoint.',
				},
			},
			required: ['account', 'name', 'type', 'sourcePlatform'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: {
					type: 'string',
					description:
						'The ID of the created DMP segment, for example `11204`. LinkedIn returns it in the `x-restli-id` response header.',
				},
			},
			required: [],
		},
	},
	{
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'deleteSegment',
		label: 'Delete a DMP segment',
		description:
			'Permanently deletes a DMP segment with its destinations, ad segment and list upload.',
		context:
			'---\nname: deleteSegment\ndescription: Permanently deletes a LinkedIn DMP segment (matched audience) with its destinations, ad segment and list upload.\n---\n\nDeletes a DMP segment by ID with the [DMP Segments API](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-segments). Everything related to the segment is deleted as well: its destinations, the corresponding ad segment and its list upload, if any. The deletion cannot be undone.\n\n- LinkedIn answers `204` with an empty body, so the endpoint returns an empty object.\n- The user needs write access to the sponsored ad account that owns the segment, otherwise LinkedIn answers `403`.\n- LinkedIn answers `400` when the ad segment is used in active campaigns, and `404` when the segment does not exist.\n- Deleting unused segments frees capacity toward the limit of 1,000 DMP segments per ad account.\n',
		accounts: { linkedin2: { scope: ['r_ads', 'rw_dmp_segments'] } },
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
				dmpSegmentId: {
					type: 'number',
					description: 'The ID of the DMP segment to delete, for example `11204`.',
				},
			},
			required: ['dmpSegmentId'],
		},
		outputSchema: { type: 'object', properties: {}, required: [] },
	},
	{
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'getSegment',
		label: 'Get a DMP segment',
		description:
			'Returns the details of a DMP segment, including its destination status and audience size.',
		context:
			"---\nname: getSegment\ndescription: Returns the details of a LinkedIn DMP segment (matched audience), including its destination status and audience size.\n---\n\nRetrieves a DMP segment by ID with the [DMP Segments API](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-segments).\n\n- The endpoint sends no `fields` projection, so LinkedIn returns its default set of fields. The segment's own `created` and `lastModified` are not part of that default set; the creation and update times are returned per destination in `destinations[].created` and `destinations[].lastModified`, as milliseconds since the Unix epoch. To read the segment's own times, call the arbitraryCall endpoint with `GET dmpSegments/{id}?fields=id,name,created,lastModified` ([LinkedIn field projections](https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/projections)).\n- Track `destinations[].status`. A new segment or a segment with new users, companies or a list file is `BUILDING` or `UPDATING`; a list upload can take up to 48 hours. When the status is `READY`, `destinationSegmentId` holds the ad segment URN used in campaign targeting, and `audienceSize` and `matchedCount` are returned. These metrics are approximate.\n- `matchedCount` covers the last seven days, `audienceSize` covers all input data. Use `audienceSize` for the audience available for targeting.\n- LinkedIn answers `404` when the segment does not exist.\n",
		accounts: { linkedin2: { scope: ['r_ads', 'rw_dmp_segments'] } },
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
				dmpSegmentId: {
					type: 'number',
					description: 'The ID of the DMP segment, for example `11204`.',
				},
			},
			required: ['dmpSegmentId'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				id: { type: 'number', description: 'The ID of the DMP segment.' },
				name: { type: 'string', description: 'The name of the DMP segment.' },
				description: { type: 'string', description: 'The description of the DMP segment.' },
				account: {
					type: 'string',
					description:
						'The URN of the sponsored ad account that the DMP segment belongs to, for example `urn:li:sponsoredAccount:516848833`.',
				},
				type: {
					type: 'string',
					description:
						'The content type of the profiles imported into the DMP segment: `USER`, `COMPANY`, `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD`.',
				},
				sourcePlatform: {
					type: 'string',
					description:
						'The platform from which profiles are imported, for example `INTEGROMAT` (Make), `LIST_UPLOAD`, `DIRECT_API`, `AGENCY_API` or `PARTNER_API`.',
				},
				sourceSegmentId: {
					type: 'string',
					description: 'The ID of the segment on the source platform.',
				},
				inputCount: {
					type: 'number',
					description:
						'The number of input entities (users or companies) that the source platform has pushed to the DMP segment.',
				},
				destinations: {
					type: 'array',
					description:
						'The destinations the content of the DMP segment is onboarded to, with their status and metrics.',
					items: {
						type: 'object',
						description: 'A destination of the DMP segment.',
						properties: {
							destination: {
								type: 'string',
								description:
									'The ad exchange or platform the segment is onboarded to. Currently always `LINKEDIN`.',
							},
							destinationSegmentId: {
								type: 'string',
								description:
									'The URN of the ad segment created for this destination, for example `urn:li:adSegment:848336`. Use it in campaign targeting once the status is `READY`.',
							},
							status: {
								type: 'string',
								description:
									'The status of the destination segment: `BUILDING`, `UPDATING`, `READY`, `FAILED`, `ARCHIVED` or `EXPIRED`.',
							},
							audienceSize: {
								type: 'number',
								description:
									'The approximate number of output entities sent to this destination. Returned when the status is `READY`.',
							},
							matchedCount: {
								type: 'number',
								description:
									'The approximate number of input entities matched to this destination in the last seven days. Returned when the status is `READY`.',
							},
							created: {
								type: 'number',
								description:
									'The creation time of the destination, in milliseconds since the Unix epoch.',
							},
							lastModified: {
								type: 'number',
								description:
									'The last update time of the destination, in milliseconds since the Unix epoch.',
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
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'listSegments',
		label: 'List DMP segments',
		description: 'Returns one page of the DMP segments of a LinkedIn ad account.',
		context:
			"---\nname: listSegments\ndescription: Lists the DMP segments (matched audiences) of a LinkedIn ad account, one page per call.\n---\n\nFinds DMP segments by sponsored ad account with the [DMP Segments API](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-segments) (`q=account`). Narrow the result with **Source platform** and **Source segment ID**.\n\nThe endpoint returns one page. To get the next page, call it again with **Start** increased by **Count** ([LinkedIn pagination](https://learn.microsoft.com/en-us/linkedin/shared/api-guide/concepts/pagination)). The last page has fewer elements than **Count**; `paging.total` holds the total number of segments when LinkedIn returns it.\n\nEach element has the same fields as the response of the getSegment endpoint, plus `sourceType` (for example `CONVERSION`) for some segments. The endpoint sends no `fields` projection, so the segment's own `created` and `lastModified` are not returned; the creation and update times are in `destinations[].created` and `destinations[].lastModified`, as milliseconds since the Unix epoch.\n\nEmpty optional inputs are left out of the query string, because LinkedIn rejects empty query parameters.\n",
		accounts: { linkedin2: { scope: ['r_ads', 'rw_dmp_segments'] } },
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
						'The URN of the sponsored ad account whose DMP segments are listed, for example `urn:li:sponsoredAccount:516848833`.',
				},
				sourcePlatform: {
					type: 'string',
					description:
						'Returns only the DMP segments of this source platform. `INTEGROMAT` returns the segments created from Make.',
					default: '',
					enum: [
						'',
						'INTEGROMAT',
						'LIST_UPLOAD',
						'DIRECT_API',
						'AGENCY_API',
						'PARTNER_API',
					],
				},
				sourceSegmentId: {
					type: 'string',
					description:
						'Returns only the DMP segments with this ID on the source platform.',
				},
				start: {
					type: 'number',
					description:
						'The index of the first DMP segment of the page. The default is 0.',
				},
				count: {
					type: 'number',
					description:
						'The number of DMP segments per page. The default is 10. LinkedIn does not document a maximum.',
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
					description: 'The DMP segments of this page.',
					items: {
						type: 'object',
						description: 'A DMP segment of the ad account.',
						properties: {
							id: { type: 'number', description: 'The ID of the DMP segment.' },
							name: { type: 'string', description: 'The name of the DMP segment.' },
							description: {
								type: 'string',
								description: 'The description of the DMP segment.',
							},
							account: {
								type: 'string',
								description:
									'The URN of the sponsored ad account that the DMP segment belongs to, for example `urn:li:sponsoredAccount:516848833`.',
							},
							type: {
								type: 'string',
								description:
									'The content type of the profiles imported into the DMP segment: `USER`, `COMPANY`, `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD`.',
							},
							sourcePlatform: {
								type: 'string',
								description:
									'The platform from which profiles are imported, for example `INTEGROMAT` (Make), `LIST_UPLOAD`, `DIRECT_API`, `AGENCY_API` or `PARTNER_API`.',
							},
							sourceType: {
								type: 'string',
								description:
									'The source type of the DMP segment, for example `CONVERSION` for offline conversion segments. LinkedIn returns it only for some segments and does not describe it in the DMP Segments documentation.',
							},
							sourceSegmentId: {
								type: 'string',
								description: 'The ID of the segment on the source platform.',
							},
							inputCount: {
								type: 'number',
								description:
									'The number of input entities (users or companies) that the source platform has pushed to the DMP segment.',
							},
							destinations: {
								type: 'array',
								description:
									'The destinations the content of the DMP segment is onboarded to, with their status and metrics.',
								items: {
									type: 'object',
									description: 'A destination of the DMP segment.',
									properties: {
										destination: {
											type: 'string',
											description:
												'The ad exchange or platform the segment is onboarded to. Currently always `LINKEDIN`.',
										},
										destinationSegmentId: {
											type: 'string',
											description:
												'The URN of the ad segment created for this destination, for example `urn:li:adSegment:848336`. Use it in campaign targeting once the status is `READY`.',
										},
										status: {
											type: 'string',
											description:
												'The status of the destination segment: `BUILDING`, `UPDATING`, `READY`, `FAILED`, `ARCHIVED` or `EXPIRED`.',
										},
										audienceSize: {
											type: 'number',
											description:
												'The approximate number of output entities sent to this destination. Returned when the status is `READY`.',
										},
										matchedCount: {
											type: 'number',
											description:
												'The approximate number of input entities matched to this destination in the last seven days. Returned when the status is `READY`.',
										},
										created: {
											type: 'number',
											description:
												'The creation time of the destination, in milliseconds since the Unix epoch.',
										},
										lastModified: {
											type: 'number',
											description:
												'The last update time of the destination, in milliseconds since the Unix epoch.',
										},
									},
									required: [],
								},
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description: 'Pagination information of the response.',
					properties: {
						start: {
							type: 'number',
							description: 'The index of the first DMP segment of this page.',
						},
						count: {
							type: 'number',
							description: 'The number of DMP segments requested per page.',
						},
						total: {
							type: 'number',
							description:
								'The total number of DMP segments that match the request, when LinkedIn returns it.',
						},
						links: {
							type: 'array',
							description: 'Links to adjacent pages, when LinkedIn returns them.',
							items: {
								type: 'object',
								description: 'A link to an adjacent page.',
								properties: {
									type: {
										type: 'string',
										description: 'The media type of the linked resource.',
									},
									rel: {
										type: 'string',
										description:
											'The relation of the link to the current page, for example `next` or `prev`.',
									},
									href: {
										type: 'string',
										description: 'The relative URL of the linked page.',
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
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'updateSegmentCompanies',
		label: 'Update DMP segment companies',
		description:
			'Adds companies to or removes companies from a DMP segment in one batch request.',
		context:
			'---\nname: updateSegmentCompanies\ndescription: Adds companies to or removes companies from a LinkedIn DMP segment (matched audience) in one batch request.\n---\n\nAdds or removes up to 5,000 companies of a DMP segment in one request with the [DMP Segment Companies API](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-segment-companies) (`X-RestLi-Method: BATCH_CREATE`). The **Action** of each element decides whether that company is added (`ADD`) or removed (`REMOVE`), so one request can do both.\n\n- The segment must be of type `COMPANY`. Companies cannot be added to a list upload segment (`COMPANY_LIST_UPLOAD`); LinkedIn answers with a validation error about `/sourcePlatform`.\n- Wait about 5 seconds after creating a segment before adding companies.\n- Each company needs at least one of **Company name**, **Organization URN**, **Company website domain** or **Company email domain**, or **Company page URL**. Send every available field to increase the match rate.\n- Adding a company twice or removing a company that is not in the segment is accepted (`201`), so repeating a request has no extra effect.\n\nEmpty fields of an element are left out of the request instead of being sent as `null`.\n\nThe response lists a status per element in the order of the request: `201` for an accepted company, `400` with an `error.message` that names the failed `batchIndex` and an `error.serviceErrorCode`. A request with invalid syntax fails as a whole with `400`. LinkedIn limits this API to 300 requests per user per minute and answers `429` above it.\n\nMatching runs in the background. Use the getSegment endpoint to follow the segment status and audience size.\n',
		accounts: { linkedin2: { scope: ['r_ads', 'rw_dmp_segments'] } },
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
				dmpSegmentId: {
					type: 'number',
					description:
						'The ID of a DMP segment of type `COMPANY`, for example `11204`. List upload segments do not accept companies.',
				},
				elements: {
					type: 'array',
					description:
						'The companies to add or remove, up to 5,000 per request. Each company needs at least one of **Company name**, **Organization URN**, **Company website domain** or **Company email domain**, or **Company page URL**. Send every available field to increase the match rate.',
					items: {
						type: 'object',
						description: 'A company to add to or remove from the DMP segment.',
						properties: {
							action: {
								type: 'string',
								description:
									'Whether the company is added to or removed from the DMP segment.',
								enum: ['ADD', 'REMOVE'],
							},
							companyName: {
								type: 'string',
								description: 'The name of the company, for example `Microsoft`.',
							},
							organizationUrn: {
								type: 'string',
								description:
									'The URN of the LinkedIn company page, for example `urn:li:organization:1035`.',
							},
							companyWebsiteDomain: {
								type: 'string',
								description:
									'The website domain of the company, for example `www.microsoft.com`.',
							},
							companyEmailDomain: {
								type: 'string',
								description:
									'The email domain of the company, for example `linkedin.com`. It can differ from the website domain.',
							},
							companyPageUrl: {
								type: 'string',
								description:
									'The URL of the LinkedIn company page, for example `linkedin.com/company/microsoft`. Up to 100 characters.',
								maximum: 100,
							},
							stockSymbol: {
								type: 'string',
								description:
									'The stock symbol of the company, for example `MSFT`. Up to 5 characters.',
								maximum: 5,
							},
							industries: {
								type: 'array',
								description:
									'Up to three industry names of the company, for example `technology` and `software`.',
								items: {
									type: 'string',
									description:
										'An industry name of the company. Up to 50 characters.',
									maximum: 50,
								},
								maxItems: 3,
							},
							city: {
								type: 'string',
								description:
									'The city of the company, for example `San Francisco`. Up to 50 characters.',
								maximum: 50,
							},
							state: {
								type: 'string',
								description:
									'The state or province of the company, for example `California` or `CA`. Up to 50 characters.',
								maximum: 50,
							},
							country: {
								type: 'string',
								description:
									'The ISO two-letter country code of the company, for example `US`.',
								minimum: 2,
								maximum: 2,
							},
							postalCode: {
								type: 'string',
								description:
									'The postal code of the company, for example `94103`. Up to 20 characters.',
								maximum: 20,
							},
						},
						required: ['action'],
					},
					minItems: 1,
					maxItems: 5000,
				},
			},
			required: ['dmpSegmentId', 'elements'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description:
						'The result of each company, in the order of the request elements.',
					items: {
						type: 'object',
						description: 'The result of one company of the request.',
						properties: {
							status: {
								type: 'number',
								description:
									'The HTTP status of this company: `201` when it was accepted, `400` when it failed validation.',
							},
							error: {
								type: 'object',
								description:
									'The error of this company. Returned only when the company failed.',
								properties: {
									message: {
										type: 'string',
										description:
											'The validation error message. It references the failed element by `batchIndex`.',
									},
									status: {
										type: 'number',
										description: 'The HTTP status of the error.',
									},
									serviceErrorCode: {
										type: 'number',
										description:
											'The LinkedIn service error code of the error. LinkedIn returns it in the error of a failed element and does not describe it in the batch documentation.',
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
		appName: 'linkedin-matched-audiences',
		appVersion: 1,
		endpointName: 'updateSegmentUsers',
		label: 'Update DMP segment users',
		description: 'Adds users to or removes users from a DMP segment in one batch request.',
		context:
			"---\nname: updateSegmentUsers\ndescription: Adds users to or removes users from a LinkedIn DMP segment (matched audience) in one batch request.\n---\n\nAdds or removes up to 5,000 users of a DMP segment in one request with the [DMP Segment Users API](https://learn.microsoft.com/en-us/linkedin/marketing/matched-audiences/create-and-manage-segment-users) (`X-RestLi-Method: BATCH_CREATE`). The **Action** of each element decides whether that user is added (`ADD`) or removed (`REMOVE`), so one request can do both.\n\n- The segment must be of type `USER`. Users cannot be added to a list upload segment (`USER_LIST_UPLOAD`); LinkedIn answers with a validation error about `/sourcePlatform`.\n- Wait about 5 seconds after creating a segment before adding users.\n- Each user needs at least one valid **User IDs** entry, or both **First name** and **Last name**. Plain email addresses must never be sent in **First name** or **Last name**.\n- Adding a user twice or removing a user that is not in the segment is accepted (`201`), so repeating a request has no extra effect.\n\nTransformations done by the endpoint, because LinkedIn accepts only hashed and normalized IDs:\n\n- For `SHA256_EMAIL` and `SHA512_EMAIL`, a value that contains `@` is lowercased, trimmed and hashed with SHA-256 or SHA-512 before it is sent, as LinkedIn's email hashing guideline requires. A value without `@` is treated as an existing hex hash and sent unchanged.\n- A `GOOGLE_AID` value is lowercased, as LinkedIn requires.\n- Empty fields of an element are left out of the request instead of being sent as `null`.\n\nThe response lists a status per element in the order of the request: `201` for an accepted user, `400` with an `error.message` that names the failed `batchIndex` and an `error.serviceErrorCode`. A request with invalid syntax fails as a whole with `400`. LinkedIn limits this API to 600 requests per user per minute and answers `429` above it.\n\nMatching runs in the background. Use the getSegment endpoint to follow the segment status and audience size.\n",
		accounts: { linkedin2: { scope: ['r_ads', 'rw_dmp_segments'] } },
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
				dmpSegmentId: {
					type: 'number',
					description:
						'The ID of a DMP segment of type `USER`, for example `11204`. List upload segments do not accept users.',
				},
				elements: {
					type: 'array',
					description:
						'The users to add or remove, up to 5,000 per request. Each user needs at least one entry in **User IDs**, or both **First name** and **Last name**. Send every available field to increase the match rate.',
					items: {
						type: 'object',
						description: 'A user to add to or remove from the DMP segment.',
						properties: {
							action: {
								type: 'string',
								description:
									'Whether the user is added to or removed from the DMP segment.',
								enum: ['ADD', 'REMOVE'],
							},
							userIds: {
								type: 'array',
								description: 'The IDs to match the user with.',
								items: {
									type: 'object',
									description: 'An ID of the user and its type.',
									properties: {
										idType: {
											type: 'string',
											description:
												'The type of the ID. All IDs of a type must use the same format.',
											enum: ['SHA256_EMAIL', 'SHA512_EMAIL', 'GOOGLE_AID'],
										},
										idValue: {
											type: 'string',
											description:
												'The ID. For the email types enter a plain email address, for example `user@example.com`, which is lowercased, trimmed and hashed before it is sent, or an already hashed hex string (64 characters for SHA256, 128 for SHA512), which is sent as is. A Google AID (Android advertising ID, up to 32 characters) is lowercased.',
										},
									},
									required: ['idType', 'idValue'],
								},
							},
							firstName: {
								type: 'string',
								description:
									'The first name of the user, for example `Mike`. Up to 35 characters.',
								maximum: 35,
							},
							lastName: {
								type: 'string',
								description:
									'The last name of the user, for example `Smith`. Up to 35 characters.',
								maximum: 35,
							},
							company: {
								type: 'string',
								description:
									'The company name of the user, for example `Microsoft Corporation`. Up to 50 characters.',
								maximum: 50,
							},
							country: {
								type: 'string',
								description:
									'The ISO two-letter country code of the user, for example `US`.',
								minimum: 2,
								maximum: 2,
							},
						},
						required: ['action'],
					},
					minItems: 1,
					maxItems: 5000,
				},
			},
			required: ['dmpSegmentId', 'elements'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				elements: {
					type: 'array',
					description: 'The result of each user, in the order of the request elements.',
					items: {
						type: 'object',
						description: 'The result of one user of the request.',
						properties: {
							status: {
								type: 'number',
								description:
									'The HTTP status of this user: `201` when it was accepted, `400` when it failed validation.',
							},
							error: {
								type: 'object',
								description:
									'The error of this user. Returned only when the user failed.',
								properties: {
									message: {
										type: 'string',
										description:
											'The validation error message. It references the failed element by `batchIndex`.',
									},
									status: {
										type: 'number',
										description: 'The HTTP status of the error.',
									},
									serviceErrorCode: {
										type: 'number',
										description:
											'The LinkedIn service error code of the error. LinkedIn returns it in the error of a failed element and does not describe it in the batch documentation.',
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
