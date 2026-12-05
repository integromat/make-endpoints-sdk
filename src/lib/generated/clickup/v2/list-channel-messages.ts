// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListChannelMessagesInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The ID of the Chat channel.
	 */
	channel_id: string;
	/**
	 * The format of the returned message content. ClickUp uses Markdown when empty.
	 */
	content_format?: '' | 'text/md' | 'text/plain';
	/**
	 * The cursor of the page to return. Send the `next_cursor` from the previous response to get the next page. Leave empty for the first page.
	 */
	cursor?: string;
	/**
	 * The maximum number of results to return on this page, from 1 to 100. ClickUp uses 50 when empty.
	 */
	limit?: number;
};

export type ListChannelMessagesOutput = {
	/**
	 * The cursor of the next page. Send it as `cursor` to get the next page. Empty when there are no more pages.
	 */
	next_cursor?: string;
	/**
	 * The top-level messages of the channel, newest first.
	 *
	 * Items: A message.
	 */
	data?: {
		/**
		 * The ID of the message.
		 */
		id?: string;
		/**
		 * The type of the message: `message` or `post`.
		 */
		type?: string;
		/**
		 * The full content of the message.
		 */
		content?: string;
		/**
		 * The ID of the user who created the message.
		 */
		user_id?: string;
		/**
		 * The ID of the channel the message belongs to.
		 */
		parent_channel?: string;
		/**
		 * The ID of the message this message replies to.
		 */
		parent_message?: string;
		/**
		 * The date the message was created. Unix time in milliseconds.
		 */
		date?: number;
		/**
		 * The date the message was last updated. Unix time in milliseconds.
		 */
		date_updated?: number;
		/**
		 * The ID of the user the message is assigned to.
		 */
		assignee?: string;
		/**
		 * The ID of the user who assigned the message.
		 */
		assigned_by?: string;
		/**
		 * The date the message was assigned. Unix time in milliseconds.
		 */
		date_assigned?: number;
		/**
		 * The ID of the user group the message is assigned to.
		 */
		group_assignee?: string;
		/**
		 * Whether the message is resolved.
		 */
		resolved?: boolean;
		/**
		 * The ID of the user who resolved the message.
		 */
		resolved_by?: string;
		/**
		 * The date the message was resolved. Unix time in milliseconds.
		 */
		date_resolved?: number;
		/**
		 * The triage action applied to the message: `1` or `2`.
		 */
		triaged_action?: number;
		/**
		 * The ID of the object created by the triage action.
		 */
		triaged_object_id?: string;
		/**
		 * The type of the object created by the triage action.
		 */
		triaged_object_type?: number;
		/**
		 * The title and type of a post. Present only on messages of type `post`.
		 */
		post_data?: {
			/**
			 * The post type.
			 */
			subtype?: {
				/**
				 * The ID of the post type.
				 */
				id?: string;
				/**
				 * The name of the post type.
				 */
				name?: string;
			};
		};
		/**
		 * API links to related resources of the message.
		 */
		links?: {
			/**
			 * The API path of the reactions to the message.
			 */
			reactions?: string;
			/**
			 * The API path of the replies to the message. Absent on replies.
			 */
			replies?: string;
			/**
			 * The API path of the users tagged in the message.
			 */
			tagged_users?: string;
		};
		/**
		 * The number of replies to the message.
		 */
		replies_count?: number;
	}[];
};

/**
 * List channel messages
 * Returns one page of top-level messages in a chat channel.
 */
export async function listChannelMessages(
	this: EndpointFunctionThis,
	payload: {
		input: ListChannelMessagesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListChannelMessagesOutput>> {
	const response = await this.endpointCaller<ListChannelMessagesOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listChannelMessages',
		},
		payload,
	);
	return response;
}
