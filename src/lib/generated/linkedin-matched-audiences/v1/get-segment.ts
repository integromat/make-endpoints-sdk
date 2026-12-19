// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetSegmentInput = {
	/**
	 * The ID of the DMP segment, for example `11204`.
	 */
	dmpSegmentId: number;
};

export type GetSegmentOutput = {
	/**
	 * The ID of the DMP segment.
	 */
	id?: number;
	/**
	 * The name of the DMP segment.
	 */
	name?: string;
	/**
	 * The description of the DMP segment.
	 */
	description?: string;
	/**
	 * The URN of the sponsored ad account that the DMP segment belongs to, for example `urn:li:sponsoredAccount:516848833`.
	 */
	account?: string;
	/**
	 * The content type of the profiles imported into the DMP segment: `USER`, `COMPANY`, `USER_LIST_UPLOAD` or `COMPANY_LIST_UPLOAD`.
	 */
	type?: string;
	/**
	 * The platform from which profiles are imported, for example `INTEGROMAT` (Make), `LIST_UPLOAD`, `DIRECT_API`, `AGENCY_API` or `PARTNER_API`.
	 */
	sourcePlatform?: string;
	/**
	 * The ID of the segment on the source platform.
	 */
	sourceSegmentId?: string;
	/**
	 * The number of input entities (users or companies) that the source platform has pushed to the DMP segment.
	 */
	inputCount?: number;
	/**
	 * The destinations the content of the DMP segment is onboarded to, with their status and metrics.
	 *
	 * Items: A destination of the DMP segment.
	 */
	destinations?: {
		/**
		 * The ad exchange or platform the segment is onboarded to. Currently always `LINKEDIN`.
		 */
		destination?: string;
		/**
		 * The URN of the ad segment created for this destination, for example `urn:li:adSegment:848336`. Use it in campaign targeting once the status is `READY`.
		 */
		destinationSegmentId?: string;
		/**
		 * The status of the destination segment: `BUILDING`, `UPDATING`, `READY`, `FAILED`, `ARCHIVED` or `EXPIRED`.
		 */
		status?: string;
		/**
		 * The approximate number of output entities sent to this destination. Returned when the status is `READY`.
		 */
		audienceSize?: number;
		/**
		 * The approximate number of input entities matched to this destination in the last seven days. Returned when the status is `READY`.
		 */
		matchedCount?: number;
		/**
		 * The creation time of the destination, in milliseconds since the Unix epoch.
		 */
		created?: number;
		/**
		 * The last update time of the destination, in milliseconds since the Unix epoch.
		 */
		lastModified?: number;
	}[];
};

/**
 * Get a DMP segment
 * Returns the details of a DMP segment, including its destination status and audience size.
 */
export async function getSegment(
	this: EndpointFunctionThis,
	payload: {
		input: GetSegmentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetSegmentOutput>> {
	const response = await this.endpointCaller<GetSegmentOutput>(
		{
			appName: 'linkedin-matched-audiences',
			appVersion: 1,
			endpointName: 'getSegment',
		},
		payload,
	);
	return response;
}
