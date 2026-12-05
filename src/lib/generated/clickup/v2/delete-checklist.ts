// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteChecklistInput = {
	/**
	 * The ID of the checklist.
	 */
	checklist_id: string;
};

export type DeleteChecklistOutput = Record<string, never>;

/**
 * Delete a checklist
 * Deletes a checklist from a task.
 */
export async function deleteChecklist(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteChecklistInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteChecklistOutput>> {
	const response = await this.endpointCaller<DeleteChecklistOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteChecklist',
		},
		payload,
	);
	return response;
}
