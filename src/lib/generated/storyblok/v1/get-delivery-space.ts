// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetDeliverySpaceInput = {
	/**
	 * The content version to retrieve. Retrieving `draft` requires a preview access token in the connection.
	 */
	version?: '' | 'published' | 'draft';
};

export type GetDeliverySpaceOutput = {
	/**
	 * The current space.
	 */
	space?: {
		/**
		 * The space ID.
		 */
		id?: number;
		/**
		 * The space name.
		 */
		name?: string;
		/**
		 * The domain configured for the space under **Visual Editor** → **Location**.
		 */
		domain?: string;
		/**
		 * The cached version Unix timestamp. Pass it as `cv` in later requests.
		 */
		version?: number;
		/**
		 * The language codes configured in the space.
		 *
		 * Items: A language code.
		 */
		language_codes?: string[];
	};
};

/**
 * Get the current space
 * Retrieves the space that the connection's access token belongs to.
 */
export async function getDeliverySpace(
	this: EndpointFunctionThis,
	payload: {
		input: GetDeliverySpaceInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetDeliverySpaceOutput>> {
	const response = await this.endpointCaller<GetDeliverySpaceOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'getDeliverySpace',
		},
		payload,
	);
	return response;
}
