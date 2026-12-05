// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteSpaceTagInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
	/**
	 * The name of the tag to delete. A tag with a slash (`/`) in its name can't be deleted through the API.
	 */
	tag_name: string;
};

export type DeleteSpaceTagOutput = Record<string, never>;

/**
 * Delete a space tag
 * Deletes a task tag from a space.
 */
export async function deleteSpaceTag(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteSpaceTagInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteSpaceTagOutput>> {
	const response = await this.endpointCaller<DeleteSpaceTagOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteSpaceTag',
		},
		payload,
	);
	return response;
}
