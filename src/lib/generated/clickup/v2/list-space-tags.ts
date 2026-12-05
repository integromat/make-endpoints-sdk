// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListSpaceTagsInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
};

export type ListSpaceTagsOutput = {
	/**
	 * The task tags of the Space.
	 *
	 * Items: A task tag.
	 */
	tags?: {
		/**
		 * The name of the tag.
		 */
		name?: string;
		/**
		 * The ID of the Space the tag belongs to.
		 */
		project_id?: string;
		/**
		 * The text color of the tag as a hex code.
		 */
		tag_fg?: string;
		/**
		 * The background color of the tag as a hex code.
		 */
		tag_bg?: string;
		/**
		 * The user ID of the tag creator.
		 */
		creator?: number;
	}[];
};

/**
 * List space tags
 * Returns the task tags of a space.
 */
export async function listSpaceTags(
	this: EndpointFunctionThis,
	payload: {
		input: ListSpaceTagsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListSpaceTagsOutput>> {
	const response = await this.endpointCaller<ListSpaceTagsOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listSpaceTags',
		},
		payload,
	);
	return response;
}
