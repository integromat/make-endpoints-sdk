// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteTableInput = {
	/**
	 * The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.
	 */
	driveId: string;
	/**
	 * The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.
	 */
	itemId: string;
	/**
	 * The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header. Omit it to run the call without a session; Excel then persists the change immediately. Do not mix session and sessionless calls on one workbook: a change made in a session can take a while to show up in a sessionless call.
	 */
	workbookSessionId?: string;
	/**
	 * The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.
	 */
	tableIdOrName: string;
};

export type DeleteTableOutput = Record<string, never>;

/**
 * Delete a table
 * Deletes a table and its cells from a workbook.
 */
export async function deleteTable(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteTableInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteTableOutput>> {
	const response = await this.endpointCaller<DeleteTableOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'deleteTable',
		},
		payload,
	);
	return response;
}
