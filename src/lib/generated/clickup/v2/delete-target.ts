// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteTargetInput = {
	/**
	 * The ID of the Target (key result), a UUID.
	 */
	key_result_id: string;
};

export type DeleteTargetOutput = Record<string, never>;

/**
 * Delete a target
 * Deletes a target (key result) from a goal.
 */
export async function deleteTarget(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteTargetInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteTargetOutput>> {
	const response = await this.endpointCaller<DeleteTargetOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteTarget',
		},
		payload,
	);
	return response;
}
