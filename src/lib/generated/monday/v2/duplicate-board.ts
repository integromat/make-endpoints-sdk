// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type DuplicateBoardInput = {
	/**
	 * The unique identifier of the board to duplicate.
	 */
	board_id: string;
	/**
	 * What to copy from the source board.
	 */
	duplicate_type:
		| 'duplicate_board_with_structure'
		| 'duplicate_board_with_pulses'
		| 'duplicate_board_with_pulses_and_updates';
	/**
	 * The new board's name. Generated automatically when omitted.
	 */
	board_name?: string;
	/**
	 * The destination workspace. Defaults to the source board's workspace.
	 */
	workspace_id?: string;
	/**
	 * The destination folder within the destination workspace. Required when duplicating to another workspace; defaults to the source board's folder otherwise.
	 */
	folder_id?: string;
	/**
	 * Whether to copy the subscribers to the new board. Defaults to `false`.
	 */
	keep_subscribers?: boolean;
};

export type DuplicateBoardOutput = {
	/**
	 * The duplicated board.
	 */
	board?: {
		/**
		 * The board's unique identifier.
		 */
		id?: string;
		/**
		 * The board's name.
		 */
		name?: string;
		/**
		 * The board's description.
		 */
		description?: string;
		/**
		 * The board's state: `active`, `archived` or `deleted`.
		 */
		state?: string;
		/**
		 * The board's type: `public`, `private` or `share`.
		 */
		board_kind?: string;
		/**
		 * The board's object type: `board`, `sub_items_board`, `document` or `custom_object`.
		 */
		type?: string;
		/**
		 * The board's hierarchy type: `classic` or `multi_level`.
		 */
		hierarchy_type?: string;
		/**
		 * The current user's permission level on the board: `edit` or `view`.
		 */
		access_level?: string;
		/**
		 * A unique identifier for the board's object type. Returns `null` for boards without a specific object type classification.
		 */
		object_type_unique_key?: string;
		/**
		 * The board's permissions: `everyone`, `collaborators`, `assignee` or `owners`.
		 */
		permissions?: string;
		/**
		 * The board's URL.
		 */
		url?: string;
		/**
		 * The last time the board was updated.
		 */
		updated_at?: string;
		/**
		 * The unique identifier of the folder that contains the board. `null` if the board is not in a folder.
		 */
		board_folder_id?: string;
		/**
		 * The unique identifier of the board's workspace. `null` for the Main workspace.
		 */
		workspace_id?: string;
		/**
		 * The nickname for items on the board. Can be a predefined or custom value.
		 */
		item_terminology?: string;
		/**
		 * The number of items on the board.
		 */
		items_count?: number;
		/**
		 * The board's communication value (typically a meeting ID).
		 */
		communication?: Record<string, JSONValue>;
		/**
		 * The board's creator.
		 */
		creator?: {
			/**
			 * The user's unique identifier.
			 */
			id?: string;
			/**
			 * The user's name.
			 */
			name?: string;
			/**
			 * The user's email.
			 */
			email?: string;
			/**
			 * The user's profile URL.
			 */
			url?: string;
		};
		/**
		 * The board's owners.
		 *
		 * Items: A board owner.
		 */
		owners?: {
			/**
			 * The user's unique identifier.
			 */
			id?: string;
			/**
			 * The user's name.
			 */
			name?: string;
			/**
			 * The user's email.
			 */
			email?: string;
			/**
			 * The user's profile URL.
			 */
			url?: string;
		}[];
		/**
		 * The board's subscribers.
		 *
		 * Items: A board subscriber.
		 */
		subscribers?: {
			/**
			 * The user's unique identifier.
			 */
			id?: string;
			/**
			 * The user's name.
			 */
			name?: string;
			/**
			 * The user's email.
			 */
			email?: string;
			/**
			 * The user's profile URL.
			 */
			url?: string;
		}[];
		/**
		 * The board's team owners.
		 *
		 * Items: A team that owns the board.
		 */
		team_owners?: {
			/**
			 * The team's unique identifier.
			 */
			id?: string;
			/**
			 * The team's name.
			 */
			name?: string;
			/**
			 * The team's picture URL.
			 */
			picture_url?: string;
		}[];
		/**
		 * The board's team subscribers. A value of `-1` indicates that the "everyone at account" team is subscribed.
		 *
		 * Items: A team subscribed to the board.
		 */
		team_subscribers?: {
			/**
			 * The team's unique identifier.
			 */
			id?: string;
			/**
			 * The team's name.
			 */
			name?: string;
			/**
			 * The team's picture URL.
			 */
			picture_url?: string;
		}[];
		/**
		 * The group at the top of the board.
		 */
		top_group?: {
			/**
			 * The group's unique identifier.
			 */
			id?: string;
			/**
			 * The group's color.
			 */
			color?: string;
			/**
			 * The group's position on the board.
			 */
			position?: string;
			/**
			 * Returns `true` if the group is archived.
			 */
			archived?: boolean;
			/**
			 * Returns `true` if the group is deleted.
			 */
			deleted?: boolean;
		};
		/**
		 * The workspace that contains the board. `null` for the Main workspace.
		 */
		workspace?: {
			/**
			 * The workspace's unique identifier.
			 */
			id?: string;
			/**
			 * The workspace's name.
			 */
			name?: string;
			/**
			 * The workspace's kind: `open`, `closed` or `template`.
			 */
			kind?: string;
			/**
			 * The workspace's description.
			 */
			description?: string;
		};
		/**
		 * The board's visible columns.
		 *
		 * Items: A board column.
		 */
		columns?: {
			/**
			 * The column's unique identifier.
			 */
			id?: string;
			/**
			 * The column's type, e.g. `status`, `text`, `date`, `people`.
			 */
			type?: string;
			/**
			 * The column's description.
			 */
			description?: string;
			/**
			 * The column's dynamic JSON settings, e.g. status labels or dropdown options.
			 */
			settings?: Record<string, JSONValue>;
			/**
			 * Returns `true` if the column is archived.
			 */
			archived?: boolean;
			/**
			 * The column's width in pixels.
			 */
			width?: number;
			/**
			 * The column's capabilities (rollup metadata on multi-level boards).
			 */
			capabilities?: {
				/**
				 * Rollup configuration; `null` when the column has no rollup capability.
				 */
				calculated?: {
					/**
					 * Aggregation function: `SUM`, `MIN`, `MAX`, `MIN_MAX`, `COUNT_KEYS` or `NONE`.
					 */
					function?: string;
					/**
					 * Column type of the calculated value, e.g. `numbers` or `timeline`; `null` for status rollups.
					 */
					calculated_type?: string;
				};
				/**
				 * Visibility capability of the column, if any.
				 */
				visibility?: string;
			};
		}[];
		/**
		 * The board's visible groups.
		 *
		 * Items: A board group.
		 */
		groups?: {
			/**
			 * The group's unique identifier.
			 */
			id?: string;
			/**
			 * The group's color.
			 */
			color?: string;
			/**
			 * The group's position on the board.
			 */
			position?: string;
			/**
			 * Returns `true` if the group is archived.
			 */
			archived?: boolean;
			/**
			 * Returns `true` if the group is deleted.
			 */
			deleted?: boolean;
		}[];
		/**
		 * The board's tags.
		 *
		 * Items: A board tag.
		 */
		tags?: {
			/**
			 * The tag's unique identifier.
			 */
			id?: string;
			/**
			 * The tag's name.
			 */
			name?: string;
			/**
			 * The tag's color.
			 */
			color?: string;
		}[];
		/**
		 * The board's views.
		 *
		 * Items: A board view.
		 */
		views?: {
			/**
			 * The view's unique identifier.
			 */
			id?: string;
			/**
			 * The view's name.
			 */
			name?: string;
			/**
			 * The view's type.
			 */
			type?: string;
			/**
			 * The view's settings as JSON. The structure varies by view type.
			 */
			settings?: Record<string, JSONValue>;
			/**
			 * The view's settings as a JSON string.
			 */
			settings_str?: string;
			/**
			 * Specific board view data as a JSON string (only supported for forms).
			 */
			view_specific_data_str?: string;
			/**
			 * The unique identifier of the original view this was duplicated from, if applicable.
			 */
			source_view_id?: string;
		}[];
	};
	/**
	 * Whether the duplication continues asynchronously. When `true`, the returned board may not yet contain all items.
	 */
	is_async?: boolean;
};

/**
 * Duplicate a board
 * Duplicates a board with its structure and optionally its items and updates.
 */
export async function duplicateBoard(
	this: EndpointFunctionThis,
	payload: {
		input: DuplicateBoardInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DuplicateBoardOutput>> {
	const response = await this.endpointCaller<DuplicateBoardOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'duplicateBoard',
		},
		payload,
	);
	return response;
}
