// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetContainerStatusInput = {
	/**
	 * The ID of a media container returned by createCarouselPhoto.
	 */
	ig_container_id: string;
	/**
	 * The fields of the container to return. If empty, Instagram returns its default fields.
	 */
	fields?: '' | 'copyright_check_status' | 'id' | 'status' | 'status_code';
};

export type GetContainerStatusOutput = {
	/**
	 * The copyright check of an uploaded video.
	 */
	copyright_check_status?: {
		/**
		 * Whether the video violates copyright.
		 */
		matches_found?: boolean;
		/**
		 * The status of the detection process: `completed`, `error`, `in_progress`, or `not_started`.
		 */
		status?: string;
	};
	/**
	 * The ID of the container.
	 */
	id?: string;
	/**
	 * The publishing status. When `status_code` is `ERROR`, this is an [error subcode](https://developers.facebook.com/docs/instagram-platform/instagram-graph-api/reference/error-codes).
	 */
	status?: string;
	/**
	 * The publishing status: `EXPIRED` (not published within 24 hours), `ERROR`, `FINISHED` (ready to publish), `IN_PROGRESS`, or `PUBLISHED`.
	 */
	status_code?: string;
};

/**
 * Get a media container status
 * Gets the publishing status of an Instagram media container.
 */
export async function getContainerStatus(
	this: EndpointFunctionThis,
	payload: {
		input: GetContainerStatusInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetContainerStatusOutput>> {
	const response = await this.endpointCaller<GetContainerStatusOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'getContainerStatus',
		},
		payload,
	);
	return response;
}
