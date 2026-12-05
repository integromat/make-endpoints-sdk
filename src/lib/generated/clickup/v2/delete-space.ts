// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteSpaceInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
};

export type DeleteSpaceOutput = Record<string, never>;

/**
 * Delete a space
 * Deletes a space from a workspace.
 */
export async function deleteSpace(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteSpaceInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteSpaceOutput>> {
	const response = await this.endpointCaller<DeleteSpaceOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteSpace',
		},
		payload,
	);
	return response;
}
