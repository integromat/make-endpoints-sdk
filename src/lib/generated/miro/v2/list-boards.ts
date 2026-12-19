// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListBoardsInput = {
	/**
	 * ID of the team for which you want to retrieve the list of boards. When set, `query` and `owner` are ignored.
	 */
	team_id?: string;
	/**
	 * ID of the project (space) for which you want to retrieve the list of boards. Projects have been renamed to Spaces in Miro. When set, `query` and `owner` are ignored.
	 */
	project_id?: string;
	/**
	 * Returns boards whose name or description contains this text, up to 500 characters. Can be combined with `owner`.
	 */
	query?: string;
	/**
	 * Returns boards that belong to this owner. Pass the owner ID (for example `3074457353169356300`), not the owner name. Ignored when `team_id` is set.
	 */
	owner?: string;
	/**
	 * Sort order of the results. Applies only when you search by `team_id` or `project_id`. `default` sorts by `last_created` when `team_id` is set, otherwise by `last_opened`.
	 */
	sort?: '' | 'default' | 'last_modified' | 'last_opened' | 'last_created' | 'alphabetically';
	/**
	 * Maximum number of boards to return, from 1 to 50. Default: `20`.
	 */
	limit?: number;
	/**
	 * Zero-based offset of the first board to return. To get the next page, add the returned `size` to the previous `offset`. Default: `0`.
	 */
	offset?: number;
};

