// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetGroupInput = {
	/**
	 * The board's unique identifier.
	 */
	board_id: string;
	/**
	 * The group's unique identifier.
	 */
	group_id: string;
};

export type GetGroupOutput = {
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
 * Get a group
 * Returns a single group of a board.
 */
export async function getGroup(
	this: EndpointFunctionThis,
	payload: {
		input: GetGroupInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetGroupOutput>> {
	const response = await this.endpointCaller<GetGroupOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'getGroup',
		},
		payload,
	);
	return response;
}
