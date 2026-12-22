// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type DeleteWorksheetRangeInput = {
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
	 * The ID or the display name of the worksheet, for example `Sheet1` or `{00000000-0001-0000-0000-000000000000}`. A name that contains `#` cannot be sent in the URL; address such a sheet by its `{GUID}` ID (from the listWorksheets endpoint).
	 */
	worksheetIdOrName: string;
	/**
	 * The range address in A1 notation relative to the worksheet, for example `A1:C10` or `B2`. A named range of the worksheet is accepted too.
	 */
	address: string;
	/**
	 * The direction in which the remaining cells move to fill the deleted range.
	 */
	shift: 'Up' | 'Left';
};

export type DeleteWorksheetRangeOutput = Record<string, never>;

/**
 * Delete a worksheet range
 * Deletes the cells of a range of a worksheet and shifts the remaining cells.
 */
export async function deleteWorksheetRange(
	this: EndpointFunctionThis,
	payload: {
		input: DeleteWorksheetRangeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<DeleteWorksheetRangeOutput>> {
	const response = await this.endpointCaller<DeleteWorksheetRangeOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'deleteWorksheetRange',
		},
		payload,
	);
	return response;
}
