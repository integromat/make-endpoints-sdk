// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteMessageInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The ID of the Chat message.
	 */
	message_id: string;
};

export type DeleteMessageOutput = Record<string, never>;

/**
 * Delete a message
 * Deletes a chat message.
 */
export async function deleteMessage(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteMessageInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteMessageOutput>> {
	const response = await this.endpointCaller<DeleteMessageOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteMessage',
		},
		payload,
	);
	return response;
}
