// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeletePostInput = {
	/**
	 * Post id to delete.
	 */
	id: string;
};

export type DeletePostOutput = {
	/**
	 * Always `DeletePostSuccess`. Buffer's typed errors fail the call instead of being returned.
	 */
	__typename?: string;
	/**
	 * ID of the deleted post.
	 */
	id?: string;
};

/**
 * Delete a post
 * Deletes a post.
 */
export async function deletePost(
	this: EndpointFunctionThis,
	payload: {
		input: DeletePostInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeletePostOutput>> {
	const response = await this.endpointCaller<DeletePostOutput>(
		{
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'deletePost',
		},
		payload,
	);
	return response;
}
