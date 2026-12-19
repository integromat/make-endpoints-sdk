// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetBoardInput = {
	/**
	 * Unique identifier (ID) of the board that you want to retrieve. Use the listBoards endpoint to find board IDs.
	 */
	boardId: string;
};

export type GetBoardOutput = {
	/**
	 * Unique identifier (ID) of the board.
	 */
	id?: string;
	/**
	 * Name of the board.
	 */
	name?: string;
	/**
	 * Description of the board.
	 */
	description?: string;
	/**
	 * Contains information about the organization with which the board is associated.
	 */
	organization?: {
		/**
		 * Unique identifier (ID) of the organization with which the board is associated.
		 */
		id?: string;
		/**
		 * Type of the object that is returned. In this case, `type` returns `organization`.
		 */
		type?: string;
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
	 * URL to view the board.
	 */
	viewLink?: string;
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
	 * Date and time when the board was last opened by any user. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
	 */
	lastOpenedAt?: string;
	/**
	 * Contains information about the user who last opened the board.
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
	 * Contains applicable links for the board.
	 */
	links?: {
		/**
		 * Link to obtain information about the board members associated with the board.
		 */
		related?: string;
		/**
		 * Link to obtain information about the current board.
		 */
		self?: string;
	};
	/**
	 * Type of the object that is returned. In this case, type returns `board`.
	 */
	type?: string;
};

/**
 * Get a board
 * Returns information about a board.
 */
export async function getBoard(
	this: EndpointFunctionThis,
	payload: {
		input: GetBoardInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetBoardOutput>> {
	const response = await this.endpointCaller<GetBoardOutput>(
		{
			appName: 'miro',
			appVersion: 2,
			endpointName: 'getBoard',
		},
		payload,
	);
	return response;
}
