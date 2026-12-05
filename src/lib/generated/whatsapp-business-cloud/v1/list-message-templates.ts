// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListMessageTemplatesInput = {
	/**
	 * The ID of the WhatsApp Business Account. Omit to use the account of the connection.
	 */
	waba_id?: string;
	/**
	 * The template fields to return. Omit to return the default fields (`name`, `components`, `language`, `status`, `category`, `id`, and others chosen by Meta).
	 */
	fields?:
		| ''
		| 'id'
		| 'name'
		| 'language'
		| 'status'
		| 'category'
		| 'sub_category'
		| 'components'
		| 'parameter_format'
		| 'previous_category'
		| 'correct_category'
		| 'rejected_reason'
		| 'quality_score'
		| 'health_status'
		| 'source'
		| 'last_updated_time'
		| 'library_template_name'
		| 'message_send_ttl_seconds'
		| 'display_format'
		| 'cta_url_link_tracking_opted_out'
		| 'is_primary_device_delivery_only'
		| 'is_sms_fallback_enabled'
		| 'degrees_of_freedom_spec'
		| 'bid_spec'
		| 'ad_account_id'
		| 'ad_adset_id'
		| 'ad_campaign_id'
		| 'ad_id';
	/**
	 * Returns templates whose name matches this value.
	 */
	name?: string;
	/**
	 * Returns templates whose content matches this value.
	 */
	content?: string;
	/**
	 * Returns templates whose name or content matches this value.
	 */
	name_or_content?: string;
	/**
	 * Returns templates in these language codes, for example `en_US`.
	 *
	 * Items: A template language and locale code.
	 */
	language?: string[];
	/**
	 * Returns templates in these categories.
	 */
	category?: '' | 'AUTHENTICATION' | 'MARKETING' | 'UTILITY' | 'FREE_SERVICE';
	/**
	 * Returns templates with these review statuses.
	 */
	status?:
		| ''
		| 'APPROVED'
		| 'ARCHIVED'
		| 'DELETED'
		| 'DISABLED'
		| 'IN_APPEAL'
		| 'LIMIT_EXCEEDED'
		| 'PAUSED'
		| 'PENDING'
		| 'PENDING_DELETION'
		| 'REJECTED';
	/**
	 * Returns templates with these quality scores.
	 */
	quality_score?: '' | 'GREEN' | 'YELLOW' | 'RED' | 'UNKNOWN';
	/**
	 * Returns templates last updated at or after this Unix timestamp in seconds.
	 */
	since?: number;
	/**
	 * Returns templates last updated at or before this Unix timestamp in seconds.
	 */
	until?: number;
	/**
	 * The maximum number of templates to return per page.
	 */
	limit?: number;
	/**
	 * The cursor of the next page, from `paging.cursors.after` of a previous response.
	 */
	after?: string;
	/**
	 * The cursor of the previous page, from `paging.cursors.before` of a previous response.
	 */
	before?: string;
};

