// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type EditSpaceTagInput = {
	/**
	 * The ID of the Space.
	 */
	space_id: string;
	/**
	 * The current name of the tag. A tag with a slash (`/`) in its name can't be edited through the API.
	 */
	tag_name: string;
	/**
	 * The new values of the tag.
	 */
	tag: {
		/**
		 * The new name of the tag. Send the current name to keep it. Do not use a slash (`/`), because the tag can't be addressed through the API afterwards.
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

export type EditSpaceTagOutput = Record<string, never>;

/**
 * Edit a space tag
 * Renames a task tag of a space or changes its colors.
 */
export async function editSpaceTag(
	this: EndpointFunctionThis,
	payload: {
		input: EditSpaceTagInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<EditSpaceTagOutput>> {
	const response = await this.endpointCaller<EditSpaceTagOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'editSpaceTag',
		},
		payload,
	);
	return response;
}
