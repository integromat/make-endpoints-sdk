// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetDailyPostingLimitsInput = {
	/**
	 * List of channel IDs to check limits for. All channels must belong to the same organization.
	 *
	 * Items: A single channel id.
	 */
	channelIds: string[];
	/**
	 * The date to check limits for. Defaults to today if not provided. Use an ISO 8601 date-time with a time zone, for example `2026-12-01T10:00:00Z`. Buffer rejects date-only values and values without a time zone.
	 */
	date?: string;
};

export type GetDailyPostingLimitsOutput = {
	/**
	 * Posting limit status for each requested channel.
	 *
	 * Items: Status of daily posting limits for a channel on a given day.
	 */
	dailyPostingLimits?: {
		/**
		 * The channel ID this status refers to.
		 */
		channelId?: string;
		/**
		 * Whether the channel has reached its daily posting limit.
		 */
		isAtLimit?: boolean;
		/**
		 * The network daily posting limit. Null means unlimited.
		 */
		limit?: number;
		/**
		 * Number of posts scheduled for this day.
		 */
		scheduled?: number;
		/**
		 * Number of posts already sent on this day.
		 */
		sent?: number;
	}[];
};

/**
 * List daily posting limits
 * Returns a list of daily posting limits for the specified channels, showing how many posts each channel can still schedule on a day.
 */
export async function getDailyPostingLimits(
	this: EndpointFunctionThis,
	payload: {
		input: GetDailyPostingLimitsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetDailyPostingLimitsOutput>> {
	const response = await this.endpointCaller<GetDailyPostingLimitsOutput>(
		{
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'getDailyPostingLimits',
		},
		payload,
	);
	return response;
}
