// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DuplicateGroupInput = {
	/**
	 * The board's unique identifier.
	 */
	board_id: string;
	/**
	 * The unique identifier of the group to duplicate.
	 */
	group_id: string;
	/**
	 * The new group's title. Generated from the source group's title when omitted.
	 */
	group_title?: string;
	/**
	 * Adds the new group to the top of the board instead of below the source group.
	 */
	add_to_top?: boolean;
};

export type DuplicateGroupOutput = {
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
 * Duplicate a group
 * Duplicates a group and all of its items.
 */
export async function duplicateGroup(
	this: EndpointFunctionThis,
	payload: {
		input: DuplicateGroupInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DuplicateGroupOutput>> {
	const response = await this.endpointCaller<DuplicateGroupOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'duplicateGroup',
		},
		payload,
	);
	return response;
}
