// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type AddWorksheetTableRowInput = {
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
	 * The ID or the name of the table, for example `Table1`. Table names are unique within the workbook.
	 */
	tableIdOrName: string;
	/**
	 * A two-dimensional array of raw cell values, one inner array per row, with one value per table column, for example `[["Pen", 3, 1.5]]`. Several inner arrays add several rows in one call. The response returns the first added row only.
	 */
	values: Record<string, JSONValue>[][];
	/**
	 * The zero-based position of the new row within the data rows. Rows below it move down. Omit it to append at the end of the table.
	 */
	index?: number;
};

export type AddWorksheetTableRowOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The OData type of the resource, for example `#microsoft.graph.workbookTableRow`. May be absent.
	 */
	'@odata.type'?: string;
	/**
	 * The OData entity reference of the resource. May be absent.
	 */
	'@odata.id'?: string;
	/**
	 * The zero-based index of the row within the rows collection of the table.
	 */
	index?: number;
	/**
	 * A two-dimensional array with the raw value of each cell of the row: a string, a number or a boolean. A cell with an error returns the error string.
	 */
	values?: Record<string, JSONValue>[][];
};

/**
 * Add a table row on a worksheet
 * Adds a row to a table addressed through its worksheet.
 */
export async function addWorksheetTableRow(
	this: EndpointFunctionThis,
	payload: {
		input: AddWorksheetTableRowInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<AddWorksheetTableRowOutput>> {
	const response = await this.endpointCaller<AddWorksheetTableRowOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'addWorksheetTableRow',
		},
		payload,
	);
	return response;
}
