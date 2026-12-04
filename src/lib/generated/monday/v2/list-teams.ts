// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListTeamsInput = {
	/**
	 * The specific team IDs to return. Returns all teams when omitted.
	 *
	 * Items: A team's unique identifier.
	 */
	ids?: string[];
};

export type ListTeamsOutput = {
	/**
	 * The teams.
	 *
	 * Items: A monday.com team.
	 */
	teams?: {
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
		/**
		 * Whether this is a guest team.
		 */
		is_guest?: boolean;
		/**
		 * The team's owners.
		 *
		 * Items: A team owner.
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
		 * The team's members.
		 *
		 * Items: A team member.
		 */
		users?: {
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
	}[];
};

/**
 * List teams
 * Returns the teams of the account.
 */
export async function listTeams(
	this: EndpointFunctionThis,
	payload: {
		input: ListTeamsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTeamsOutput>> {
	const response = await this.endpointCaller<ListTeamsOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'listTeams',
		},
		payload,
	);
	return response;
}
