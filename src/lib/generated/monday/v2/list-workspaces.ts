// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListWorkspacesInput = {
	/**
	 * The specific workspace IDs to return.
	 *
	 * Items: A workspace's unique identifier.
	 */
	ids?: string[];
	/**
	 * The kind of workspaces to return.
	 */
	kind?: '' | 'open' | 'closed' | 'template';
	/**
	 * The state of the workspaces to return. Defaults to `active`.
	 */
	state?: '' | 'active' | 'all' | 'archived' | 'deleted';
	/**
	 * The order of the returned workspaces.
	 */
	order_by?: '' | 'created_at';
	/**
	 * The number of workspaces per page. Defaults to 25.
	 */
	limit?: number;
	/**
	 * The page number to return. Starts at 1.
	 */
	page?: number;
};

export type ListWorkspacesOutput = {
	/**
	 * The workspaces.
	 *
	 * Items: A workspace.
	 */
	workspaces?: {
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
		/**
		 * The workspace's state: `active`, `archived` or `deleted`.
		 */
		state?: string;
		/**
		 * The workspace's creation date.
		 */
		created_at?: string;
		/**
		 * Whether the workspace is the default workspace of the product or account.
		 */
		is_default_workspace?: boolean;
		/**
		 * The account product that contains the workspace.
		 */
		account_product?: {
			/**
			 * The product's unique identifier.
			 */
			id?: string;
			/**
			 * The product kind, e.g. `core`, `crm`, `dev`.
			 */
			kind?: string;
			/**
			 * The product's default workspace.
			 */
			default_workspace_id?: string;
		};
		/**
		 * The workspace's settings.
		 */
		settings?: {
			/**
			 * The workspace's icon.
			 */
			icon?: {
				/**
				 * The icon color (hex).
				 */
				color?: string;
				/**
				 * The icon image URL, if any.
				 */
				image?: string;
			};
		};
		/**
		 * The workspace's owners (first 25).
		 *
		 * Items: A workspace owner.
		 */
		owners_subscribers?: {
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
		 * The users subscribed to the workspace (first 25).
		 *
		 * Items: A subscribed user.
		 */
		users_subscribers?: {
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
		 * The teams subscribed to the workspace (first 25).
		 *
		 * Items: A subscribed team.
		 */
		teams_subscribers?: {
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
		 * The workspace's team owners (first 25).
		 *
		 * Items: An owner team.
		 */
		team_owners_subscribers?: {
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
	}[];
};

/**
 * List workspaces
 * Returns a page of the account's workspaces with their owners and subscribers.
 */
export async function listWorkspaces(
	this: EndpointFunctionThis,
	payload: {
		input: ListWorkspacesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListWorkspacesOutput>> {
	const response = await this.endpointCaller<ListWorkspacesOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'listWorkspaces',
		},
		payload,
	);
	return response;
}
