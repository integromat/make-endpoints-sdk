// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetTeamInput = {
	/**
	 * Unique identifier (ID) of the organization.
	 */
	orgId: string;
	/**
	 * Unique identifier (ID) of the team that you want to retrieve.
	 */
	teamId: string;
};

export type GetTeamOutput = {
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
 * Get a team
 * Returns information about a team in an organization.
 */
export async function getTeam(
	this: EndpointFunctionThis,
	payload: {
		input: GetTeamInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetTeamOutput>> {
	const response = await this.endpointCaller<GetTeamOutput>(
		{
			appName: 'miro',
			appVersion: 2,
			endpointName: 'getTeam',
		},
		payload,
	);
	return response;
}
