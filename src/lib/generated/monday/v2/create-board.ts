// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type CreateBoardInput = {
	/**
	 * The new board's name.
	 */
	board_name: string;
	/**
	 * The type of board to create.
	 */
	board_kind: 'public' | 'private' | 'share';
	/**
	 * The new board's description.
	 */
	description?: string;
	/**
	 * The unique identifier of the workspace to create the board in. Defaults to the Main workspace.
	 */
	workspace_id?: string;
	/**
	 * The unique identifier of the folder to create the board in.
	 */
	folder_id?: string;
	/**
	 * The unique identifier of the template to create the board from. Personal template IDs are visible in the template preview with Developer Mode enabled in monday.labs; for built-in templates use the board ID of a board created from the template.
	 */
	template_id?: string;
	/**
	 * The IDs of the users who will be board owners. The creating user is added automatically when omitted or when the board is private or shareable.
	 *
	 * Items: A user's unique identifier.
	 */
	board_owner_ids?: string[];
	/**
	 * The IDs of the teams that will be board owners.
	 *
	 * Items: A team's unique identifier.
	 */
	board_owner_team_ids?: string[];
	/**
	 * The IDs of the users who will subscribe to the board.
	 *
	 * Items: A user's unique identifier.
	 */
	board_subscriber_ids?: string[];
	/**
	 * The IDs of the teams that will subscribe to the board.
	 *
	 * Items: A team's unique identifier.
	 */
	board_subscriber_teams_ids?: string[];
	/**
	 * Creates an empty board without the default groups and items.
	 */
	empty?: boolean;
	/**
	 * How items on the new board are named. Either give a `preset_type` (for example `item`) or a custom `singular` / `plural` pair. Fields left empty are not sent.
	 */
	item_nickname?: {
		/**
		 * A predefined item nickname, for example `item`. Leave empty when providing a custom singular/plural nickname.
		 */
		preset_type?: string;
		/**
		 * Custom nickname for a single item, for example `Candidate`.
		 */
		singular?: string;
		/**
		 * Custom nickname for multiple items, for example `Candidates`.
		 */
		plural?: string;
	};
};

export type CreateBoardOutput = {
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
 * Create a board
 * Creates a new board.
 */
export async function createBoard(
	this: EndpointFunctionThis,
	payload: {
		input: CreateBoardInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateBoardOutput>> {
	const response = await this.endpointCaller<CreateBoardOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'createBoard',
		},
		payload,
	);
	return response;
}
