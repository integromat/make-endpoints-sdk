// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetTestEventStatsInput = {
	/**
	 * The Pixel ID or Snap App ID whose test events to read. It must belong to the organization of the connected account.
	 */
	asset_id: string;
};

export type GetTestEventStatsOutput = {
	/**
	 * The result of the request, for example `SUCCESS`.
	 */
	status?: string;
	/**
	 * A description of the result, for example `Stats retrieved successfully.`
	 */
	reason?: string;
	/**
	 * The statistics of the asset.
	 */
	stats?: {
		/**
		 * The statistics of the test events.
		 */
		test?: {
			/**
			 * The time of the latest test event as a Unix epoch timestamp in milliseconds.
			 */
			latest_event_ts?: number;
			/**
			 * The number of test events received in the past hour.
			 */
			event_count_past_hour?: number;
		};
	};
};

/**
 * Get test event stats
 * Returns the number of test events received in the past hour and the time of the latest one.
 */
export async function getTestEventStats(
	this: EndpointFunctionThis,
	payload: {
		input: GetTestEventStatsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetTestEventStatsOutput>> {
	const response = await this.endpointCaller<GetTestEventStatsOutput>(
		{
			appName: 'snapchat-conversions',
			appVersion: 1,
			endpointName: 'getTestEventStats',
		},
		payload,
	);
	return response;
}
