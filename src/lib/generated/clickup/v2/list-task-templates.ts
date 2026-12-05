// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListTaskTemplatesInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The page to return, starting at `0`.
	 */
	page?: number;
};

export type ListTaskTemplatesOutput = {
	/**
	 * The task templates.
	 *
	 * Items: A task template.
	 */
	templates?: {
		/**
		 * The ID of the task template. Use it with the createTaskFromTemplate endpoint.
		 */
		id?: string;
		/**
		 * The name of the task template.
		 */
		name?: string;
	}[];
};

/**
 * List task templates
 * Returns the task templates of a workspace.
 */
export async function listTaskTemplates(
	this: EndpointFunctionThis,
	payload: {
		input: ListTaskTemplatesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTaskTemplatesOutput>> {
	const response = await this.endpointCaller<ListTaskTemplatesOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listTaskTemplates',
		},
		payload,
	);
	return response;
}
