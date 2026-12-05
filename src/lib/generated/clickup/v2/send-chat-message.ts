// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type SendChatMessageInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The ID of the Chat channel.
	 */
	channel_id: string;
	/**
	 * The type of the message. A `post` needs `post_data`.
	 */
	type: 'message' | 'post';
	/**
	 * The content of the message, up to 40,000 characters.
	 */
	content: string;
	/**
	 * The format of `content`. ClickUp uses Markdown when empty.
	 */
	content_format?: '' | 'text/md' | 'text/plain';
	/**
	 * The ID of the user to assign the message to. Only for `type` `message`. Do not combine with `group_assignee`.
	 */
	assignee?: string;
	/**
	 * The ID of the user group to assign the message to. Only for `type` `message`. Do not combine with `assignee`.
	 */
	group_assignee?: string;
	/**
	 * The title and post type. Required when `type` is `post`; leave empty for `type` `message`.
	 */
	post_data?: {
		/**
		 * The post type. Required when `post_data` is sent.
		 */
		subtype?: {
			/**
			 * The ID of the post type. Get the IDs with the [Get post subtype IDs](https://developer.clickup.com/reference/getsubtypes) call.
			 */
			id?: string;
		};
	};
	/**
	 * The IDs of up to 10 users who follow the message.
	 *
	 * @maxItems 10
	 *
	 * Items: The ID of a ClickUp user.
	 */
	followers?:
		| []
		| [string]
		| [string, string]
		| [string, string, string]
		| [string, string, string, string]
		| [string, string, string, string, string]
		| [string, string, string, string, string, string]
		| [string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string, string, string];
	/**
	 * Up to 10 reactions the message has when it is created.
	 *
	 * @maxItems 10
	 *
	 * Items: A reaction to the message.
	 */
	reactions?:
		| []
		| [
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
		  ]
		| [
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
				{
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
				},
		  ];
	/**
	 * The triage action applied to the message.
	 */
	triaged_action?: '' | 1 | 2;
	/**
	 * The ID of the object created by the triage action.
	 */
	triaged_object_id?: string;
	/**
	 * The type of the object created by the triage action.
	 */
	triaged_object_type?: number;
};

export type SendChatMessageOutput = {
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
};

/**
 * Send a chat message
 * Sends a message or post to a chat channel.
 */
export async function sendChatMessage(
	this: EndpointFunctionThis,
	payload: {
		input: SendChatMessageInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<SendChatMessageOutput>> {
	const response = await this.endpointCaller<SendChatMessageOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'sendChatMessage',
		},
		payload,
	);
	return response;
}
