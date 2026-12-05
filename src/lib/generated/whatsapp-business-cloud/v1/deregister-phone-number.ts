// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeregisterPhoneNumberInput = {
	/**
	 * The ID of the WhatsApp business phone number (not the phone number itself). Use the listPhoneNumbers endpoint to find it.
	 */
	phone_number_id: string;
};

export type DeregisterPhoneNumberOutput = {
	/**
	 * Whether the request was successful.
	 */
	success?: boolean;
};

/**
 * Deregister phone number
 * Deregisters a business phone number from Cloud API.
 */
export async function deregisterPhoneNumber(
	this: EndpointFunctionThis,
	payload: {
		input: DeregisterPhoneNumberInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeregisterPhoneNumberOutput>> {
	const response = await this.endpointCaller<DeregisterPhoneNumberOutput>(
		{
			appName: 'whatsapp-business-cloud',
			appVersion: 1,
			endpointName: 'deregisterPhoneNumber',
		},
		payload,
	);
	return response;
}
