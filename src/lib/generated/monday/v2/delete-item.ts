// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteItemInput = {
	/**
	 * The unique identifier of the item or subitem to delete.
	 */
	item_id: string;
};

export type DeleteItemOutput = {
	/**
	 * The deleted item's unique identifier.
	 */
	id?: string;
	/**
	 * The deleted item's name.
	 */
	name?: string;
	/**
	 * The item's state after the operation (`deleted`).
	 */
	state?: string;
};

/**
 * Delete an item
 * Deletes an item or subitem and its nested subitems.
 */
export async function deleteItem(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteItemInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteItemOutput>> {
	const response = await this.endpointCaller<DeleteItemOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'deleteItem',
		},
		payload,
	);
	return response;
}
