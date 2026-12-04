// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateNotificationInput = {
	/**
	 * The unique identifier of the user to notify.
	 */
	user_id: string;
	/**
	 * `Project` refers to an item or board, `Post` to an update or reply.
	 */
	target_type: 'Project' | 'Post';
	/**
	 * The unique identifier of the target: an item or board ID for `Project`, an update or reply ID for `Post`.
	 */
	target_id: string;
	/**
	 * The notification's text.
	 */
	text: string;
};

export type CreateNotificationOutput = {
	/**
	 * The notification's unique identifier (may be `null` — notifications are delivered asynchronously).
	 */
	id?: string;
	/**
	 * The notification's text.
	 */
	text?: string;
};

/**
 * Create a notification
 * Sends a notification to a user about an item, board, update or reply.
 */
export async function createNotification(
	this: EndpointFunctionThis,
	payload: {
		input: CreateNotificationInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateNotificationOutput>> {
	const response = await this.endpointCaller<CreateNotificationOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'createNotification',
		},
		payload,
	);
	return response;
}
