// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateOrGetTagInput = {
	/**
	 * The name of the tag to get or create.
	 */
	tag_name: string;
	/**
	 * The unique identifier of a private or shareable board to create the tag on. Omit for public boards, whose tags are account-wide.
	 */
	board_id?: string;
};

export type CreateOrGetTagOutput = {
	/**
	 * The tag's unique identifier.
	 */
	id?: string;
	/**
	 * The tag's name.
	 */
	name?: string;
	/**
	 * The tag's color.
	 */
	color?: string;
};

/**
 * Create or get a tag
 * Returns the tag with the given name, creating it if it does not exist yet.
 */
export async function createOrGetTag(
	this: EndpointFunctionThis,
	payload: {
		input: CreateOrGetTagInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateOrGetTagOutput>> {
	const response = await this.endpointCaller<CreateOrGetTagOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'createOrGetTag',
		},
		payload,
	);
	return response;
}
