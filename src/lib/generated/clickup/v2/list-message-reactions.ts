// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListMessageReactionsInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The ID of the Chat message.
	 */
	message_id: string;
	/**
	 * The cursor of the page to return. Send the `next_cursor` from the previous response to get the next page. Leave empty for the first page.
	 */
	cursor?: string;
	/**
	 * The maximum number of results to return on this page, from 1 to 100. ClickUp uses 50 when empty.
	 */
	limit?: number;
};

export type ListMessageReactionsOutput = {
	/**
	 * The cursor of the next page. Send it as `cursor` to get the next page. Empty when there are no more pages.
	 */
	next_cursor?: string;
	/**
	 * The reactions to the message.
	 *
	 * Items: A reaction.
	 */
	data?: {
		/**
		 * The reaction, for example an emoji name.
		 */
		reaction?: string;
		/**
		 * The ID of the user who reacted.
		 */
		user_id?: string;
		/**
		 * The date of the reaction. Unix time in milliseconds.
		 */
		date?: number;
	}[];
};

/**
 * List message reactions
 * Returns one page of reactions to a chat message.
 */
export async function listMessageReactions(
	this: EndpointFunctionThis,
	payload: {
		input: ListMessageReactionsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListMessageReactionsOutput>> {
	const response = await this.endpointCaller<ListMessageReactionsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listMessageReactions',
		},
		payload,
	);
	return response;
}
