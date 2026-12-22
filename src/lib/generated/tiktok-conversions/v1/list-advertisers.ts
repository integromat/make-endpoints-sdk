// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListAdvertisersInput = Record<string, never>;

export type ListAdvertisersOutput = {
	/**
	 * The response code. `0` means success. See [Return codes](https://business-api.tiktok.com/portal/docs?id=1737172488964097).
	 */
	code?: number;
	/**
	 * The response message.
	 */
	message?: string;
	/**
	 * The log ID of the request, which uniquely identifies it.
	 */
	request_id?: string;
	/**
	 * The returned data.
	 */
	data?: {
		/**
		 * The advertiser accounts that authorized the connection.
		 *
		 * Items: An advertiser account.
		 */
		list?: {
			/**
			 * The advertiser ID.
			 */
			advertiser_id?: string;
			/**
			 * The advertiser name.
			 */
			advertiser_name?: string;
		}[];
	};
};

/**
 * List advertisers
 * Lists the advertiser accounts that authorized the connection.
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
			appName: 'tiktok-conversions',
			appVersion: 1,
			endpointName: 'listAdvertisers',
		},
		payload,
	);
	return response;
}
