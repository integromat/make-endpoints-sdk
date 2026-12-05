// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type RegisterPhoneNumberInput = {
	/**
	 * The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.
	 */
	phone_number_id: string;
	/**
	 * The 6-digit two-step verification PIN for the business phone number. When the number has two-step verification enabled, use its current PIN. Otherwise the PIN you send becomes the two-step verification PIN.
	 */
	pin: string;
};

export type RegisterPhoneNumberOutput = {
	/**
	 * Whether the request was successful.
	 */
	success?: boolean;
};

/**
 * Register phone number
 * Registers a business phone number for use with Cloud API.
 */
export async function registerPhoneNumber(
	this: EndpointFunctionThis,
	payload: {
		input: RegisterPhoneNumberInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RegisterPhoneNumberOutput>> {
	const response = await this.endpointCaller<RegisterPhoneNumberOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'registerPhoneNumber',
		},
		payload,
	);
	return response;
}