export type ListMessageTemplatesOutput = {
	/**
	 * The message templates.
	 *
	 * Items: A message template.
	 */
	data?: {
		/**
		 * The ID of the template.
		 */
		id?: string;
		/**
		 * The name of the template, used as `template.name` when sending a message.
		 */
		name?: string;
		/**
		 * The language and locale code of the template, used as `template.language.code` when sending a message.
		 */
		language?: string;
		/**
		 * The review status of the template. Only `APPROVED` templates can be sent. One of `APPROVED`, `ARCHIVED`, `DELETED`, `DISABLED`, `IN_APPEAL`, `LIMIT_EXCEEDED`, `PAUSED`, `PENDING`, `PENDING_DELETION`, `REJECTED`.
		 */
		status?: string;
		/**
		 * The category of the template. One of `AUTHENTICATION`, `MARKETING`, `UTILITY`, `FREE_SERVICE`.
		 */
		category?: string;
		/**
		 * The sub category of the template. Utility templates use `BOOKING_STATUS`, `CALL_PERMISSIONS_REQUEST`, `FLIGHT_DELAY_AND_GATE_CHANGE_ALERT`, `FRAUD_ALERT`, `ORDER_DETAILS`, `ORDER_STATUS`, or `RICH_ORDER_STATUS`. Other values are also returned, for example `CUSTOM` and `PRODUCT_MESSAGE`.
		 */
		sub_category?: string;
		/**
		 * The category of the template before Meta changed it. One of `AUTHENTICATION`, `MARKETING`, `UTILITY`, `FREE_SERVICE`.
		 */
		previous_category?: string;
		/**
		 * The category Meta determined for the template. One of `AUTHENTICATION`, `MARKETING`, `UTILITY`, `FREE_SERVICE`.
		 */
		correct_category?: string;
		/**
		 * Whether the template uses named or positional variables. One of `NAMED`, `POSITIONAL`.
		 */
		parameter_format?: string;
		/**
		 * The components of the template.
		 *
		 * Items: A template component.
		 */
		components?: {
			/**
			 * The component type. One of `HEADER`, `BODY`, `FOOTER`, `BUTTONS`, `CAROUSEL`, `LIMITED_TIME_OFFER`.
			 */
			type?: string;
			/**
			 * The format of a header component. One of `TEXT`, `IMAGE`, `VIDEO`, `DOCUMENT`, `LOCATION`.
			 */
			format?: string;
			/**
			 * The text of the component. Variables appear as numbered or named placeholders in double curly braces.
			 */
			text?: string;
			/**
			 * Whether an authentication template adds a security recommendation to the body.
			 */
			add_security_recommendation?: boolean;
			/**
			 * The code expiration time in minutes of an authentication template.
			 */
			code_expiration_minutes?: number;
			/**
			 * The buttons of a buttons component.
			 *
			 * Items: A template button.
			 */
			buttons?: {
				/**
				 * The button type. One of `CATALOG`, `COPY_CODE`, `FLOW`, `MPM`, `OTP`, `PHONE_NUMBER`, `QUICK_REPLY`, `URL`.
				 */
				type?: string;
				/**
				 * The button label.
				 */
				text?: string;
				/**
				 * The URL of a URL button. May end with one variable placeholder.
				 */
				url?: string;
				/**
				 * The phone number of a phone number button.
				 */
				phone_number?: string;
				/**
				 * The one-time password button type of an authentication template. One of `COPY_CODE`, `ONE_TAP`, `ZERO_TAP`.
				 */
				otp_type?: string;
				/**
				 * The autofill button text of a one-tap OTP button.
				 */
				autofill_text?: string;
				/**
				 * The Android package name of a one-tap OTP button.
				 */
				package_name?: string;
				/**
				 * The Android app signature hash of a one-tap OTP button.
				 */
				signature_hash?: string;
				/**
				 * The ID of the flow of a flow button.
				 */
				flow_id?: string;
				/**
				 * The name of the flow of a flow button.
				 */
				flow_name?: string;
				/**
				 * The inline flow JSON of a flow button.
				 */
				flow_json?: string;
				/**
				 * The action of a flow button. One of `navigate`, `data_exchange`.
				 */
				flow_action?: string;
				/**
				 * The ID of the first screen of a flow button with the `navigate` action.
				 */
				navigate_screen?: string;
			}[];
			/**
			 * Example values of the template variables.
			 */
			example?: {
				/**
				 * Example values of the header text variables.
				 *
				 * Items: An example value.
				 */
				header_text?: string[];
				/**
				 * Media handles of the header media examples.
				 *
				 * Items: A media handle.
				 */
				header_handle?: string[];
				/**
				 * Example values of the named header text variables. Used by templates with the `NAMED` parameter format.
				 *
				 * Items: A named variable and its example value.
				 */
				header_text_named_params?: {
					/**
					 * The name of the variable.
					 */
					param_name?: string;
					/**
					 * The example value of the variable.
					 */
					example?: string;
				}[];
				/**
				 * Example values of the body text variables, as a list of value lists.
				 */
				body_text?: string[][];
				/**
				 * Example values of the named body text variables. Used by templates with the `NAMED` parameter format.
				 *
				 * Items: A named variable and its example value.
				 */
				body_text_named_params?: {
					/**
					 * The name of the variable.
					 */
					param_name?: string;
					/**
					 * The example value of the variable.
					 */
					example?: string;
				}[];
			};
		}[];
		/**
		 * The reason the template was rejected. `NONE` when it was not rejected. One of `ABUSIVE_CONTENT`, `CATEGORY_NOT_AVAILABLE`, `INCORRECT_CATEGORY`, `INVALID_FORMAT`, `NONE`, `PROMOTIONAL`, `SCAM`, `TAG_CONTENT_MISMATCH`.
		 */
		rejected_reason?: string;
		/**
		 * The quality score of the template.
		 */
		quality_score?: {
			/**
			 * The quality rating. One of `GREEN`, `YELLOW`, `RED`, `UNKNOWN`.
			 */
			score?: string;
			/**
			 * The reason for the current quality score.
			 */
			reason?: string;
			/**
			 * The reasons that affect the quality score.
			 *
			 * Items: A reason that affects the quality score.
			 */
			reasons?: string[];
			/**
			 * The Unix timestamp of the quality score evaluation.
			 */
			date?: number;
		};
		/**
		 * The messaging health of the template and of every account involved in sending it.
		 */
		health_status?: {
			/**
			 * Whether messages can be sent with this template, given all entities. `BLOCKED` when any entity is blocked, `LIMITED` when any entity is limited. One of `AVAILABLE`, `LIMITED`, `BLOCKED`.
			 */
			can_send_message?: string;
			/**
			 * The health of each entity involved in sending the template.
			 *
			 * Items: The health of one entity.
			 */
			entities?: {
				/**
				 * The type of the entity. One of `PHONE_NUMBER`, `MESSAGE_TEMPLATE`, `WABA`, `BUSINESS`, `APP`.
				 */
				entity_type?: string;
				/**
				 * The ID of the entity.
				 */
				id?: string;
				/**
				 * The messaging health of the entity. One of `AVAILABLE`, `LIMITED`, `BLOCKED`.
				 */
				can_send_message?: string;
				/**
				 * Whether the entity can receive calls over SIP. Returned mainly for phone numbers and apps. One of `AVAILABLE`, `LIMITED`, `BLOCKED`.
				 */
				can_receive_call_sip?: string;
				/**
				 * The limitations of the entity. Returned when the status is `LIMITED`.
				 *
				 * Items: A description of a limitation.
				 */
				additional_info?: string[];
				/**
				 * The reasons the entity is blocked. Returned when the status is `BLOCKED`.
				 *
				 * Items: A reason the entity is blocked.
				 */
				errors?: {
					/**
					 * The error code. For example `141002`.
					 */
					error_code?: number;
					/**
					 * The description of the error.
					 */
					error_description?: string;
					/**
					 * A possible solution for the error.
					 */
					possible_solution?: string;
				}[];
			}[];
		};
		/**
		 * How the template was created. One of `manual`, `auto_generated`.
		 */
		source?: string;
		/**
		 * When the template was last updated.
		 */
		last_updated_time?: string;
		/**
		 * The name of the template library template this template was created from.
		 */
		library_template_name?: string;
		/**
		 * The time-to-live in seconds of messages sent with this template.
		 */
		message_send_ttl_seconds?: number;
		/**
		 * The display format of the template. For example, `ORDER_DETAILS`.
		 */
		display_format?: string;
		/**
		 * Whether link tracking of CTA URL buttons is turned off.
		 */
		cta_url_link_tracking_opted_out?: boolean;
		/**
		 * Whether messages with this template are delivered to the primary device only.
		 */
		is_primary_device_delivery_only?: boolean;
		/**
		 * Whether iOS autofill is turned off for this template.
		 */
		disable_ios_autofill?: boolean;
		/**
		 * Whether SMS fallback is enabled for this template.
		 */
		is_sms_fallback_enabled?: boolean;
		/**
		 * The creative degrees of freedom specification of a marketing template.
		 */
		degrees_of_freedom_spec?: Record<string, JSONValue>;
		/**
		 * The bid specification of a marketing template.
		 */
		bid_spec?: {
			/**
			 * The bid strategy.
			 */
			bid_strategy?: string;
			/**
			 * The bid amount in currency minor units.
			 */
			bid_amount?: number;
		};
		/**
		 * The ad account ID of a click-to-WhatsApp ad template.
		 */
		ad_account_id?: string;
		/**
		 * The ad set ID of a click-to-WhatsApp ad template.
		 */
		ad_adset_id?: string;
		/**
		 * The ad campaign ID of a click-to-WhatsApp ad template.
		 */
		ad_campaign_id?: string;
		/**
		 * The ad ID of a click-to-WhatsApp ad template.
		 */
		ad_id?: string;
	}[];
	/**
	 * The pagination information.
	 */
	paging?: {
		/**
		 * The page cursors.
		 */
		cursors?: {
			/**
			 * The cursor of the start of this page. Pass it as `before` to get the previous page.
			 */
			before?: string;
			/**
			 * The cursor of the end of this page. Pass it as `after` to get the next page.
			 */
			after?: string;
		};
		/**
		 * The URL of the next page. Missing on the last page.
		 */
		next?: string;
		/**
		 * The URL of the previous page. Missing on the first page.
		 */
		previous?: string;
	};
};

/**
 * List message templates
 * Returns the message templates of a WhatsApp Business Account.
 */
export async function listMessageTemplates(
	this: EndpointFunctionThis,
	payload: {
		input: ListMessageTemplatesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListMessageTemplatesOutput>> {
	const response = await this.endpointCaller<ListMessageTemplatesOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'listMessageTemplates',
		},
		payload,
	);
	return response;
}
