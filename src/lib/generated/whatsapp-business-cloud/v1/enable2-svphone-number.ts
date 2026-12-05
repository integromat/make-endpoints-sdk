// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type Enable2SVPhoneNumberInput = {
	/**
	 * The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.
	 */
	phone_number_id: string;
	/**
	 * The 6-digit two-step verification PIN for the business phone number. The new PIN replaces the current one. Meta accepts an empty string. If omitted, the PIN is not changed.
	 */
	pin?: string;
	/**
	 * The connection status between the WhatsApp Business Account and the phone number. If left empty, the status is not changed.
	 */
	connection_status?:
		| ''
		| 'CONNECTED'
		| 'DISCONNECTED'
		| 'PENDING'
		| 'FLAGGED'
		| 'RESTRICTED'
		| 'RATE_LIMITED'
		| 'MESSAGING_LIMIT_TIER_0'
		| 'MESSAGING_LIMIT_TIER_1'
		| 'MESSAGING_LIMIT_TIER_2'
		| 'MESSAGING_LIMIT_TIER_3'
		| 'MESSAGING_LIMIT_TIER_4';
	/**
	 * The webhook URL for receiving message notifications. If left empty, the webhook URL is not changed.
	 */
	webhook_url?: string;
	/**
	 * The WhatsApp Business API configuration data for the phone number. Omitted fields are not changed.
	 */
	whatsapp_business_api_data?: {
		/**
		 * The two-step verification PIN. Meta accepts an empty string.
		 */
		pin?: string;
		/**
		 * Whether to show security notifications.
		 */
		show_security_notifications?: boolean;
		/**
		 * Whether to notify users when the business changes its phone number.
		 */
		notify_user_change_number?: boolean;
	};
	/**
	 * The search visibility of the WhatsApp Business Account. If left empty, the visibility is not changed.
	 */
	search_visibility?: '' | 'VISIBLE' | 'HIDDEN';
	/**
	 * The webhook configuration for message notifications. A webhook subscription must already exist before you set the override callback URL.
	 */
	webhook_configuration?: {
		/**
		 * The callback URL that overrides the default webhook URL for message notifications. Required when `webhook_configuration` is provided. Send an empty string to remove the alternate callback URL. The callback URL is verified for external URLs.
		 */
		override_callback_uri?: string;
		/**
		 * The token used to verify webhook requests sent to the `override_callback_uri`.
		 */
		verify_token?: string;
	};
	/**
	 * The new display name for the name verification request. If left empty, the display name is not changed.
	 */
	new_display_name?: string;
	/**
	 * The username for the WhatsApp Business Account. If left empty, the username is not changed.
	 */
	username?: string;
};

export type Enable2SVPhoneNumberOutput = {
	/**
	 * Whether the request was successful.
	 */
	success?: boolean;
};

/**
 * Update phone number settings
 * Updates the settings of a business phone number, including the two-step verification PIN, webhook, search visibility, display name, and username.
 */
export async function enable2SvphoneNumber(
	this: EndpointFunctionThis,
	payload: {
		input: Enable2SVPhoneNumberInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<Enable2SVPhoneNumberOutput>> {
	const response = await this.endpointCaller<Enable2SVPhoneNumberOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'enable2SVPhoneNumber',
		},
		payload,
	);
	return response;
}
