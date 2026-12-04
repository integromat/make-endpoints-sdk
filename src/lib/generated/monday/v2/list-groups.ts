// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListGroupsInput = {
	/**
	 * The board's unique identifier.
	 */
	board_id: string;
	/**
	 * The specific group IDs to return. Returns all visible groups when omitted.
	 *
	 * Items: A group's unique identifier.
	 */
	ids?: string[];
};

export type ListGroupsOutput = {
	/**
	 * The board's groups.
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
};

/**
 * List groups
 * Returns the groups of a board.
 */
export async function listGroups(
	this: EndpointFunctionThis,
	payload: {
		input: ListGroupsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListGroupsOutput>> {
	const response = await this.endpointCaller<ListGroupsOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'listGroups',
		},
		payload,
	);
	return response;
}