export type ListBoardsOutput = {
	/**
	 * Contains the result data.
	 *
	 * Items: A board accessible to the connected user.
	 */
	data?: {
		/**
		 * Date and time when the board was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
		 */
		createdAt?: string;
		/**
		 * Contains information about the user who created the board.
		 */
		createdBy?: {
			/**
			 * Unique identifier (ID) of the user.
			 */
			id?: string;
			/**
			 * Name of the user.
			 */
			name?: string;
			/**
			 * Indicates the type of object returned. In this case, `type` returns `user`.
			 */
			type?: string;
		};
		/**
		 * Contains the current user's board membership details. The current user could be different from the board owner.
		 */
		currentUserMembership?: {
			/**
			 * Unique identifier (ID) of the user.
			 */
			id?: string;
			/**
			 * Name of the user.
			 */
			name?: string;
			/**
			 * Role of the board member. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`.
			 */
			role?: string;
			/**
			 * Type of the object that is returned. In this case, `type` returns `board_member`.
			 */
			type?: string;
		};
		/**
		 * Description of the board.
		 */
		description?: string;
		/**
		 * Unique identifier (ID) of the board.
		 */
		id?: string;
		/**
		 * Date and time when the board was last opened by any user. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
		 */
		lastOpenedAt?: string;
		/**
		 * Contains information about the user who opened the board last.
		 */
		lastOpenedBy?: {
			/**
			 * Unique identifier (ID) of the user.
			 */
			id?: string;
			/**
			 * Name of the user.
			 */
			name?: string;
			/**
			 * Indicates the type of object returned. In this case, `type` returns `user`.
			 */
			type?: string;
		};
		/**
		 * Date and time when the board was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
		 */
		modifiedAt?: string;
		/**
		 * Contains information about the user who created the board.
		 */
		modifiedBy?: {
			/**
			 * Unique identifier (ID) of the user.
			 */
			id?: string;
			/**
			 * Name of the user.
			 */
			name?: string;
			/**
			 * Indicates the type of object returned. In this case, `type` returns `user`.
			 */
			type?: string;
		};
		/**
		 * Name of the board.
		 */
		name?: string;
		/**
		 * Contains information about the user who created the board.
		 */
		owner?: {
			/**
			 * Unique identifier (ID) of the user.
			 */
			id?: string;
			/**
			 * Name of the user.
			 */
			name?: string;
			/**
			 * Indicates the type of object returned. In this case, `type` returns `user`.
			 */
			type?: string;
		};
		/**
		 * Contains information about the board picture.
		 */
		picture?: {
			/**
			 * ID of the picture.
			 */
			id?: number;
			/**
			 * URL of the picture.
			 */
			imageURL?: string;
			/**
			 * Original team picture URL for icon generation.
			 */
			originalUrl?: string;
			/**
			 * Type of the object returned.
			 */
			type?: string;
		};
		/**
		 * Defines the permissions policies and sharing policies for the board.
		 */
		policy?: {
			/**
			 * Defines the permissions policies for the board.
			 */
			permissionsPolicy?: {
				/**
				 * Defines who can start or stop timer, voting, video chat, screen sharing, attention management. Others will only be able to join. To change the value for the `collaborationToolsStartAccess` parameter, contact Miro Customer Support. Possible values: `all_editors`, `board_owners_and_coowners`.
				 */
				collaborationToolsStartAccess?: string;
				/**
				 * Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Possible values: `anyone`, `team_members`, `team_editors`, `board_owner`.
				 */
				copyAccess?: string;
				/**
				 * Defines who can change access and invite users to this board. To change the value for the `sharingAccess` parameter, contact Miro Customer Support. Possible values: `team_members_with_editing_rights`, `owner_and_coowners`.
				 */
				sharingAccess?: string;
			};
			/**
			 * Defines the public-level, organization-level, and team-level access for the board. The access level that a user gets depends on the highest level of access that results from considering the public-level, team-level, organization-level, and direct sharing access.
			 */
			sharingPolicy?: {
				/**
				 * Defines the public-level access to the board. Possible values: `private`, `view`, `edit`, `comment`.
				 */
				access?: string;
				/**
				 * Defines if a password is required to access the board.
				 */
				accessPasswordRequired?: boolean;
				/**
				 * Defines the user role when inviting a user via the invite to team and board link. For Enterprise users, the `inviteToAccountAndBoardLinkAccess` parameter is always set to `no_access`. Possible values: `viewer`, `commenter`, `editor`, `coowner`, `owner`, `guest`, `no_access`.
				 */
				inviteToAccountAndBoardLinkAccess?: string;
				/**
				 * Defines the organization-level access to the board. If the board is created for a team that does not belong to an organization, the `organizationAccess` parameter is always set to the default value. Possible values: `private`, `view`, `comment`, `edit`.
				 */
				organizationAccess?: string;
				/**
				 * Defines the team-level access to the board. Possible values: `private`, `view`, `comment`, `edit`.
				 */
				teamAccess?: string;
			};
		};
		/**
		 * Contains information about the team the board belongs to.
		 */
		team?: {
			/**
			 * Team ID.
			 */
			id?: string;
			/**
			 * Team name.
			 */
			name?: string;
			/**
			 * Contains information about the team picture.
			 */
			picture?: {
				/**
				 * ID of the picture.
				 */
				id?: number;
				/**
				 * URL of the picture.
				 */
				imageURL?: string;
				/**
				 * Original team picture URL for icon generation.
				 */
				originalUrl?: string;
				/**
				 * Type of the object returned.
				 */
				type?: string;
			};
			/**
			 * Type of the object returned.
			 */
			type?: string;
		};
		/**
		 * Contains information about the project with which the board is associated.
		 */
		project?: {
			/**
			 * Unique identifier (ID) of the project.
			 */
			id?: string;
		};
		/**
		 * Type of the object that is returned. In this case, type returns `board`.
		 */
		type?: string;
		/**
		 * URL to view the board.
		 */
		viewLink?: string;
	}[];
	/**
	 * Total number of results available. If the value of the `total` parameter is higher than the value of the `size` parameter, this means that there are more results that you can retrieve. To retrieve more results, you can make another request and set the `offset` value accordingly. For example, if there are `30` results, and the request has the `offset` set to `0` and the `limit` set to `20`, the `size` parameter will return `20` and the `total` parameter will return `30`. This means that there are 9 more results to retrieve (as the offset is zero-based).
	 */
	total?: number;
	/**
	 * Number of results returned in the response. The `size` is the number of results returned considering the `offset` and the `limit` values sent in the request. For example, if there are `30` results, and the request has the offset set to `0` and the `limit` set to `20`, the `size` of the results will be `20`. If there are `10` results, and the request has the offset set to `0` and the `limit` set to `20`, the `size` of the results will be `10`. If there are `30` results, and the request has the offset set to `28` and the `limit` set to `20`, the `size` of the results will be `2` as the `offset` is the zero-based offset of the first item in the collection.
	 */
	size?: number;
	/**
	 * Zero-based index of the first item in the collection. For example, If there are `30` results, and the request has the offset set to `28`, the response will return `2` results.
	 */
	offset?: number;
	/**
	 * Maximum number of results returned based on the `limit` specified in the request. For example, if there are `30` results, and the request has the offset set to `0` and the `limit` set to `20`, the `size` of the results will be `20`. The rest of the results will not be returned. To retrieve the rest of the results, you must make another request and set the appropriate value for the offset parameter. In this example, you will set the offset parameter to 20 as the offset is zero-based.
	 */
	limit?: number;
	/**
	 * Contains pagination links for the collection.
	 */
	links?: {
		/**
		 * Link to retrieve information in the first page of the collection.
		 */
		first?: string;
		/**
		 * Link to the retrieve information in the last page of the collection.
		 */
		last?: string;
		/**
		 * Link to retrieve information in the next page of the collection.
		 */
		next?: string;
		/**
		 * Link to retrieve information in the previous page of the collection.
		 */
		prev?: string;
		/**
		 * Link to retrieve information in the current page of the collection.
		 */
		self?: string;
	};
	/**
	 * Type of the returned object.
	 */
	type?: string;
};

/**
 * List boards
 * Returns a list of boards accessible to the connected user.
 */
export async function listBoards(
	this: EndpointFunctionThis,
	payload: {
		input: ListBoardsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListBoardsOutput>> {
	const response = await this.endpointCaller<ListBoardsOutput>(
		{
			appName: 'miro',
			appVersion: 2,
			endpointName: 'listBoards',
		},
		payload,
	);
	return response;
}
