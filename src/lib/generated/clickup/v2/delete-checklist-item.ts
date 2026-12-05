// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteChecklistItemInput = {
	/**
	 * The ID of the checklist.
	 */
	checklist_id: string;
	/**
	 * The ID of the checklist item.
	 */
	checklist_item_id: string;
};

export type DeleteChecklistItemOutput = Record<string, never>;

/**
 * Delete a checklist item
 * Deletes an item from a checklist.
 */
export async function deleteChecklistItem(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteChecklistItemInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteChecklistItemOutput>> {
	const response = await this.endpointCaller<DeleteChecklistItemOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteChecklistItem',
		},
		payload,
	);
	return response;
}
