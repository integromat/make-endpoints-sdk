// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateSpaceTagInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
	/**
	 * The tag to create.
	 */
	tag: {
		/**
		 * The name of the tag. Do not use a slash (`/`). ClickUp creates such a tag, but it can't be added to a task, edited, or deleted through the API afterwards.
		 */
		name?: string;
		/**
		 * The text color of the tag as a hex code, for example `#ffffff`.
		 */
		tag_fg?: string;
		/**
		 * The background color of the tag as a hex code, for example `#7c4dff`.
		 */
		tag_bg?: string;
	};
};

export type CreateSpaceTagOutput = Record<string, never>;

/**
 * Create a space tag
 * Adds a task tag to a space.
 */
export async function createSpaceTag(
	this: EndpointFunctionThis,
	payload: {
		input: CreateSpaceTagInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateSpaceTagOutput>> {
	const response = await this.endpointCaller<CreateSpaceTagOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'createSpaceTag',
		},
		payload,
	);
	return response;
}
