// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteSegmentInput = {
	/**
	 * The ID of the DMP segment to delete, for example `11204`.
	 */
	dmpSegmentId: number;
};

export type DeleteSegmentOutput = Record<string, never>;

/**
 * Delete a DMP segment
 * Permanently deletes a DMP segment with its destinations, ad segment and list upload.
 */
export async function deleteSegment(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteSegmentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteSegmentOutput>> {
	const response = await this.endpointCaller<DeleteSegmentOutput>(
		{
			appName: 'linkedin-matched-audiences',
			appVersion: 1,
			endpointName: 'deleteSegment',
		},
		payload,
	);
	return response;
}
