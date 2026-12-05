// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteFolderInput = {
	/**
	 * The ID of the Folder.
	 */
	folder_id: string;
};

export type DeleteFolderOutput = Record<string, never>;

/**
 * Delete a folder
 * Deletes a folder from a space.
 */
export async function deleteFolder(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteFolderInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteFolderOutput>> {
	const response = await this.endpointCaller<DeleteFolderOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'deleteFolder',
		},
		payload,
	);
	return response;
}
