// Generated file. Do not edit by hand.
import type { EndpointDefinition } from '../../../shared.ts';

export const definitions: EndpointDefinition[] = [
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'deregisterPhoneNumber',
		label: 'Deregister phone number',
		description: 'Deregisters a business phone number from Cloud API.',
		context:
			'---\nname: deregisterPhoneNumber\ndescription: Deregisters a business phone number from Cloud API.\n---\n\nDeregisters a business phone number from Cloud API. A deregistered number cannot send or receive messages until it is registered again with the registerPhoneNumber endpoint. Its display name certificate and local storage settings are removed.\n\n- Cannot be used for a number that uses the WhatsApp Business app together with Cloud API (coexistence).\n- Registering the number again counts against the registration limit of 10 requests in 72 hours.\n\n[Phone Number Deregister API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/phone-number-deregister-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
			},
			required: ['phone_number_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				success: { type: 'boolean', description: 'Whether the request was successful.' },
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'enable2SVPhoneNumber',
		label: 'Update phone number settings',
		description:
			'Updates the settings of a business phone number, including the two-step verification PIN, webhook, search visibility, display name, and username.',
		context:
			'---\nname: enable2SVPhoneNumber\ndescription: Updates the settings of a business phone number, including the two-step verification PIN, webhook, search visibility, display name, and username.\n---\n\nUpdates the status and configuration of a business phone number with a single `POST /{phone_number_id}` call. Every field except `phone_number_id` is optional and fields can be combined in one request. Omitted fields are not sent and stay unchanged.\n\n- `pin` sets the two-step verification PIN, or changes it when a PIN already exists. It must be exactly 6 digits or an empty string. The new PIN is required later to register the number (registerPhoneNumber endpoint).\n- `connection_status` sets the connection status between the WhatsApp Business Account and the phone number.\n- `webhook_url` sets the webhook URL for message notifications.\n- `whatsapp_business_api_data` sets `pin`, `show_security_notifications`, and `notify_user_change_number`. Send only the sub-fields you want to change.\n- `search_visibility` is `VISIBLE` or `HIDDEN`.\n- `webhook_configuration` sets `override_callback_uri` and `verify_token`. `override_callback_uri` is required whenever `webhook_configuration` is provided. A webhook subscription must exist first, and external callback URLs are verified by Meta.\n- `new_display_name` starts a display name verification request.\n- `username` sets the username of the WhatsApp Business Account.\n- An empty string in `pin`, `whatsapp_business_api_data.pin`, or `webhook_configuration.override_callback_uri` is sent as given. Send an empty string in `override_callback_uri` to remove the alternate callback URL. Meta accepts an empty string for both PINs.\n- Meta is phasing out the two-step verification PIN for eligible business phone numbers. If the call is rejected for a number that no longer uses a PIN, two-step verification is managed by Meta for that number.\n- To disable two-step verification or reset a forgotten PIN, use WhatsApp Manager. The API cannot remove the PIN.\n- The app must be linked to the WhatsApp Business Account. The response is `{"success": true}` on success.\n- Setting webhook_url or webhook_configuration.override_callback_uri redirects the message, call and related webhooks of this phone number to the new URL; Make triggers that watch this number stop receiving them until the override is removed (send an empty `override_callback_uri`). Template and account-level webhooks are not affected.\n\n[Two-step verification](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/two-step-verification)\n[WhatsApp Business Account Phone Number API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/whatsapp-business-account-phone-number-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
				pin: {
					type: 'string',
					description:
						'The 6-digit two-step verification PIN for the business phone number. The new PIN replaces the current one. Meta accepts an empty string. If omitted, the PIN is not changed.',
					pattern: '^([0-9]{6})?$',
				},
				connection_status: {
					type: 'string',
					description:
						'The connection status between the WhatsApp Business Account and the phone number. If left empty, the status is not changed.',
					default: '',
					enum: [
						'',
						'CONNECTED',
						'DISCONNECTED',
						'PENDING',
						'FLAGGED',
						'RESTRICTED',
						'RATE_LIMITED',
						'MESSAGING_LIMIT_TIER_0',
						'MESSAGING_LIMIT_TIER_1',
						'MESSAGING_LIMIT_TIER_2',
						'MESSAGING_LIMIT_TIER_3',
						'MESSAGING_LIMIT_TIER_4',
					],
				},
				webhook_url: {
					type: 'string',
					description:
						'The webhook URL for receiving message notifications. If left empty, the webhook URL is not changed.',
				},
				whatsapp_business_api_data: {
					type: 'object',
					description:
						'The WhatsApp Business API configuration data for the phone number. Omitted fields are not changed.',
					properties: {
						pin: {
							type: 'string',
							description:
								'The two-step verification PIN. Meta accepts an empty string.',
						},
						show_security_notifications: {
							type: 'boolean',
							description: 'Whether to show security notifications.',
						},
						notify_user_change_number: {
							type: 'boolean',
							description:
								'Whether to notify users when the business changes its phone number.',
						},
					},
					required: [],
				},
				search_visibility: {
					type: 'string',
					description:
						'The search visibility of the WhatsApp Business Account. If left empty, the visibility is not changed.',
					default: '',
					enum: ['', 'VISIBLE', 'HIDDEN'],
				},
				webhook_configuration: {
					type: 'object',
					description:
						'The webhook configuration for message notifications. A webhook subscription must already exist before you set the override callback URL.',
					properties: {
						override_callback_uri: {
							type: 'string',
							description:
								'The callback URL that overrides the default webhook URL for message notifications. Required when `webhook_configuration` is provided. Send an empty string to remove the alternate callback URL. The callback URL is verified for external URLs.',
						},
						verify_token: {
							type: 'string',
							description:
								'The token used to verify webhook requests sent to the `override_callback_uri`.',
						},
					},
					required: [],
				},
				new_display_name: {
					type: 'string',
					description:
						'The new display name for the name verification request. If left empty, the display name is not changed.',
				},
				username: {
					type: 'string',
					description:
						'The username for the WhatsApp Business Account. If left empty, the username is not changed.',
				},
			},
			required: ['phone_number_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				success: { type: 'boolean', description: 'Whether the request was successful.' },
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'getBusinessProfile',
		label: 'Get business profile',
		description: 'Returns the WhatsApp business profile of a business phone number.',
		context:
			'---\nname: getBusinessProfile\ndescription: Returns the WhatsApp business profile of a business phone number.\n---\n\nReturns the WhatsApp business profile of a business phone number: about text, address, description, email, profile picture URL, industry (vertical), and websites.\n\n- The profile is returned as the only item of the `data` array.\n- Without `fields`, all profile fields are returned. Fields with no value set are omitted from the response.\n\n[WhatsApp Business Profile API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/whatsapp-business-profile-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
				fields: {
					type: 'string',
					description:
						'The business profile fields to return. Omit to return all fields.',
					default: '',
					enum: [
						'',
						'about',
						'address',
						'description',
						'email',
						'messaging_product',
						'profile_picture_url',
						'vertical',
						'websites',
					],
				},
			},
			required: ['phone_number_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The business profile. The list contains one item.',
					items: {
						type: 'object',
						description: 'The WhatsApp business profile of the phone number.',
						properties: {
							about: {
								type: 'string',
								description:
									"The text shown in the business profile's About section.",
							},
							address: {
								type: 'string',
								description: 'The address of the business.',
							},
							description: {
								type: 'string',
								description: 'The description of the business.',
							},
							email: {
								type: 'string',
								description: 'The contact email address of the business.',
							},
							messaging_product: {
								type: 'string',
								description: 'The messaging product. Always `whatsapp`.',
							},
							profile_picture_url: {
								type: 'string',
								description: 'The URL of the profile picture.',
							},
							vertical: {
								type: 'string',
								description:
									'The industry of the business. `UNDEFINED` when no industry is set. One of `OTHER`, `AUTO`, `BEAUTY`, `APPAREL`, `EDU`, `ENTERTAIN`, `EVENT_PLAN`, `FINANCE`, `GROCERY`, `GOVT`, `HOTEL`, `HEALTH`, `NONPROFIT`, `PROF_SERVICES`, `RETAIL`, `TRAVEL`, `RESTAURANT`, `ALCOHOL`, `ONLINE_GAMBLING`, `PHYSICAL_GAMBLING`, `OTC_DRUGS`, `UNDEFINED`.',
							},
							websites: {
								type: 'array',
								description: 'The websites of the business.',
								items: {
									type: 'string',
									description: 'A website URL of the business.',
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
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'getMedia',
		label: 'Get media',
		description: 'Returns the metadata and a temporary download URL of an uploaded media file.',
		context:
			'---\nname: getMedia\ndescription: Returns the metadata and a temporary download URL of an uploaded media file.\n---\n\nReturns the metadata of an uploaded or received media file: MIME type, size, SHA-256 hash, and a temporary download URL.\n\n- This endpoint does not download the file. The `url` is valid for 5 minutes, and a request to it must send the access token of the connection.\n- Media IDs of uploaded files expire after 30 days. Media IDs received in webhooks expire after 7 days.\n\n[Media API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/media/media-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				media_id: {
					type: 'string',
					description:
						'The ID of the media file, as returned by a media upload or received in a message webhook.',
				},
				phone_number_id: {
					type: 'string',
					description:
						'The ID of a business phone number. When set, the media is returned only if it belongs to this phone number.',
				},
			},
			required: ['media_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				messaging_product: {
					type: 'string',
					description: 'The messaging product. Always `whatsapp`.',
				},
				url: {
					type: 'string',
					description:
						'The temporary URL for downloading the media file. Valid for 5 minutes and requires the access token of the connection.',
				},
				mime_type: {
					type: 'string',
					description: 'The MIME type of the media file, for example `image/jpeg`.',
				},
				sha256: { type: 'string', description: 'The SHA-256 hash of the media file.' },
				file_size: { type: 'number', description: 'The size of the media file in bytes.' },
				id: { type: 'string', description: 'The ID of the media file.' },
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'listMessageTemplates',
		label: 'List message templates',
		description: 'Returns the message templates of a WhatsApp Business Account.',
		context:
			'---\nname: listMessageTemplates\ndescription: Returns the message templates of a WhatsApp Business Account.\n---\n\nReturns the message templates of a WhatsApp Business Account. Use `name` and `language` of an `APPROVED` template to send it with the sendMessage endpoint.\n\n- `waba_id` defaults to the WhatsApp Business Account of the connection.\n- Without `fields`, Meta returns a default set of fields (name, components, language, status, category, and id). Request other fields, such as `quality_score` or `rejected_reason`, in `fields`.\n- `language`, `category`, `status`, and `quality_score` accept several values.\n- `since` and `until` filter by the last update time, as Unix timestamps in seconds.\n- Results are paged. When `paging.next` is present, call again with `after` set to `paging.cursors.after` to get the next page.\n\n[Message Template API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-account/message-template-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				waba_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp Business Account. Omit to use the account of the connection.',
				},
				fields: {
					type: 'string',
					description:
						'The template fields to return. Omit to return the default fields (`name`, `components`, `language`, `status`, `category`, `id`, and others chosen by Meta).',
					default: '',
					enum: [
						'',
						'id',
						'name',
						'language',
						'status',
						'category',
						'sub_category',
						'components',
						'parameter_format',
						'previous_category',
						'correct_category',
						'rejected_reason',
						'quality_score',
						'health_status',
						'source',
						'last_updated_time',
						'library_template_name',
						'message_send_ttl_seconds',
						'display_format',
						'cta_url_link_tracking_opted_out',
						'is_primary_device_delivery_only',
						'is_sms_fallback_enabled',
						'degrees_of_freedom_spec',
						'bid_spec',
						'ad_account_id',
						'ad_adset_id',
						'ad_campaign_id',
						'ad_id',
					],
				},
				name: {
					type: 'string',
					description: 'Returns templates whose name matches this value.',
				},
				content: {
					type: 'string',
					description: 'Returns templates whose content matches this value.',
				},
				name_or_content: {
					type: 'string',
					description: 'Returns templates whose name or content matches this value.',
				},
				language: {
					type: 'array',
					description: 'Returns templates in these language codes, for example `en_US`.',
					items: { type: 'string', description: 'A template language and locale code.' },
				},
				category: {
					type: 'string',
					description: 'Returns templates in these categories.',
					default: '',
					enum: ['', 'AUTHENTICATION', 'MARKETING', 'UTILITY', 'FREE_SERVICE'],
				},
				status: {
					type: 'string',
					description: 'Returns templates with these review statuses.',
					default: '',
					enum: [
						'',
						'APPROVED',
						'ARCHIVED',
						'DELETED',
						'DISABLED',
						'IN_APPEAL',
						'LIMIT_EXCEEDED',
						'PAUSED',
						'PENDING',
						'PENDING_DELETION',
						'REJECTED',
					],
				},
				quality_score: {
					type: 'string',
					description: 'Returns templates with these quality scores.',
					default: '',
					enum: ['', 'GREEN', 'YELLOW', 'RED', 'UNKNOWN'],
				},
				since: {
					type: 'number',
					description:
						'Returns templates last updated at or after this Unix timestamp in seconds.',
				},
				until: {
					type: 'number',
					description:
						'Returns templates last updated at or before this Unix timestamp in seconds.',
				},
				limit: {
					type: 'number',
					description: 'The maximum number of templates to return per page.',
					minimum: 1,
				},
				after: {
					type: 'string',
					description:
						'The cursor of the next page, from `paging.cursors.after` of a previous response.',
				},
				before: {
					type: 'string',
					description:
						'The cursor of the previous page, from `paging.cursors.before` of a previous response.',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The message templates.',
					items: {
						type: 'object',
						description: 'A message template.',
						properties: {
							id: { type: 'string', description: 'The ID of the template.' },
							name: {
								type: 'string',
								description:
									'The name of the template, used as `template.name` when sending a message.',
							},
							language: {
								type: 'string',
								description:
									'The language and locale code of the template, used as `template.language.code` when sending a message.',
							},
							status: {
								type: 'string',
								description:
									'The review status of the template. Only `APPROVED` templates can be sent. One of `APPROVED`, `ARCHIVED`, `DELETED`, `DISABLED`, `IN_APPEAL`, `LIMIT_EXCEEDED`, `PAUSED`, `PENDING`, `PENDING_DELETION`, `REJECTED`.',
							},
							category: {
								type: 'string',
								description:
									'The category of the template. One of `AUTHENTICATION`, `MARKETING`, `UTILITY`, `FREE_SERVICE`.',
							},
							sub_category: {
								type: 'string',
								description:
									'The sub category of the template. Utility templates use `BOOKING_STATUS`, `CALL_PERMISSIONS_REQUEST`, `FLIGHT_DELAY_AND_GATE_CHANGE_ALERT`, `FRAUD_ALERT`, `ORDER_DETAILS`, `ORDER_STATUS`, or `RICH_ORDER_STATUS`. Other values are also returned, for example `CUSTOM` and `PRODUCT_MESSAGE`.',
							},
							previous_category: {
								type: 'string',
								description:
									'The category of the template before Meta changed it. One of `AUTHENTICATION`, `MARKETING`, `UTILITY`, `FREE_SERVICE`.',
							},
							correct_category: {
								type: 'string',
								description:
									'The category Meta determined for the template. One of `AUTHENTICATION`, `MARKETING`, `UTILITY`, `FREE_SERVICE`.',
							},
							parameter_format: {
								type: 'string',
								description:
									'Whether the template uses named or positional variables. One of `NAMED`, `POSITIONAL`.',
							},
							components: {
								type: 'array',
								description: 'The components of the template.',
								items: {
									type: 'object',
									description: 'A template component.',
									properties: {
										type: {
											type: 'string',
											description:
												'The component type. One of `HEADER`, `BODY`, `FOOTER`, `BUTTONS`, `CAROUSEL`, `LIMITED_TIME_OFFER`.',
										},
										format: {
											type: 'string',
											description:
												'The format of a header component. One of `TEXT`, `IMAGE`, `VIDEO`, `DOCUMENT`, `LOCATION`.',
										},
										text: {
											type: 'string',
											description:
												'The text of the component. Variables appear as numbered or named placeholders in double curly braces.',
										},
										add_security_recommendation: {
											type: 'boolean',
											description:
												'Whether an authentication template adds a security recommendation to the body.',
										},
										code_expiration_minutes: {
											type: 'number',
											description:
												'The code expiration time in minutes of an authentication template.',
										},
										buttons: {
											type: 'array',
											description: 'The buttons of a buttons component.',
											items: {
												type: 'object',
												description: 'A template button.',
												properties: {
													type: {
														type: 'string',
														description:
															'The button type. One of `CATALOG`, `COPY_CODE`, `FLOW`, `MPM`, `OTP`, `PHONE_NUMBER`, `QUICK_REPLY`, `URL`.',
													},
													text: {
														type: 'string',
														description: 'The button label.',
													},
													url: {
														type: 'string',
														description:
															'The URL of a URL button. May end with one variable placeholder.',
													},
													phone_number: {
														type: 'string',
														description:
															'The phone number of a phone number button.',
													},
													otp_type: {
														type: 'string',
														description:
															'The one-time password button type of an authentication template. One of `COPY_CODE`, `ONE_TAP`, `ZERO_TAP`.',
													},
													autofill_text: {
														type: 'string',
														description:
															'The autofill button text of a one-tap OTP button.',
													},
													package_name: {
														type: 'string',
														description:
															'The Android package name of a one-tap OTP button.',
													},
													signature_hash: {
														type: 'string',
														description:
															'The Android app signature hash of a one-tap OTP button.',
													},
													flow_id: {
														type: 'string',
														description:
															'The ID of the flow of a flow button.',
													},
													flow_name: {
														type: 'string',
														description:
															'The name of the flow of a flow button.',
													},
													flow_json: {
														type: 'string',
														description:
															'The inline flow JSON of a flow button.',
													},
													flow_action: {
														type: 'string',
														description:
															'The action of a flow button. One of `navigate`, `data_exchange`.',
													},
													navigate_screen: {
														type: 'string',
														description:
															'The ID of the first screen of a flow button with the `navigate` action.',
													},
												},
												required: [],
											},
										},
										example: {
											type: 'object',
											description:
												'Example values of the template variables.',
											properties: {
												header_text: {
													type: 'array',
													description:
														'Example values of the header text variables.',
													items: {
														type: 'string',
														description: 'An example value.',
													},
												},
												header_handle: {
													type: 'array',
													description:
														'Media handles of the header media examples.',
													items: {
														type: 'string',
														description: 'A media handle.',
													},
												},
												header_text_named_params: {
													type: 'array',
													description:
														'Example values of the named header text variables. Used by templates with the `NAMED` parameter format.',
													items: {
														type: 'object',
														description:
															'A named variable and its example value.',
														properties: {
															param_name: {
																type: 'string',
																description:
																	'The name of the variable.',
															},
															example: {
																type: 'string',
																description:
																	'The example value of the variable.',
															},
														},
														required: [],
													},
												},
												body_text: {
													type: 'array',
													description:
														'Example values of the body text variables, as a list of value lists.',
													items: {
														type: 'array',
														description: 'A list of example values.',
														items: {
															type: 'string',
															description: 'An example value.',
														},
													},
												},
												body_text_named_params: {
													type: 'array',
													description:
														'Example values of the named body text variables. Used by templates with the `NAMED` parameter format.',
													items: {
														type: 'object',
														description:
															'A named variable and its example value.',
														properties: {
															param_name: {
																type: 'string',
																description:
																	'The name of the variable.',
															},
															example: {
																type: 'string',
																description:
																	'The example value of the variable.',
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
							rejected_reason: {
								type: 'string',
								description:
									'The reason the template was rejected. `NONE` when it was not rejected. One of `ABUSIVE_CONTENT`, `CATEGORY_NOT_AVAILABLE`, `INCORRECT_CATEGORY`, `INVALID_FORMAT`, `NONE`, `PROMOTIONAL`, `SCAM`, `TAG_CONTENT_MISMATCH`.',
							},
							quality_score: {
								type: 'object',
								description: 'The quality score of the template.',
								properties: {
									score: {
										type: 'string',
										description:
											'The quality rating. One of `GREEN`, `YELLOW`, `RED`, `UNKNOWN`.',
									},
									reason: {
										type: 'string',
										description: 'The reason for the current quality score.',
									},
									reasons: {
										type: 'array',
										description: 'The reasons that affect the quality score.',
										items: {
											type: 'string',
											description: 'A reason that affects the quality score.',
										},
									},
									date: {
										type: 'number',
										description:
											'The Unix timestamp of the quality score evaluation.',
									},
								},
								required: [],
							},
							health_status: {
								type: 'object',
								description:
									'The messaging health of the template and of every account involved in sending it.',
								properties: {
									can_send_message: {
										type: 'string',
										description:
											'Whether messages can be sent with this template, given all entities. `BLOCKED` when any entity is blocked, `LIMITED` when any entity is limited. One of `AVAILABLE`, `LIMITED`, `BLOCKED`.',
									},
									entities: {
										type: 'array',
										description:
											'The health of each entity involved in sending the template.',
										items: {
											type: 'object',
											description: 'The health of one entity.',
											properties: {
												entity_type: {
													type: 'string',
													description:
														'The type of the entity. One of `PHONE_NUMBER`, `MESSAGE_TEMPLATE`, `WABA`, `BUSINESS`, `APP`.',
												},
												id: {
													type: 'string',
													description: 'The ID of the entity.',
												},
												can_send_message: {
													type: 'string',
													description:
														'The messaging health of the entity. One of `AVAILABLE`, `LIMITED`, `BLOCKED`.',
												},
												can_receive_call_sip: {
													type: 'string',
													description:
														'Whether the entity can receive calls over SIP. Returned mainly for phone numbers and apps. One of `AVAILABLE`, `LIMITED`, `BLOCKED`.',
												},
												additional_info: {
													type: 'array',
													description:
														'The limitations of the entity. Returned when the status is `LIMITED`.',
													items: {
														type: 'string',
														description:
															'A description of a limitation.',
													},
												},
												errors: {
													type: 'array',
													description:
														'The reasons the entity is blocked. Returned when the status is `BLOCKED`.',
													items: {
														type: 'object',
														description:
															'A reason the entity is blocked.',
														properties: {
															error_code: {
																type: 'number',
																description:
																	'The error code. For example `141002`.',
															},
															error_description: {
																type: 'string',
																description:
																	'The description of the error.',
															},
															possible_solution: {
																type: 'string',
																description:
																	'A possible solution for the error.',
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
							source: {
								type: 'string',
								description:
									'How the template was created. One of `manual`, `auto_generated`.',
							},
							last_updated_time: {
								type: 'string',
								description: 'When the template was last updated.',
							},
							library_template_name: {
								type: 'string',
								description:
									'The name of the template library template this template was created from.',
							},
							message_send_ttl_seconds: {
								type: 'number',
								description:
									'The time-to-live in seconds of messages sent with this template.',
							},
							display_format: {
								type: 'string',
								description:
									'The display format of the template. For example, `ORDER_DETAILS`.',
							},
							cta_url_link_tracking_opted_out: {
								type: 'boolean',
								description:
									'Whether link tracking of CTA URL buttons is turned off.',
							},
							is_primary_device_delivery_only: {
								type: 'boolean',
								description:
									'Whether messages with this template are delivered to the primary device only.',
							},
							disable_ios_autofill: {
								type: 'boolean',
								description:
									'Whether iOS autofill is turned off for this template.',
							},
							is_sms_fallback_enabled: {
								type: 'boolean',
								description: 'Whether SMS fallback is enabled for this template.',
							},
							degrees_of_freedom_spec: {
								description:
									'The creative degrees of freedom specification of a marketing template.',
							},
							bid_spec: {
								type: 'object',
								description: 'The bid specification of a marketing template.',
								properties: {
									bid_strategy: {
										type: 'string',
										description: 'The bid strategy.',
									},
									bid_amount: {
										type: 'number',
										description: 'The bid amount in currency minor units.',
									},
								},
								required: [],
							},
							ad_account_id: {
								type: 'string',
								description:
									'The ad account ID of a click-to-WhatsApp ad template.',
							},
							ad_adset_id: {
								type: 'string',
								description: 'The ad set ID of a click-to-WhatsApp ad template.',
							},
							ad_campaign_id: {
								type: 'string',
								description:
									'The ad campaign ID of a click-to-WhatsApp ad template.',
							},
							ad_id: {
								type: 'string',
								description: 'The ad ID of a click-to-WhatsApp ad template.',
							},
						},
						required: [],
					},
				},
				paging: {
					type: 'object',
					description: 'The pagination information.',
					properties: {
						cursors: {
							type: 'object',
							description: 'The page cursors.',
							properties: {
								before: {
									type: 'string',
									description:
										'The cursor of the start of this page. Pass it as `before` to get the previous page.',
								},
								after: {
									type: 'string',
									description:
										'The cursor of the end of this page. Pass it as `after` to get the next page.',
								},
							},
							required: [],
						},
						next: {
							type: 'string',
							description: 'The URL of the next page. Missing on the last page.',
						},
						previous: {
							type: 'string',
							description: 'The URL of the previous page. Missing on the first page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'listPhoneNumbers',
		label: 'List phone numbers',
		description: 'Returns the business phone numbers of a WhatsApp Business Account.',
		context:
			'---\nname: listPhoneNumbers\ndescription: Returns the business phone numbers of a WhatsApp Business Account.\n---\n\nReturns the business phone numbers of a WhatsApp Business Account. The `id` of each phone number is the `phone_number_id` used by the other endpoints.\n\n- `waba_id` defaults to the WhatsApp Business Account of the connection.\n- Without `fields`, the default fields are returned. They depend on the account, for example `id`, `display_phone_number`, `verified_name`, `quality_rating`, `code_verification_status`, `platform_type`, `throughput`, `last_onboarded_time`, and `webhook_configuration`. Pass `fields` to get other fields such as `status` or `account_mode`.\n- Results are paged. When `paging.cursors.after` is returned and `paging.next` is present, call again with `after` set to that cursor to get the next page.\n\n[Phone Number Management API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-account/phone-number-management-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				waba_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp Business Account. Omit to use the account of the connection.',
				},
				fields: {
					type: 'string',
					description:
						'The phone number fields to return. Omit to return the default fields, which depend on the account. For example `id`, `display_phone_number`, `verified_name`, `quality_rating`, `code_verification_status`, `platform_type`, `throughput`, `last_onboarded_time`, and `webhook_configuration`.',
					default: '',
					enum: [
						'',
						'id',
						'display_phone_number',
						'verified_name',
						'status',
						'quality_rating',
						'country_code',
						'country_dial_code',
						'code_verification_status',
						'account_mode',
						'host_platform',
						'messaging_limit_tier',
						'is_official_business_account',
						'platform_type',
						'throughput',
						'last_onboarded_time',
						'webhook_configuration',
					],
				},
				filtering: {
					type: 'string',
					description:
						'A JSON-encoded array of filter conditions, each with `field`, `operator`, and `value`. Supported fields: `account_mode`, `messaging_limit_tier`, `is_official_business_account`. For example `[{"field":"account_mode","operator":"EQUAL","value":"LIVE"}]`.',
				},
				sort: {
					type: 'string',
					description:
						'The sort field and direction. Omit to sort by last onboarded time, newest first.',
					default: '',
					enum: [
						'',
						'creation_time_ascending',
						'creation_time_descending',
						'last_onboarded_time_ascending',
						'last_onboarded_time_descending',
					],
				},
				limit: {
					type: 'number',
					description:
						'The maximum number of phone numbers to return per page, from 1 to 100.',
					minimum: 1,
					maximum: 100,
				},
				after: {
					type: 'string',
					description:
						'The cursor of the next page, from `paging.cursors.after` of a previous response.',
				},
				before: {
					type: 'string',
					description:
						'The cursor of the previous page, from `paging.cursors.before` of a previous response.',
				},
			},
			required: [],
		},
		outputSchema: {
			type: 'object',
			properties: {
				data: {
					type: 'array',
					description: 'The phone numbers.',
					items: {
						type: 'object',
						description: 'A business phone number.',
						properties: {
							id: {
								type: 'string',
								description:
									'The ID of the phone number, used as `phone_number_id` by other endpoints.',
							},
							display_phone_number: {
								type: 'string',
								description: 'The phone number in international format.',
							},
							verified_name: {
								type: 'string',
								description: 'The verified business display name.',
							},
							status: {
								type: 'string',
								description:
									'The connection status of the phone number. One of `BANNED`, `CONNECTED`, `DELETED`, `DISCONNECTED`, `FLAGGED`, `MIGRATED`, `PENDING`, `RATE_LIMITED`, `RESTRICTED`.',
							},
							quality_rating: {
								type: 'string',
								description:
									'The quality rating based on recent user feedback. `NA` and `UNKNOWN` mean the rating is not determined yet. One of `GREEN`, `YELLOW`, `RED`, `NA`, `UNKNOWN`.',
							},
							country_code: {
								type: 'string',
								description: 'The ISO 3166-1 alpha-2 country code.',
							},
							country_dial_code: {
								type: 'string',
								description: 'The country calling code.',
							},
							code_verification_status: {
								type: 'string',
								description:
									'Whether the ownership of the phone number is verified. One of `VERIFIED`, `NOT_VERIFIED`, `EXPIRED`.',
							},
							account_mode: {
								type: 'string',
								description:
									'Whether the phone number is live or in the sandbox. One of `LIVE`, `SANDBOX`.',
							},
							host_platform: {
								type: 'string',
								description:
									'The platform that hosts the phone number. One of `CLOUD_API`, `ON_PREMISE`, `NOT_APPLICABLE`.',
							},
							messaging_limit_tier: {
								type: 'string',
								description:
									'The maximum number of unique users the number can message outside a customer service window in 24 hours. One of `TIER_50`, `TIER_250`, `TIER_1K`, `TIER_10K`, `TIER_100K`, `TIER_UNLIMITED`.',
							},
							is_official_business_account: {
								type: 'boolean',
								description:
									'Whether the phone number is an Official Business Account.',
							},
							platform_type: {
								type: 'string',
								description:
									'The API the phone number is registered with. `NOT_APPLICABLE` means the number is not registered with Cloud API or On-Premises API. One of `CLOUD_API`, `ON_PREMISE`, `NOT_APPLICABLE`.',
							},
							throughput: {
								type: 'object',
								description: 'The Cloud API throughput of the phone number.',
								properties: {
									level: {
										type: 'string',
										description:
											'The throughput level. For example `STANDARD`.',
									},
								},
								required: [],
							},
							last_onboarded_time: {
								type: 'string',
								description:
									'When the phone number was added to the WhatsApp Business Account by completing Embedded Signup.',
							},
							webhook_configuration: {
								type: 'object',
								description:
									'The callback URLs that receive the webhooks of the phone number.',
								properties: {
									application: {
										type: 'string',
										description: 'The callback URL of the app.',
									},
									whatsapp_business_account: {
										type: 'string',
										description:
											'The alternate callback URL of the WhatsApp Business Account. Returned only when one is set.',
									},
									phone_number: {
										type: 'string',
										description:
											'The alternate callback URL of the phone number. Returned only when one is set.',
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
					description: 'The pagination information.',
					properties: {
						cursors: {
							type: 'object',
							description: 'The page cursors.',
							properties: {
								before: {
									type: 'string',
									description:
										'The cursor of the start of this page. Pass it as `before` to get the previous page.',
								},
								after: {
									type: 'string',
									description:
										'The cursor of the end of this page. Pass it as `after` to get the next page.',
								},
							},
							required: [],
						},
						next: {
							type: 'string',
							description: 'The URL of the next page. Missing on the last page.',
						},
						previous: {
							type: 'string',
							description: 'The URL of the previous page. Missing on the first page.',
						},
					},
					required: [],
				},
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'registerPhoneNumber',
		label: 'Register phone number',
		description: 'Registers a business phone number for use with Cloud API.',
		context:
			'---\nname: registerPhoneNumber\ndescription: Registers a business phone number for use with Cloud API.\n---\n\nRegisters a business phone number for use with Cloud API. A number must be registered before it can send messages.\n\n- `pin` is the 6-digit two-step verification PIN. If the number already has a PIN, send that PIN. If not, the PIN you send becomes its two-step verification PIN.\n- Local storage (data localization) is not set here. Since Graph API v21.0 it is configured with the Settings API while the number is unregistered, before this call.\n- Meta allows 10 registration requests per phone number in a 72-hour window.\n\n[Phone Number Registration reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/phone-number-registration)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
				pin: {
					type: 'string',
					description:
						'The 6-digit two-step verification PIN for the business phone number. When the number has two-step verification enabled, use its current PIN. Otherwise the PIN you send becomes the two-step verification PIN.',
					pattern: '^[0-9]{6}$',
				},
			},
			required: ['phone_number_id', 'pin'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				success: { type: 'boolean', description: 'Whether the request was successful.' },
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'requestVerificationCode',
		label: 'Request verification code',
		description: 'Sends a verification code for a business phone number by SMS or voice call.',
		context:
			'---\nname: requestVerificationCode\ndescription: Sends a verification code for a business phone number by SMS or voice call.\n---\n\nSends a verification code to a business phone number by SMS or voice call. This is the first step of verifying ownership of the number. Send the received code with the verifyPhoneNumber endpoint.\n\n- Each call delivers a new code to the phone number, so repeated calls are not idempotent.\n- A number that is already verified returns error `136024`. Verification is not needed in that case.\n\n[Phone Number Verification Request Code API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/phone-number-verification-request-code-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
				code_method: {
					type: 'string',
					description: 'How the verification code is delivered to the phone number.',
					enum: ['SMS', 'VOICE'],
				},
				language: {
					type: 'string',
					description:
						'The language and locale of the verification message, for example `en` or `en_US`.',
				},
			},
			required: ['phone_number_id', 'code_method', 'language'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				success: { type: 'boolean', description: 'Whether the request was successful.' },
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'sendMessage',
		label: 'Send a message',
		description:
			'Sends a text, media, location, contact, interactive, template, or reaction message to a WhatsApp user or group.',
		context:
			'---\nname: sendMessage\ndescription: Sends a text, media, location, contact, interactive, template, or reaction message to a WhatsApp user or group.\n---\n\nSends a message from a business phone number to a WhatsApp user (or group). Set `type` and the object of the same name: `text`, `image`, `audio`, `video`, `document`, `sticker`, `location`, `contacts`, `interactive`, `template`, or `reaction`. Fill only the object that matches `type`.\n\n- Send the recipient in `to` (phone number with country code, or group ID) or in `recipient` (business-scoped user ID). One of them is required.\n- Outside a 24-hour customer service window, only `template` messages can be delivered. Use the listMessageTemplates endpoint to find approved template names and languages.\n- Media can be sent by `id` (uploaded media) or by `link` (public URL). One of them is required for each media object.\n- To reply to a message, set `context.message_id`.\n- Only `phone_number_id`, `type`, and the recipient (`to` or `recipient`) are always needed. Fields inside an object such as `text`, `location`, `reaction`, `template`, or `interactive` are required only when that object is provided, so leave every object that does not match `type` empty.\n- A successful response means WhatsApp accepted the message. Delivery and read status arrive later in webhooks.\n\nInteractive messages (`interactive.type`) use these `action` fields:\n\n- `button`: `buttons` (up to 3 reply buttons).\n- `list`: `button` and `sections` with `rows` (up to 10 rows in total).\n- `cta_url`: `name` `cta_url` and `parameters` `{"display_text": "...", "url": "https://..."}`.\n- `flow`: `name` `flow` and `parameters` with `flow_message_version`, `flow_id` or `flow_name`, `flow_cta`, and optional `flow_token`, `flow_action`, `flow_action_payload`.\n- `catalog_message`: `name` `catalog_message` and optional `parameters` `{"thumbnail_product_retailer_id": "..."}`.\n- `product`: `catalog_id` and `product_retailer_id`.\n- `product_list`: `catalog_id` and `sections` with `product_items`; a text `header` is required.\n- `carousel`: `cards`.\n- `location_request_message`: `name` `send_location`.\n- `address_message`: `name` `address_message` and `parameters` with `country`.\n- `call_permission_request` and `voice_call`: `name` of the same value; `voice_call` also takes `parameters` with `display_text` and `ttl_minutes`.\n\nTemplate messages: `template.name` and `template.language.code` are required. Give variable values in `template.components[].parameters`, for example `{"type": "body", "parameters": [{"type": "text", "text": "Jessica"}]}`. Button parameters need `sub_type` and `index`.\n\n[Message API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/message-api)\n[Service messages guide](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number that sends the message (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
				recipient_type: {
					type: 'string',
					description:
						'The type of the recipient. Use `individual` when `to` is a phone number (or `recipient` is set), and `group` when `to` is a group ID.',
					enum: ['individual', 'group'],
				},
				to: {
					type: 'string',
					description:
						'The phone number of the WhatsApp user with country code (for example `+16505551234`), or the group ID when `recipient_type` is `group`. Required unless `recipient` is set.',
				},
				recipient: {
					type: 'string',
					description:
						"The WhatsApp user's [business-scoped user ID (BSUID)](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-scoped-user-ids) or parent BSUID. Used when `to` is not set; when both are set, `to` is used.",
				},
				context: {
					type: 'object',
					description: 'Sends the message as a reply to a previous message.',
					properties: {
						message_id: {
							type: 'string',
							description:
								'The ID (`wamid`) of the message to reply to. Required when `context` is provided.',
						},
					},
					required: [],
				},
				type: {
					type: 'string',
					description:
						'The type of the message. Set the object of the same name (for example `text` for `text`).',
					enum: [
						'text',
						'image',
						'audio',
						'video',
						'document',
						'sticker',
						'location',
						'contacts',
						'interactive',
						'template',
						'reaction',
					],
				},
				text: {
					type: 'object',
					description: 'The text message. Required when `type` is `text`.',
					properties: {
						body: {
							type: 'string',
							description:
								'The message text. URLs are hyperlinked automatically. Maximum 4096 characters. Required when `text` is provided.',
							maximum: 4096,
						},
						preview_url: {
							type: 'boolean',
							description:
								'Whether to show a link preview for the first URL in `body`.',
						},
					},
					required: [],
				},
				image: {
					type: 'object',
					description: 'The image message. Required when `type` is `image`.',
					properties: {
						id: {
							type: 'string',
							description:
								'The ID of an uploaded image file. Required unless `link` is set.',
						},
						link: {
							type: 'string',
							description:
								'The public URL of the image file. Required unless `id` is set. Uploaded media (`id`) is recommended for better performance.',
						},
						caption: {
							type: 'string',
							description: 'The caption of the image. Maximum 1024 characters.',
							maximum: 1024,
						},
					},
					required: [],
				},
				audio: {
					type: 'object',
					description: 'The audio message. Required when `type` is `audio`.',
					properties: {
						id: {
							type: 'string',
							description:
								'The ID of an uploaded audio file. Required unless `link` is set.',
						},
						link: {
							type: 'string',
							description:
								'The public URL of the audio file. Required unless `id` is set. Uploaded media (`id`) is recommended for better performance.',
						},
						voice: {
							type: 'boolean',
							description:
								'Set to `true` to send a voice message. Voice messages must be OGG files encoded with the OPUS codec. Omit or set to `false` for a basic audio message.',
						},
					},
					required: [],
				},
				video: {
					type: 'object',
					description: 'The video message. Required when `type` is `video`.',
					properties: {
						id: {
							type: 'string',
							description:
								'The ID of an uploaded video file. Required unless `link` is set.',
						},
						link: {
							type: 'string',
							description:
								'The public URL of the video file. Required unless `id` is set. Uploaded media (`id`) is recommended for better performance.',
						},
						caption: {
							type: 'string',
							description: 'The caption of the video. Maximum 1024 characters.',
							maximum: 1024,
						},
					},
					required: [],
				},
				document: {
					type: 'object',
					description: 'The document message. Required when `type` is `document`.',
					properties: {
						id: {
							type: 'string',
							description:
								'The ID of an uploaded document file. Required unless `link` is set.',
						},
						link: {
							type: 'string',
							description:
								'The public URL of the document file. Required unless `id` is set. Uploaded media (`id`) is recommended for better performance.',
						},
						caption: {
							type: 'string',
							description: 'The caption of the document. Maximum 1024 characters.',
							maximum: 1024,
						},
						filename: {
							type: 'string',
							description:
								'The filename with extension, for example `invoice.pdf`. WhatsApp shows a file type icon based on the extension.',
						},
					},
					required: [],
				},
				sticker: {
					type: 'object',
					description: 'The sticker message. Required when `type` is `sticker`.',
					properties: {
						id: {
							type: 'string',
							description:
								'The ID of an uploaded sticker file. Required unless `link` is set.',
						},
						link: {
							type: 'string',
							description:
								'The public URL of the sticker file. Required unless `id` is set. Uploaded media (`id`) is recommended for better performance.',
						},
					},
					required: [],
				},
				location: {
					type: 'object',
					description: 'The location message. Required when `type` is `location`.',
					properties: {
						latitude: {
							type: 'number',
							description:
								'The latitude of the location. Required when `location` is provided.',
							minimum: -90,
							maximum: 90,
						},
						longitude: {
							type: 'number',
							description:
								'The longitude of the location. Required when `location` is provided.',
							minimum: -180,
							maximum: 180,
						},
						name: { type: 'string', description: 'The name of the location.' },
						address: { type: 'string', description: 'The address of the location.' },
					},
					required: [],
				},
				contacts: {
					type: 'array',
					description: 'The contact cards to send. Required when `type` is `contacts`.',
					items: {
						type: 'object',
						description: 'A contact card.',
						properties: {
							addresses: {
								type: 'array',
								description: 'The addresses of the contact.',
								items: {
									type: 'object',
									description: 'An address of the contact.',
									properties: {
										street: {
											type: 'string',
											description: 'The street and number.',
										},
										city: { type: 'string', description: 'The city.' },
										state: {
											type: 'string',
											description: 'The state or region.',
										},
										zip: { type: 'string', description: 'The postal code.' },
										country: {
											type: 'string',
											description: 'The full country name.',
										},
										country_code: {
											type: 'string',
											description:
												'The two-letter ISO country code, for example `US`.',
										},
										type: {
											type: 'string',
											description: 'The type of the address.',
											default: '',
											enum: ['', 'HOME', 'WORK'],
										},
									},
									required: [],
								},
							},
							birthday: {
								type: 'string',
								description: 'The birthday of the contact in `YYYY-MM-DD` format.',
							},
							emails: {
								type: 'array',
								description: 'The email addresses of the contact.',
								items: {
									type: 'object',
									description: 'An email address of the contact.',
									properties: {
										email: {
											type: 'string',
											description: 'The email address.',
										},
										type: {
											type: 'string',
											description: 'The type of the email address.',
											default: '',
											enum: ['', 'HOME', 'WORK'],
										},
									},
									required: [],
								},
							},
							name: {
								type: 'object',
								description:
									'The name of the contact. `formatted_name` is required.',
								properties: {
									formatted_name: {
										type: 'string',
										description:
											'The full name as it should appear on the contact card. Required.',
									},
									first_name: { type: 'string', description: 'The first name.' },
									last_name: { type: 'string', description: 'The last name.' },
									middle_name: {
										type: 'string',
										description: 'The middle name.',
									},
									suffix: {
										type: 'string',
										description: 'The name suffix, for example `Jr.`.',
									},
									prefix: {
										type: 'string',
										description: 'The name prefix, for example `Dr.`.',
									},
								},
								required: [],
							},
							org: {
								type: 'object',
								description: 'The organization of the contact.',
								properties: {
									company: { type: 'string', description: 'The company name.' },
									department: { type: 'string', description: 'The department.' },
								},
								required: [],
							},
							phones: {
								type: 'array',
								description: 'The phone numbers of the contact.',
								items: {
									type: 'object',
									description: 'A phone number of the contact.',
									properties: {
										phone: {
											type: 'string',
											description:
												'The phone number, for example `+16505551234`.',
										},
										type: {
											type: 'string',
											description: 'The type of the phone number.',
											default: '',
											enum: ['', 'CELL', 'MAIN', 'IPHONE', 'HOME', 'WORK'],
										},
										wa_id: {
											type: 'string',
											description:
												'The WhatsApp ID of the phone number. When set, WhatsApp shows Message and Call buttons on the contact card.',
										},
									},
									required: [],
								},
							},
							urls: {
								type: 'array',
								description: 'The website URLs of the contact.',
								items: {
									type: 'object',
									description: 'A website of the contact.',
									properties: {
										url: { type: 'string', description: 'The website URL.' },
										type: {
											type: 'string',
											description: 'The type of the website.',
											default: '',
											enum: ['', 'HOME', 'WORK'],
										},
									},
									required: [],
								},
							},
						},
						required: ['name'],
					},
				},
				interactive: {
					type: 'object',
					description: 'The interactive message. Required when `type` is `interactive`.',
					properties: {
						type: {
							type: 'string',
							description:
								'The type of the interactive message. It determines which `action` fields are used. Required when `interactive` is provided.',
							default: '',
							enum: [
								'',
								'button',
								'list',
								'cta_url',
								'flow',
								'catalog_message',
								'product',
								'product_list',
								'carousel',
								'location_request_message',
								'address_message',
								'call_permission_request',
								'voice_call',
							],
						},
						header: {
							type: 'object',
							description:
								'The header of the message. Supported by `button`, `list` (text only), `cta_url`, `flow`, and `product_list` (text only, required) messages.',
							properties: {
								type: {
									type: 'string',
									description:
										'The type of the header. Required when `interactive.header` is provided.',
									default: '',
									enum: ['', 'text', 'image', 'video', 'document'],
								},
								text: {
									type: 'string',
									description:
										'The header text. Required when the header `type` is `text`. Maximum 60 characters.',
									maximum: 60,
								},
								sub_text: {
									type: 'string',
									description: 'The secondary header text.',
								},
								image: {
									type: 'object',
									description:
										'The header image. Required when the header `type` is `image`.',
									properties: {
										id: {
											type: 'string',
											description:
												'The ID of an uploaded image file. Required unless `link` is set.',
										},
										link: {
											type: 'string',
											description:
												'The public URL of the image file. Required unless `id` is set.',
										},
									},
									required: [],
								},
								video: {
									type: 'object',
									description:
										'The header video. Required when the header `type` is `video`.',
									properties: {
										id: {
											type: 'string',
											description:
												'The ID of an uploaded video file. Required unless `link` is set.',
										},
										link: {
											type: 'string',
											description:
												'The public URL of the video file. Required unless `id` is set.',
										},
									},
									required: [],
								},
								document: {
									type: 'object',
									description:
										'The header document. Required when the header `type` is `document`.',
									properties: {
										id: {
											type: 'string',
											description:
												'The ID of an uploaded document file. Required unless `link` is set.',
										},
										link: {
											type: 'string',
											description:
												'The public URL of the document file. Required unless `id` is set.',
										},
										filename: {
											type: 'string',
											description:
												'The filename with extension, for example `menu.pdf`.',
										},
									},
									required: [],
								},
							},
							required: [],
						},
						body: {
							type: 'object',
							description:
								'The body of the message. Required for all types except `product`, where it is optional.',
							properties: {
								text: {
									type: 'string',
									description:
										'The body text. URLs and emojis are supported. Maximum 1024 characters (4096 for `list` messages). Required when `interactive.body` is provided.',
									maximum: 4096,
								},
							},
							required: [],
						},
						footer: {
							type: 'object',
							description: 'The footer of the message.',
							properties: {
								text: {
									type: 'string',
									description:
										'The footer text. Maximum 60 characters. Required when `interactive.footer` is provided.',
									maximum: 60,
								},
							},
							required: [],
						},
						action: {
							type: 'object',
							description:
								'The action of the message. The fields to set depend on the interactive `type`; see the endpoint context. Required when `interactive` is provided.',
							properties: {
								name: {
									type: 'string',
									description:
										'The action name. Required for `cta_url` (`cta_url`), `flow` (`flow`), `catalog_message` (`catalog_message`), `location_request_message` (`send_location`), `address_message` (`address_message`), `call_permission_request` (`call_permission_request`), and `voice_call` (`voice_call`).',
								},
								button: {
									type: 'string',
									description:
										'The label of the button that opens the list. Required for `list` messages. Maximum 20 characters.',
									maximum: 20,
								},
								buttons: {
									type: 'array',
									description:
										'The reply buttons. Required for `button` messages. Maximum 3 buttons.',
									items: {
										type: 'object',
										description: 'A reply button.',
										properties: {
											type: {
												type: 'string',
												description: 'The button type.',
												enum: ['reply'],
											},
											reply: {
												type: 'object',
												description: 'The reply button.',
												properties: {
													id: {
														type: 'string',
														description:
															'A unique identifier of the button, returned in the webhook when the user taps it. Maximum 256 characters.',
														maximum: 256,
													},
												},
												required: ['id', 'title'],
											},
										},
										required: ['type', 'reply'],
									},
									maxItems: 3,
								},
								sections: {
									type: 'array',
									description:
										'The sections of a `list` or `product_list` message. Maximum 10 sections.',
									items: {
										type: 'object',
										description: 'A section of the list.',
										properties: {
											rows: {
												type: 'array',
												description:
													'The rows of a `list` message section. Maximum 10 rows across all sections.',
												items: {
													type: 'object',
													description: 'A row of the list.',
													properties: {
														id: {
															type: 'string',
															description:
																'A unique identifier of the row, returned in the webhook when the user selects it. Maximum 200 characters.',
															maximum: 200,
														},
														description: {
															type: 'string',
															description:
																'The row description. Maximum 72 characters.',
															maximum: 72,
														},
													},
													required: ['id', 'title'],
												},
												maxItems: 10,
											},
											product_items: {
												type: 'array',
												description:
													'The products of a `product_list` message section.',
												items: {
													type: 'object',
													description: 'A product from the catalog.',
													properties: {
														product_retailer_id: {
															type: 'string',
															description:
																'The ID (SKU) of the product in the catalog.',
														},
													},
													required: ['product_retailer_id'],
												},
											},
										},
										required: [],
									},
									maxItems: 10,
								},
								catalog_id: {
									type: 'string',
									description:
										'The ID of the catalog connected to the WhatsApp Business Account. Required for `product` and `product_list` messages.',
								},
								product_retailer_id: {
									type: 'string',
									description:
										'The ID (SKU) of the product in the catalog. Required for `product` messages.',
								},
								cards: {
									description:
										'The cards of a `carousel` message, as an array of card objects with `card_index`, `type`, `header`, `body`, and `action`. See [Media carousel messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/interactive-media-carousel-messages).',
								},
								parameters: {
									description:
										'The action parameters as an object. Its shape depends on the type: `cta_url` uses `display_text` and `url`; `flow` uses `flow_message_version`, `flow_id` or `flow_name`, `flow_cta`, `flow_token`, `flow_action`, and `flow_action_payload`; `catalog_message` uses `thumbnail_product_retailer_id`; `address_message` uses `country` and optional `values`, `saved_addresses`, and `validation_errors`; `voice_call` uses `display_text` and `ttl_minutes`.',
								},
							},
							required: [],
						},
					},
					required: [],
				},
				template: {
					type: 'object',
					description: 'The message template. Required when `type` is `template`.',
					properties: {
						name: {
							type: 'string',
							description:
								'The name of an approved message template. Use the listMessageTemplates endpoint to find it. Required when `template` is provided.',
						},
						language: {
							type: 'object',
							description:
								'The language of the template. Required when `template` is provided.',
							properties: {
								code: {
									type: 'string',
									description:
										'The [language and locale code](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/supported-languages) of the template, for example `en_US`. Required when `template.language` is provided.',
								},
								policy: {
									type: 'string',
									description:
										'The language policy. Only `deterministic` is supported.',
									default: '',
									enum: ['', 'deterministic'],
								},
							},
							required: [],
						},
						components: {
							type: 'array',
							description:
								'The values for the template variables, buttons, and media. Omit when the template has no variables.',
							items: {
								type: 'object',
								description: 'A template component with its parameter values.',
								properties: {
									type: {
										type: 'string',
										description: 'The component the parameters belong to.',
										enum: [
											'header',
											'body',
											'button',
											'limited_time_offer',
											'carousel',
										],
									},
									sub_type: {
										type: 'string',
										description:
											'The button type. Required when the component `type` is `button`, for example `quick_reply`, `url`, `copy_code`, `flow`, `catalog`, `mpm`, or `voice_call`.',
									},
									index: {
										type: 'number',
										description:
											'The position of the button in the template, starting at 0. Required when the component `type` is `button`.',
										minimum: 0,
										maximum: 9,
									},
									parameters: {
										type: 'array',
										description:
											'The parameter values, in the order of the variables in the component.',
										items: {
											type: 'object',
											description: 'A parameter value.',
											properties: {
												type: {
													type: 'string',
													description: 'The type of the parameter value.',
													enum: [
														'text',
														'currency',
														'date_time',
														'image',
														'video',
														'document',
														'location',
														'payload',
														'coupon_code',
														'limited_time_offer',
														'action',
													],
												},
												parameter_name: {
													type: 'string',
													description:
														'The variable name, for templates that use named parameters (for example `first_name`). Omit for positional parameters.',
												},
												text: {
													type: 'string',
													description:
														'The text value. Required when the parameter `type` is `text`. For URL button variables, percent-encode special characters.',
												},
												currency: {
													type: 'object',
													description:
														'The currency value. Required when the parameter `type` is `currency`.',
													properties: {
														fallback_value: {
															type: 'string',
															description:
																'The text shown when the currency cannot be localized. Required when `currency` is provided.',
														},
														code: {
															type: 'string',
															description:
																'The ISO 4217 currency code, for example `USD`. Required when `currency` is provided.',
														},
														amount_1000: {
															type: 'number',
															description:
																'The amount multiplied by 1000, for example `100990` for 100.99. Required when `currency` is provided.',
														},
													},
													required: [],
												},
												date_time: {
													type: 'object',
													description:
														'The date and time value. Required when the parameter `type` is `date_time`.',
													properties: {
														fallback_value: {
															type: 'string',
															description:
																'The date and time text to show. Required when `date_time` is provided.',
														},
													},
													required: [],
												},
												image: {
													type: 'object',
													description:
														'The header image. Required when the parameter `type` is `image`.',
													properties: {
														id: {
															type: 'string',
															description:
																'The ID of an uploaded image file. Required unless `link` is set.',
														},
														link: {
															type: 'string',
															description:
																'The public URL of the image file. Required unless `id` is set.',
														},
													},
													required: [],
												},
												video: {
													type: 'object',
													description:
														'The header video. Required when the parameter `type` is `video`.',
													properties: {
														id: {
															type: 'string',
															description:
																'The ID of an uploaded video file. Required unless `link` is set.',
														},
														link: {
															type: 'string',
															description:
																'The public URL of the video file. Required unless `id` is set.',
														},
													},
													required: [],
												},
												document: {
													type: 'object',
													description:
														'The header document. Required when the parameter `type` is `document`.',
													properties: {
														id: {
															type: 'string',
															description:
																'The ID of an uploaded document file. Required unless `link` is set.',
														},
														link: {
															type: 'string',
															description:
																'The public URL of the document file. Required unless `id` is set.',
														},
														filename: {
															type: 'string',
															description:
																'The filename with extension, for example `menu.pdf`.',
														},
													},
													required: [],
												},
												location: {
													type: 'object',
													description:
														'The header location. Required when the parameter `type` is `location`.',
													properties: {
														latitude: {
															type: 'number',
															description:
																'The latitude of the location. Required when `location` is provided.',
															minimum: -90,
															maximum: 90,
														},
														longitude: {
															type: 'number',
															description:
																'The longitude of the location. Required when `location` is provided.',
															minimum: -180,
															maximum: 180,
														},
														name: {
															type: 'string',
															description:
																'The name of the location.',
														},
														address: {
															type: 'string',
															description:
																'The address of the location.',
														},
													},
													required: [],
												},
												payload: {
													type: 'string',
													description:
														'The developer-defined payload returned in the webhook when a quick reply button is tapped. Required when the parameter `type` is `payload`.',
												},
												coupon_code: {
													type: 'string',
													description:
														'The coupon code copied by a copy code button. Required when the parameter `type` is `coupon_code`. Maximum 15 characters.',
													maximum: 15,
												},
												limited_time_offer: {
													type: 'object',
													description:
														'The offer expiration. Required when the parameter `type` is `limited_time_offer`.',
													properties: {
														expiration_time_ms: {
															type: 'number',
															description:
																'The offer expiration as a Unix timestamp in milliseconds.',
														},
													},
													required: [],
												},
												action: {
													description:
														'The action object of a `catalog`, `mpm`, or `flow` button, for example `{"thumbnail_product_retailer_id": "SKU-1"}` or `{"flow_token": "TOKEN"}`. Required when the parameter `type` is `action`.',
												},
											},
											required: ['type'],
										},
									},
									cards: {
										description:
											'The cards of a carousel template, as an array of objects with `card_index` and `components`. Required when the component `type` is `carousel`.',
									},
								},
								required: ['type'],
							},
						},
					},
					required: [],
				},
				reaction: {
					type: 'object',
					description: 'The reaction message. Required when `type` is `reaction`.',
					properties: {
						message_id: {
							type: 'string',
							description:
								'The ID (`wamid`) of the received message to react to. The message must be at most 30 days old. Required when `reaction` is provided.',
						},
						emoji: {
							type: 'string',
							description:
								'The emoji to apply, as the emoji itself or its Unicode escape sequence, for example `\\uD83D\\uDE00`. Required when `reaction` is provided.',
						},
					},
					required: [],
				},
			},
			required: ['phone_number_id', 'recipient_type', 'type'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				messaging_product: {
					type: 'string',
					description: 'The messaging product. Always `whatsapp`.',
				},
				contacts: {
					type: 'array',
					description: 'The recipients of the message.',
					items: {
						type: 'object',
						description: 'A recipient of the message.',
						properties: {
							input: {
								type: 'string',
								description: 'The phone number or ID sent in the request.',
							},
							wa_id: {
								type: 'string',
								description: 'The WhatsApp ID of the recipient.',
							},
							user_id: {
								type: 'string',
								description:
									'The business-scoped user ID (BSUID) of the recipient.',
							},
							parent_user_id: {
								type: 'string',
								description: 'The parent business-scoped user ID of the recipient.',
							},
						},
						required: [],
					},
				},
				messages: {
					type: 'array',
					description: 'The messages that were sent.',
					items: {
						type: 'object',
						description: 'A sent message.',
						properties: {
							id: { type: 'string', description: 'The ID (`wamid`) of the message.' },
							group_id: {
								type: 'string',
								description: 'The ID of the group the message was sent to.',
							},
							message_status: {
								type: 'string',
								description:
									'The status of the message after it was accepted. One of `accepted`, `held_for_quality_assessment`, `paused`.',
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
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'updateBusinessProfile',
		label: 'Update business profile',
		description: 'Updates the WhatsApp business profile of a business phone number.',
		context:
			'---\nname: updateBusinessProfile\ndescription: Updates the WhatsApp business profile of a business phone number.\n---\n\nUpdates the WhatsApp business profile of a business phone number. Only the fields you send are changed; omitted fields keep their current values.\n\n- `vertical` is the business category. Send an empty string to clear the category.\n- `websites` replaces the whole list of websites. To keep an existing website, include it again. Call the getBusinessProfile endpoint first to read the current values.\n- `profile_picture_handle` must come from the Resumable Upload API of the Meta app. Uploading the image itself is not available through these endpoints.\n- `about` can be set only while the phone number is registered with the Cloud API. For an unregistered number the API returns error 131009 ("Call /v1/settings/profile endpoint to set About field."); register the number with the registerPhoneNumber endpoint first. The `/v1/settings/profile` route belongs to the On-Premises API and is not available.\n\n[WhatsApp Business Profile API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/whatsapp-business-profile-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
		annotations: {
			readOnlyHint: false,
			destructiveHint: false,
			idempotentHint: true,
			openWorldHint: false,
			arbitraryCallHint: false,
		},
		inputSchema: {
			type: 'object',
			properties: {
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
				about: {
					type: 'string',
					description:
						"The text shown in the business profile's About section. 1 to 139 characters. Emojis are supported, Markdown is not. Can be set only while the phone number is registered (see the registerPhoneNumber endpoint).",
					minimum: 1,
					maximum: 139,
				},
				address: {
					type: 'string',
					description: 'The address of the business. Maximum 256 characters.',
					maximum: 256,
				},
				description: {
					type: 'string',
					description: 'The description of the business. Maximum 512 characters.',
					maximum: 512,
				},
				email: {
					type: 'string',
					description:
						'The contact email address of the business. Maximum 128 characters.',
					maximum: 128,
				},
				profile_picture_handle: {
					type: 'string',
					description:
						'The handle of an image uploaded with the [Resumable Upload API](https://developers.facebook.com/docs/graph-api/guides/upload), used as the new profile picture.',
				},
				vertical: {
					type: 'string',
					description:
						'The industry of the business. Send an empty string to clear the category.',
					default: '',
					enum: [
						'',
						'OTHER',
						'AUTO',
						'BEAUTY',
						'APPAREL',
						'EDU',
						'ENTERTAIN',
						'EVENT_PLAN',
						'FINANCE',
						'GROCERY',
						'GOVT',
						'HOTEL',
						'HEALTH',
						'NONPROFIT',
						'PROF_SERVICES',
						'RETAIL',
						'TRAVEL',
						'RESTAURANT',
						'ALCOHOL',
						'ONLINE_GAMBLING',
						'PHYSICAL_GAMBLING',
						'OTC_DRUGS',
					],
				},
				websites: {
					type: 'array',
					description:
						'The websites of the business. Maximum 2 websites. Each URL must start with `http://` or `https://` and have at most 256 characters. The list replaces the current websites.',
					items: {
						type: 'string',
						description:
							'A website URL of the business, starting with `http://` or `https://`. Maximum 256 characters.',
					},
					maxItems: 2,
				},
			},
			required: ['phone_number_id'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				success: { type: 'boolean', description: 'Whether the request was successful.' },
			},
			required: [],
		},
	},
	{
		appName: 'whatsapp-business-cloud',
		appVersion: 1,
		endpointName: 'verifyPhoneNumber',
		label: 'Verify phone number',
		description:
			'Verifies ownership of a business phone number with the code received by SMS or voice call.',
		context:
			'---\nname: verifyPhoneNumber\ndescription: Verifies ownership of a business phone number with the code received by SMS or voice call.\n---\n\nVerifies ownership of a business phone number with the code that the requestVerificationCode endpoint delivered by SMS or voice call. This is the second step of phone number verification.\n\n- Request a code first with the requestVerificationCode endpoint. An expired or wrong code returns an error.\n\n[Verify Code API reference](https://developers.facebook.com/documentation/business-messaging/whatsapp/reference/whatsapp-business-phone-number/verify-code-api)\n',
		accounts: { 'whatsapp-business-cloud': { scope: [] } },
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
				phone_number_id: {
					type: 'string',
					description:
						'The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.',
				},
				code: {
					type: 'string',
					description:
						'The verification code received by SMS or voice call after calling the requestVerificationCode endpoint. Send the digits only, without hyphens.',
				},
			},
			required: ['phone_number_id', 'code'],
		},
		outputSchema: {
			type: 'object',
			properties: {
				success: { type: 'boolean', description: 'Whether the request was successful.' },
				id: {
					type: 'string',
					description: 'The ID of the phone number that was verified.',
				},
			},
			required: [],
		},
	},
];
