// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateGroupInput = {
	/**
	 * The board's unique identifier.
	 */
	board_id: string;
	/**
	 * The new group's name. Maximum of 255 characters.
	 */
	group_name: string;
	/**
	 * The group's HEX color including the leading `#`, e.g. `#ff642e`. Only the [supported group colors](https://developer.monday.com/api-reference/reference/groups) are accepted.
	 */
	group_color?: string;
	/**
	 * The unique identifier of the group the new group is positioned relative to. Combine with Position relative method.
	 */
	relative_to?: string;
	/**
	 * `before_at` creates the group above `relative_to` (or at the bottom of the board when `relative_to` is omitted); `after_at` creates it below `relative_to` (or at the top when omitted).
	 */
	position_relative_method?: '' | 'before_at' | 'after_at';
};

export type CreateGroupOutput = {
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
 * Create a group
 * Creates a new empty group on a board.
 */
export async function createGroup(
	this: EndpointFunctionThis,
	payload: {
		input: CreateGroupInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateGroupOutput>> {
	const response = await this.endpointCaller<CreateGroupOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'createGroup',
		},
		payload,
	);
	return response;
}
