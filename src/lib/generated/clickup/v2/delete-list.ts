// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteListInput = {
	/**
	 * The ID of the List.
	 */
	list_id: string;
};

export type DeleteListOutput = Record<string, never>;

/**
 * Delete a list
 * Deletes a list.
 */
export async function deleteList(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteListInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteListOutput>> {
	const response = await this.endpointCaller<DeleteListOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteList',
		},
		payload,
	);
	return response;
}
