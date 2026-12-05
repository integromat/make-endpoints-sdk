// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListChannelMembersInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The ID of the Chat channel.
	 */
	channel_id: string;
	/**
	 * The cursor of the page to return. Send the `next_cursor` from the previous response to get the next page. Leave empty for the first page.
	 */
	cursor?: string;
	/**
	 * The maximum number of results to return on this page, from 1 to 100. ClickUp uses 50 when empty.
	 */
	limit?: number;
};

export type ListChannelMembersOutput = {
	/**
	 * The cursor of the next page. Send it as `cursor` to get the next page. Empty when there are no more pages.
	 */
	next_cursor?: string;
	/**
	 * The members of the channel.
	 *
	 * Items: A user.
	 */
	data?: {
		/**
		 * The ID of the user.
		 */
		id?: string;
		/**
		 * The email address of the user.
		 */
		email?: string;
		/**
		 * The name of the user.
		 */
		name?: string;
		/**
		 * The username of the user.
		 */
		username?: string;
		/**
		 * The initials of the user.
		 */
		initials?: string;
	}[];
};

/**
 * List channel members
 * Returns one page of members of a chat channel.
 */
export async function listChannelMembers(
	this: EndpointFunctionThis,
	payload: {
		input: ListChannelMembersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListChannelMembersOutput>> {
	const response = await this.endpointCaller<ListChannelMembersOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listChannelMembers',
		},
		payload,
	);
	return response;
}
