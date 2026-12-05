// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteGoalInput = {
	/**
	 * The ID of the Goal (a UUID).
	 */
	goal_id: string;
};

export type DeleteGoalOutput = Record<string, never>;

/**
 * Delete a goal
 * Deletes a goal.
 */
export async function deleteGoal(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteGoalInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteGoalOutput>> {
	const response = await this.endpointCaller<DeleteGoalOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteGoal',
		},
		payload,
	);
	return response;
}
