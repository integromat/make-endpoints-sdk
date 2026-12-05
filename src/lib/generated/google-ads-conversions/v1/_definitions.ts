// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'google-ads-conversions',
		appVersion: 1,
		endpointName: 'uploadCallConversions',
		label: 'Upload call conversions',
		description: 'Uploads offline call conversions to Google Ads.',
		context:
			'---\nname: uploadCallConversions\ndescription: Uploads offline call conversions to Google Ads.\n---\n\nCalls `ConversionUploadService.UploadCallConversions` (`POST /customers/{customerId}:uploadCallConversions`). It imports\noffline conversions for phone calls that originated from ads, so that a call (identified by the caller\'s phone number and\nthe call start time) is counted as a conversion of a call-import conversion action. One request carries one or more\nconversions and reports per-row failures in `partialFailureError`.\n\n## Input\n\n- `customerId`: the Google Ads conversion customer ID, 10 digits without hyphens. It must be the account that manages\n  conversion tracking for the account that received the call; otherwise Google returns `INVALID_CUSTOMER_FOR_CALL`.\n- `conversions`: each item needs `callerId` (E.164 with the leading `+`), `callStartDateTime`, `conversionAction`\n  (`customers/{customerId}/conversionActions/{conversionActionId}`, an `ENABLED` action of type `UPLOAD_CALLS`),\n  `conversionDateTime` (after the call start), and `consent`. `conversionValue` (0 or more) with `currencyCode` and\n  `customVariables` are optional.\n- `consent` carries `adUserData` only (`GRANTED` or `DENIED`). Google allows `adPersonalization` only on\n  `OfflineUserDataJobService` and `UserDataService`, so it is not an input of this endpoint.\n- Date-times are plain strings in Google\'s format `yyyy-mm-dd hh:mm:ss+|-hh:mm` with an explicit UTC offset, for example\n  `2026-03-01 14:30:00+01:00`. ISO 8601 (`2026-03-01T14:30:00Z`) is rejected.\n- `validateOnly`: validate the request without recording anything; the response has no `results`.\n\n## Output\n\nThe raw `UploadCallConversionsResponse`: `results` has one entry per conversion in request order (empty object for a\nrejected row) with `callerId`, `callStartDateTime`, `conversionAction` and `conversionDateTime`; `partialFailureError`\nlists the rejected rows with their index in `details[].errors[].location`. A response with both `results` and\n`partialFailureError` is a partial success. Imported conversions take up to 3 hours to appear in Google Ads reporting.\n\n## Example\n\n```json\n{\n  "customerId": "1234567890",\n  "conversions": [\n    {\n      "callerId": "+16502531234",\n      "callStartDateTime": "2026-03-01 14:00:00-08:00",\n      "conversionAction": "customers/1234567890/conversionActions/987654321",\n      "conversionDateTime": "2026-03-01 14:12:30-08:00",\n      "conversionValue": 120,\n      "currencyCode": "USD",\n      "consent": { "adUserData": "GRANTED" }\n    }\n  ]\n}\n```\n\n## Limitations\n\n- `partialFailure` is always sent as `true`: Google requires partial-failure mode for conversion uploads and rejects\n  requests without it, so it is not an input.\n- Empty optional values are removed from the request body before sending; nothing else is transformed.\n- `TOO_RECENT_CONVERSION_ACTION` and `TOO_RECENT_CALL` mean the conversion action or the call is too new; retry after 6\n  or 12 hours respectively. Calls to a manually copied (non-forwarding) Google number cannot be recorded.\n- Click conversions (`uploadClickConversions`) are not available: Google moved offline click conversion imports to the\n  Data Manager API and no longer accepts new adopters through the Google Ads API.\n- Conversion actions and custom variables are listed with a GAQL query (`SELECT conversion_action.id,\n  conversion_action.name, conversion_action.type FROM conversion_action`) through the Google Ads Reports app\'s search or\n  searchStream endpoint, which run on the same connection. Arbitrary calls to the Google Ads API are available through\n  the Google Ads Reports app\'s arbitraryCall endpoint.\n- The request runs on Google Ads API v25.\n\nSee [ConversionUploadService.UploadCallConversions](https://developers.google.com/google-ads/api/reference/rpc/v25/ConversionUploadService/UploadCallConversions?transport=rest),\nthe [CallConversion message](https://developers.google.com/google-ads/api/reference/rpc/v25/CallConversion?transport=rest)\nand the [Import call conversions guide](https://developers.google.com/google-ads/api/docs/conversions/upload-calls).\n',
		accounts: { 'google-ads2': { scope: [] } },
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
				customerId: {
					type: 'string',
					description:
						"Required. The ID of the Google Ads conversion customer performing the upload, 10 digits without hyphens (for example `1234567890`). It must be the account that manages conversion tracking for the call's Google Ads account, otherwise Google returns `INVALID_CUSTOMER_FOR_CALL`.",
					pattern: '^[0-9]{10}$',
				},
				conversions: {
					type: 'array',
					description:
						'Required. The call conversions that are being uploaded, up to 2,000 per request. Two entries for the same call in one request return `DUPLICATE_CALL_CONVERSION_IN_REQUEST`.',
					items: {
						type: 'object',
						description: 'One call conversion to upload.',
						properties: {
							callerId: {
								type: 'string',
								description:
									'The caller ID from which this call was placed, in E.164 format with the leading `+` sign (for example `+16502531234`). Required by Google for every call conversion.',
							},
							callStartDateTime: {
								type: 'string',
								description:
									'The date and time at which the call occurred. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`. Required by Google for every call conversion.',
							},
							conversionAction: {
								type: 'string',
								description:
									'Resource name of the conversion action associated with this conversion, in the form `customers/{customerId}/conversionActions/{conversionActionId}`. The action must be `ENABLED` and of type `UPLOAD_CALLS`. Validation uses only the conversion action ID part. Required by Google for every call conversion.',
							},
							conversionDateTime: {
								type: 'string',
								description:
									'The date and time at which the conversion occurred. Must be after the call time. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`. Required by Google for every call conversion.',
							},
							conversionValue: {
								type: 'number',
								description:
									'The value of the conversion for the advertiser. Must be greater than or equal to zero.',
								minimum: 0,
							},
							currencyCode: {
								type: 'string',
								description:
									'Currency associated with the conversion value, as an ISO 4217 3-character currency code (for example `USD`, `EUR`).',
							},
							customVariables: {
								type: 'array',
								description:
									'The conversion custom variables associated with this conversion.',
								items: {
									type: 'object',
									description: 'One conversion custom variable and its value.',
									properties: {
										conversionCustomVariable: {
											type: 'string',
											description:
												'Resource name of the custom variable associated with this conversion, in the form `customers/{customerId}/conversionCustomVariables/{conversionCustomVariableId}`. Validation uses only the conversion custom variable ID part.',
										},
										value: {
											type: 'string',
											description:
												'The value string of this custom variable. It should not contain private customer data such as email addresses or phone numbers.',
										},
									},
									required: [],
								},
							},
							consent: {
								type: 'object',
								description:
									'The consent setting for the event. Google requires the consent field to be populated on every call conversion.',
								properties: {
									adUserData: {
										type: 'string',
										description:
											'Consent for ad user data: `GRANTED` or `DENIED`. Ad personalization consent cannot be set through call conversion uploads.',
										default: '',
										enum: ['', 'GRANTED', 'DENIED'],
									},
								},
								required: [],
							},
						},
						required: [],
					},
					maxItems: 2000,
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
			},
			required: ['customerId', 'conversions'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to conversion failures in the partial failure mode. Returned when all errors occur inside the conversions. If any errors occur outside the conversions (for example, auth errors), Google returns an RPC level error instead. Absent when every conversion was accepted.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location with the index of the failed conversion) and `requestId`.',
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
				results: {
					type: 'array',
					description:
						'Returned for successfully processed conversions, one entry per uploaded conversion in request order. The entry is empty for rows that received an error. Results are not returned when validateOnly is true.',
					items: {
						type: 'object',
						description:
							'Identifying information for a successfully processed call conversion.',
						properties: {
							callerId: {
								type: 'string',
								description:
									'The caller ID from which this call was placed, in E.164 format with the leading `+` sign.',
							},
							callStartDateTime: {
								type: 'string',
								description:
									'The date and time at which the call occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.',
							},
							conversionAction: {
								type: 'string',
								description:
									'Resource name of the conversion action associated with this conversion.',
							},
							conversionDateTime: {
								type: 'string',
								description:
									'The date and time at which the conversion occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.',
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
		appName: 'google-ads-conversions',
		appVersion: 1,
		endpointName: 'uploadConversionAdjustments',
		label: 'Upload conversion adjustments',
		description: 'Retracts, restates or enhances conversions already reported to Google Ads.',
		context:
			'---\nname: uploadConversionAdjustments\ndescription: Retracts, restates or enhances conversions already reported to Google Ads.\n---\n\nCalls `ConversionAdjustmentUploadService.UploadConversionAdjustments`\n(`POST /customers/{customerId}:uploadConversionAdjustments`). It adjusts conversions that were already recorded: a\n`RETRACTION` zeroes a conversion\'s value and count, a `RESTATEMENT` replaces its value, and an `ENHANCEMENT` adds hashed\nfirst-party user data to a website conversion (enhanced conversions for web). One request carries up to 2,000\nadjustments and reports per-row failures in `partialFailureError`.\n\n## Input\n\n- `customerId`: the Google Ads account that manages the conversion actions, 10 digits without hyphens.\n- `conversionAdjustments`: each item sets `adjustmentType`, `conversionAction`\n  (`customers/{customerId}/conversionActions/{conversionActionId}`; `ENABLED`, type `SALESFORCE`, `UPLOAD_CLICKS` or\n  `WEBPAGE`) and identifies the conversion with `orderId` or `gclidDateTimePair`:\n  - For `RETRACTION` and `RESTATEMENT` send exactly one of them: both set together fail with\n    `GCLID_DATE_TIME_PAIR_AND_ORDER_ID_BOTH_SET`. Only an `ENHANCEMENT` may carry both.\n  - `orderId` is mandatory when the conversion action type is `WEBPAGE`, when the original conversion carried an order\n    ID, and for every `ENHANCEMENT`. `gclidDateTimePair` alone otherwise fails with `MISSING_ORDER_ID_FOR_WEBPAGE` or\n    `CONVERSION_NOT_FOUND`. Adjustments work with `gclid` and `gbraid` clicks, not with `wbraid`.\n  - `RETRACTION`: also `adjustmentDateTime`; do not send `restatementValue`.\n  - `RESTATEMENT`: also `adjustmentDateTime` and `restatementValue` (`adjustedValue`, optional `currencyCode`). A second\n    restatement with a different value needs a later `adjustmentDateTime` or it is ignored as a duplicate.\n  - `ENHANCEMENT`: also `userIdentifiers` (1 to 5 entries, each with exactly one of `hashedEmail`, `hashedPhoneNumber`\n    or `addressInfo`), optionally `userAgent` and `gclidDateTimePair` (recommended). `restatementValue` is ignored.\n    Enhancements must be uploaded within 24 hours of the original conversion.\n- Date-times are plain strings in Google\'s format `yyyy-mm-dd hh:mm:ss+|-hh:mm` with an explicit UTC offset, for example\n  `2026-03-01 14:30:00+01:00`. ISO 8601 is rejected.\n- `validateOnly`: validate without executing; the response has no `results`, and the returned `jobId` is generated by\n  Google rather than echoing the input. `jobId` (1 to 2147483647) groups several requests under one job.\n\n### User identifiers\n\n`identifier` is a union field: each `userIdentifiers` entry sets exactly one of `hashedEmail`, `hashedPhoneNumber` or\n`addressInfo`. Setting more than one in the same entry is not supported (Google does not merge them; the request is\nrejected); to pass several identifiers for the same user, add one entry per identifier, up to five. These three are the\nonly identifier kinds `ConversionAdjustmentUploadService` accepts; `mobileId` and `thirdPartyUserId` exist in the\nGoogle Ads `UserIdentifier` message but only for Customer Match and Store Sales, so they are not inputs here.\n\nThe endpoint sends identifiers exactly as given; hash them before the call. Normalize first (trim whitespace, lowercase;\nphone numbers in E.164 such as `+16502531234`; for `gmail.com` and `googlemail.com` addresses also remove periods and any\n`+suffix` from the username; names without intermediate spaces or punctuation), encode as UTF-8 and apply SHA-256,\nsending the lowercase hexadecimal digest. `city`, `state`, `countryCode` and `postalCode` stay unhashed. `addressInfo`\nneeds `hashedFirstName`, `hashedLastName`, `countryCode` and `postalCode` together.\n\n## Output\n\nThe raw `UploadConversionAdjustmentsResponse`: `results` has one entry per adjustment in request order (empty object\nfor a rejected row) with `gclidDateTimePair`, `orderId`, `conversionAction`, `adjustmentDateTime` and\n`adjustmentType`; `partialFailureError` lists the rejected rows with their index in `details[].errors[].location`;\n`jobId` is the batch job ID as a string. A response with both `results` and `partialFailureError` is a partial success.\n\n## Example\n\n```json\n{\n  "customerId": "1234567890",\n  "conversionAdjustments": [\n    {\n      "adjustmentType": "RESTATEMENT",\n      "conversionAction": "customers/1234567890/conversionActions/987654321",\n      "orderId": "ORDER-2026-0001",\n      "adjustmentDateTime": "2026-03-02 09:15:00+01:00",\n      "restatementValue": { "adjustedValue": 70, "currencyCode": "EUR" }\n    },\n    {\n      "adjustmentType": "ENHANCEMENT",\n      "conversionAction": "customers/1234567890/conversionActions/987654321",\n      "orderId": "ORDER-2026-0002",\n      "userIdentifiers": [\n        { "userIdentifierSource": "FIRST_PARTY", "hashedEmail": "b4c9a289323b21a01c3e940f150eb9b8c542587f1abfd8f0e1cc1ffc5e475514" }\n      ]\n    }\n  ]\n}\n```\n\n## Limitations\n\n- This call changes or removes existing conversion data (retraction and restatement), which is why the endpoint is\n  marked destructive. Retracting is also the only way to move a conversion to another conversion action: retract it and\n  upload a new conversion.\n- `partialFailure` is always sent as `true`: Google requires partial-failure mode for adjustment uploads, so it is not\n  an input.\n- Empty optional values are removed from the request body before sending; nothing else is transformed, and no hashing\n  is performed.\n- Wait 4 to 6 hours after creating a conversion action before adjusting its conversions (`TOO_RECENT_CONVERSION_ACTION`).\n  `CONVERSION_NOT_FOUND` means the conversion was never imported or was discarded as invalid or spam.\n- Conversion actions are listed with a GAQL query (`SELECT conversion_action.id, conversion_action.name,\n  conversion_action.type FROM conversion_action`) through the Google Ads Reports app\'s search or searchStream endpoint,\n  which run on the same connection. Arbitrary calls to the Google Ads API are available through the Google Ads Reports\n  app\'s arbitraryCall endpoint.\n- The request runs on Google Ads API v25.\n\nSee [ConversionAdjustmentUploadService.UploadConversionAdjustments](https://developers.google.com/google-ads/api/reference/rpc/v25/ConversionAdjustmentUploadService/UploadConversionAdjustments?transport=rest),\nthe [ConversionAdjustment message](https://developers.google.com/google-ads/api/reference/rpc/v25/ConversionAdjustment?transport=rest),\nthe [Import conversion adjustments guide](https://developers.google.com/google-ads/api/docs/conversions/upload-adjustments)\nand [Enhanced conversions for web](https://developers.google.com/google-ads/api/docs/conversions/enhanced-conversions/web).\n',
		accounts: { 'google-ads2': { scope: [] } },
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
						'Required. The ID of the customer performing the upload, 10 digits without hyphens (for example `1234567890`). Only the account that manages the conversion actions can upload adjustments; another account gets `NO_CONVERSION_ACTION_FOUND`.',
					pattern: '^[0-9]{10}$',
				},
				conversionAdjustments: {
					type: 'array',
					description:
						'Required. The conversion adjustments that are being uploaded, up to 2,000 per request.',
					items: {
						type: 'object',
						description:
							'One adjustment of a conversion that was already reported to Google Ads.',
						properties: {
							adjustmentType: {
								type: 'string',
								description:
									'The adjustment type. `RETRACTION` negates the conversion so that its value and count are both zero, `RESTATEMENT` changes its value (requires restatementValue), `ENHANCEMENT` supplements it with user identifiers and user agent (requires orderId and userIdentifiers). Required by Google.',
								default: '',
								enum: ['', 'RETRACTION', 'RESTATEMENT', 'ENHANCEMENT'],
							},
							conversionAction: {
								type: 'string',
								description:
									'Resource name of the conversion action associated with this adjustment, in the form `customers/{customerId}/conversionActions/{conversionActionId}`. Only `ENABLED` actions of type `SALESFORCE`, `UPLOAD_CLICKS` or `WEBPAGE` can be adjusted. Validation uses only the conversion action ID part. Required by Google.',
							},
							orderId: {
								type: 'string',
								description:
									'The order ID (transaction ID) of the conversion to be adjusted. Required when the conversion action type is `WEBPAGE`, when the original conversion was reported with an order ID, and for every `ENHANCEMENT`. Otherwise identify the conversion with gclidDateTimePair.',
							},
							gclidDateTimePair: {
								type: 'object',
								description:
									'Identifies a conversion that was reported without an order ID. For an `ENHANCEMENT` it is optional and may be set in addition to orderId. Adjustments do not work for conversions identified only by `wbraid`.',
								properties: {
									gclid: {
										type: 'string',
										description:
											'Google click ID (gclid) associated with the original conversion for this adjustment.',
									},
									conversionDateTime: {
										type: 'string',
										description:
											'The date and time at which the original conversion for this adjustment occurred. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.',
									},
								},
								required: [],
							},
							adjustmentDateTime: {
								type: 'string',
								description:
									'The date and time at which the adjustment occurred. Must be after the conversion date time and not in the future. The time zone must be specified. Format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`. Required by Google for retractions and restatements.',
							},
							restatementValue: {
								type: 'object',
								description:
									"Information needed to restate the conversion's value. Required for `RESTATEMENT`; must not be supplied for `RETRACTION` (Google returns an error) and is ignored for `ENHANCEMENT`. A second restatement with a different value needs a newer adjustmentDateTime, otherwise it is treated as a duplicate and ignored.",
								properties: {
									adjustedValue: {
										type: 'number',
										description:
											"The restated conversion value, that is the value of the conversion after restatement. To change a conversion's value from 100 to 70, report 70.",
									},
									currencyCode: {
										type: 'string',
										description:
											"The currency of the restated value as an ISO 4217 3-character code (for example `USD`, `EUR`). If not provided, the conversion action's default currency is used, and if that is not set, the account currency.",
									},
								},
								required: [],
							},
							userIdentifiers: {
								type: 'array',
								description:
									'The user identifiers to enhance the original conversion. Accepted only for `ENHANCEMENT`, one to five per adjustment. Each entry sets exactly one of hashedEmail, hashedPhoneNumber or addressInfo; use several entries to pass several identifiers for the same user. Values must be normalized and SHA-256 hashed (lowercase hexadecimal) before the call.',
								items: {
									type: 'object',
									description: 'One hashed user identifier.',
									properties: {
										userIdentifierSource: {
											type: 'string',
											description: 'Source of the user identifier.',
											default: '',
											enum: ['', 'FIRST_PARTY', 'THIRD_PARTY'],
										},
										hashedEmail: {
											type: 'string',
											description:
												'SHA-256 hash of the email address after normalization: trim whitespace and lowercase; for `gmail.com` and `googlemail.com` addresses also remove periods and any `+suffix` from the username before hashing.',
										},
										hashedPhoneNumber: {
											type: 'string',
											description:
												'SHA-256 hash of the phone number after normalization to E.164 format (for example `+16502531234`) with whitespace removed.',
										},
										addressInfo: {
											type: 'object',
											description:
												'Address information of the user. Google requires hashedFirstName, hashedLastName, countryCode and postalCode together; omit the whole addressInfo when any of the four is unavailable.',
											properties: {
												hashedFirstName: {
													type: 'string',
													description:
														'SHA-256 hash of the first name after normalization: lowercase, with leading, trailing and intermediate spaces removed.',
												},
												hashedLastName: {
													type: 'string',
													description:
														'SHA-256 hash of the last name after normalization: lowercase, no punctuation, with leading, trailing and intermediate spaces removed.',
												},
												hashedStreetAddress: {
													type: 'string',
													description:
														'SHA-256 hash of the street address after normalization to lowercase with trimmed whitespace.',
												},
												city: {
													type: 'string',
													description: 'City of the address, not hashed.',
												},
												state: {
													type: 'string',
													description:
														'State code of the address, not hashed.',
												},
												countryCode: {
													type: 'string',
													description:
														'2-letter country code of the address in ISO 3166-1 alpha-2 (for example `US`, `CZ`), not hashed.',
												},
												postalCode: {
													type: 'string',
													description:
														'Postal code of the address, not hashed.',
												},
											},
											required: [],
										},
									},
									required: [],
								},
								maxItems: 5,
							},
							userAgent: {
								type: 'string',
								description:
									"The user agent to enhance the original conversion, as found in the user's HTTP request header when they converted (for example `Mozilla/5.0 (iPhone; CPU iPhone OS 12_2 like Mac OS X)`). Accepted only for `ENHANCEMENT` together with userIdentifiers. It should match the user agent of the original conversion so both are attributed as same-device or both as cross-device.",
							},
						},
						required: [],
					},
					maxItems: 2000,
				},
				validateOnly: {
					type: 'boolean',
					description:
						'If true, the request is validated but not executed. Only errors are returned, not results.',
				},
				jobId: {
					type: 'number',
					description:
						'Optional job ID to group several requests under one logical job, a whole number from 1 to 2147483647 (`0` returns `INVALID_JOB_ID`). If omitted, Google generates a job ID in the range 2^31 to 2^63-1 and returns it in the response.',
					minimum: 1,
					maximum: 2_147_483_647,
				},
			},
			required: ['customerId', 'conversionAdjustments'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				partialFailureError: {
					type: 'object',
					description:
						'Errors that pertain to conversion adjustment failures in the partial failure mode. Returned when all errors occur inside the adjustments. If any errors occur outside the adjustments (for example, auth errors), Google returns an RPC level error instead. Absent when every adjustment was accepted.',
					properties: {
						code: { type: 'number', description: 'The status code (google.rpc.Code).' },
						message: {
							type: 'string',
							description: 'A developer-facing error message in English.',
						},
						details: {
							type: 'array',
							description:
								'A list of messages that carry the error details. For Google Ads, each item is a `GoogleAdsFailure` with `errors[]` (error code, message, trigger, location with the index of the failed adjustment) and `requestId`.',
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
				results: {
					type: 'array',
					description:
						'Returned for successfully processed conversion adjustments, one entry per adjustment in request order. The entry is empty for rows that received an error. Results are not returned when validateOnly is true.',
					items: {
						type: 'object',
						description:
							'Information identifying a successfully processed conversion adjustment.',
						properties: {
							gclidDateTimePair: {
								type: 'object',
								description:
									'The gclid and conversion date time of the adjusted conversion.',
								properties: {
									gclid: {
										type: 'string',
										description:
											'Google click ID (gclid) associated with the original conversion.',
									},
									conversionDateTime: {
										type: 'string',
										description:
											'The date and time at which the original conversion occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`.',
									},
								},
								required: [],
							},
							orderId: {
								type: 'string',
								description: 'The order ID of the adjusted conversion.',
							},
							conversionAction: {
								type: 'string',
								description:
									'Resource name of the conversion action associated with this conversion adjustment.',
							},
							adjustmentDateTime: {
								type: 'string',
								description:
									'The date and time at which the adjustment occurred, in the format `yyyy-mm-dd hh:mm:ss+|-hh:mm`, for example `2019-01-01 12:32:45-08:00`.',
							},
							adjustmentType: {
								type: 'string',
								description:
									'The adjustment type. One of `RETRACTION`, `RESTATEMENT`, `ENHANCEMENT`, or `UNKNOWN` for a value not defined in this API version.',
							},
						},
						required: [],
					},
				},
				jobId: {
					type: 'string',
					description:
						'Job ID for the upload batch, as a 64-bit integer encoded as a string. Equal to the jobId input when one was provided, otherwise generated by Google.',
				},
			},
			required: [],
		},
	},
];
