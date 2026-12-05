// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateDirectMessageChannelInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The IDs of up to 15 users to include. Leave empty to get the direct message channel with yourself.
	 *
	 * @maxItems 15
	 *
	 * Items: The ID of a ClickUp user.
	 */
	user_ids?:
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
		| [string, string, string, string, string, string, string, string, string, string]
		| [string, string, string, string, string, string, string, string, string, string, string]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ]
		| [
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
				string,
		  ];
};

export type CreateDirectMessageChannelOutput = {
	/**
	 * The direct message channel.
	 */
	data?: {
		/**
		 * The ID of the channel.
		 */
		id?: string;
		/**
		 * The name of the channel.
		 */
		name?: string;
		/**
		 * The full description of the channel.
		 */
		description?: string;
		/**
		 * The topic of the channel.
		 */
		topic?: string;
		/**
		 * The type of the channel: `CHANNEL`, `DM`, or `GROUP_DM`.
		 */
		type?: string;
		/**
		 * The visibility of the channel: `PUBLIC` or `PRIVATE`.
		 */
		visibility?: string;
		/**
		 * The location the channel belongs to.
		 */
		parent?: {
			/**
			 * The ID of the parent location.
			 */
			id?: string;
			/**
			 * The type of the parent location as a number.
			 */
			type?: number;
		};
		/**
		 * The ID of the user who created the channel.
		 */
		creator?: string;
		/**
		 * The date the channel was created. Unix time in milliseconds.
		 */
		created_at?: number;
		/**
		 * The date of the last update in the channel. Unix time in milliseconds. Deprecated by ClickUp in favor of `latest_comment_at`.
		 */
		updated_at?: number;
		/**
		 * The ID of the Workspace.
		 */
		workspace_id?: string;
		/**
		 * Whether the channel is archived.
		 */
		archived?: boolean;
		/**
		 * The date of the last message in the channel. Unix time in milliseconds. Absent when the channel has no messages.
		 */
		latest_comment_at?: number;
		/**
		 * Whether this is the canonical channel of its parent location.
		 */
		is_canonical_channel?: boolean;
		/**
		 * Whether the user has hidden the channel from the sidebar. Only used for direct messages.
		 */
		is_hidden?: boolean;
		/**
		 * The default view of the channel.
		 */
		default_view?: {
			/**
			 * The type of the view as a number.
			 */
			type?: number;
			/**
			 * The ID of the view.
			 */
			view_id?: string;
			/**
			 * Whether the view is a standard view.
			 */
			standard?: boolean;
		};
		/**
		 * The type of the channel as a number (`1` to `4`).
		 */
		channel_type?: number;
		/**
		 * The unread counts of the channel for the user.
		 */
		counts?: {
			/**
			 * The ID of the object the counts belong to.
			 */
			parent_id?: string;
			/**
			 * The type of the object, for example `task`, `list`, `folder`, `space`, `view`, or `goal`.
			 */
			parent_type?: string;
			/**
			 * The ID of the root object.
			 */
			root_parent_id?: string;
			/**
			 * The type of the object, for example `task`, `list`, `folder`, `space`, `view`, or `goal`.
			 */
			root_parent_type?: string;
			/**
			 * When the user last read the messages. Unix time in milliseconds.
			 */
			date?: number;
			/**
			 * The version information of the object.
			 */
			_version_vector?: {
				/**
				 * The ID of the object.
				 */
				object_id?: string;
				/**
				 * The type of the object.
				 */
				object_type?: string;
				/**
				 * The version entries.
				 *
				 * Items: A version entry.
				 */
				vector?: {
					/**
					 * The ID of the master.
					 */
					master_id?: number;
					/**
					 * The version number.
					 */
					version?: number;
					/**
					 * Whether the object is deleted.
					 */
					deleted?: boolean;
				}[];
				/**
				 * The ID of the Workspace.
				 */
				workspace_id?: number;
			};
			/**
			 * The version of the object when the read state was last updated.
			 */
			version?: number;
			/**
			 * Whether the user has unread messages.
			 */
			has_unread?: boolean;
			/**
			 * The number of unread messages.
			 */
			num_unread?: number;
			/**
			 * The date of the latest message. Unix time in milliseconds.
			 */
			latest_comment_at?: number;
			/**
			 * The badge count.
			 */
			badge_count?: number;
			/**
			 * The number of unread threads.
			 */
			thread_count?: number;
			/**
			 * The number of mentions.
			 */
			mention_count?: number;
			/**
			 * The date of the last update. Unix time in milliseconds.
			 */
			last_updated_at?: number;
		};
		/**
		 * The category of the channel, for example `WELCOME_CHANNEL`.
		 */
		chat_room_category?: string;
		/**
		 * The ID of the canvas owned by the channel.
		 */
		canvas_id?: string;
		/**
		 * API links to related resources of the channel.
		 */
		links?: {
			/**
			 * The API path of the members of the channel.
			 */
			members?: string;
			/**
			 * The API path of the followers of the channel.
			 */
			followers?: string;
		};
	};
};

/**
 * Create a direct message channel
 * Creates a direct message channel between users, or returns the existing one.
 */
export async function createDirectMessageChannel(
	this: EndpointFunctionThis,
	payload: {
		input: CreateDirectMessageChannelInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateDirectMessageChannelOutput>> {
	const response = await this.endpointCaller<CreateDirectMessageChannelOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'createDirectMessageChannel',
		},
		payload,
	);
	return response;
}
