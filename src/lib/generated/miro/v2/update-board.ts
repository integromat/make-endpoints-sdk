// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateBoardInput = {
	/**
	 * Unique identifier (ID) of the board that you want to update.
	 */
	boardId: string;
	/**
	 * Name of the board, from 1 to 60 characters.
	 */
	name?: string;
	/**
	 * Description of the board, up to 300 characters. Send an empty string to clear the description.
	 */
	description?: string;
	/**
	 * Defines the permissions policies and sharing policies for the board.
	 */
	policy?: {
		/**
		 * Defines the permissions policies for the board.
		 */
		permissionsPolicy?: {
			/**
			 * Defines who can start or stop the timer, voting, video chat, screen sharing, and attention management. Others can only join. Default: `all_editors`. To change this value, contact Miro Customer Support.
			 */
			collaborationToolsStartAccess?: '' | 'all_editors' | 'board_owners_and_coowners';
			/**
			 * Defines who can copy the board, copy objects, download images, and save the board as a template or PDF. Default: `anyone`.
			 */
			copyAccess?: '' | 'anyone' | 'team_members' | 'team_editors' | 'board_owner';
			/**
			 * Defines who can change access and invite users to this board. Default: `team_members_with_editing_rights`. To change this value, contact Miro Customer Support.
			 */
			sharingAccess?: '' | 'team_members_with_editing_rights' | 'owner_and_coowners';
		};
		/**
		 * Defines the public-level, organization-level, and team-level access for the board. A user gets the highest access level that results from the public-level, team-level, organization-level, and direct sharing access.
		 */
		sharingPolicy?: {
			/**
			 * Defines the public-level access to the board. Default: `private`.
			 */
			access?: '' | 'private' | 'view' | 'edit' | 'comment';
			/**
			 * Defines the user role when inviting a user via the invite to team and board link. Default: `no_access`. For Enterprise users, the value is always `no_access` regardless of what you send.
			 */
			inviteToAccountAndBoardLinkAccess?:
				| ''
				| 'viewer'
				| 'commenter'
				| 'editor'
				| 'no_access';
			/**
			 * Defines the organization-level access to the board. Default: `private`. If the board belongs to a team that is not part of an organization, the default value is always used.
			 */
			organizationAccess?: '' | 'private' | 'view' | 'comment' | 'edit';
			/**
			 * Defines the team-level access to the board. Default: `edit` on the Free plan and `private` on other plans.
			 */
			teamAccess?: '' | 'private' | 'view' | 'comment' | 'edit';
		};
	};
	/**
	 * Unique identifier (ID) of the team to which the board is moved. On the Enterprise plan, Board Owners, Co-Owners, and Content Admins can move boards via the API. On other plans, only Board Owners can move boards between teams.
	 */
	teamId?: string;
	/**
	 * Unique identifier (ID) of the project to which the board is moved. Projects have been renamed to Spaces in Miro; use the ID of the space. Projects are not available on the Free plan. On Starter and Edu plans, Team Admins must be direct Board Editors to move boards between projects of the same team.
	 */
	projectId?: string;
};

export type UpdateBoardOutput = {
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
 * Update a board
 * Updates the name, description, policies, team, or project of a board.
 */
export async function updateBoard(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateBoardInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateBoardOutput>> {
	const response = await this.endpointCaller<UpdateBoardOutput>(
		{
			appName: 'miro',
			appVersion: 2,
			endpointName: 'updateBoard',
		},
		payload,
	);
	return response;
}
