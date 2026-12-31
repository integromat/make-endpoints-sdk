// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListAdvertisersInput = Record<string, never>;

export type ListAdvertisersOutput = {
	/**
	 * Return code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * Return message, `OK` on success.
	 */
	message?: string;
	/**
	 * Log ID of the request. Give it to TikTok support when troubleshooting.
	 */
	request_id?: string;
	/**
	 * Response data: the authorized ad accounts.
	 */
	data?: {
		/**
		 * Ad accounts (advertisers) that the connection is authorized to access.
		 *
		 * Items: An ad account that the connection is authorized to access.
		 */
		list?: {
			/**
			 * ID of the ad account (advertiser).
			 */
			advertiser_id?: string;
			/**
			 * Name of the ad account (advertiser).
			 */
			advertiser_name?: string;
		}[];
	};
};

/**
 * List advertisers
 * Returns the TikTok ad accounts (advertisers) that the connection is authorized to access.
 */
export async function listAdvertisers(
	this: EndpointFunctionThis,
	payload: {
		input: ListAdvertisersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListAdvertisersOutput>> {
	const response = await this.endpointCaller<ListAdvertisersOutput>(
		{
			appName: 'tiktok',
			appVersion: 1,
			endpointName: 'listAdvertisers',
		},
		payload,
	);
	return response;
}
