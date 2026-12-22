// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UpdateTableColumnInput = {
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
	/**
	 * The ID or the name of the table column.
	 */
	columnIdOrName: string;
	/**
	 * The new name of the column (its header cell).
	 */
	name?: string;
	/**
	 * A two-dimensional array with one value per cell of the column, header first, one inner array per cell, for example `[["Price"], [1.5], [2]]`. A `null` cell is left unchanged.
	 */
	values?: Record<string, JSONValue>[][];
};

export type UpdateTableColumnOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The OData type of the resource, for example `#microsoft.graph.workbookTableColumn`. May be absent.
	 */
	'@odata.type'?: string;
	/**
	 * The OData entity reference of the resource. May be absent.
	 */
	'@odata.id'?: string;
	/**
	 * The unique identifier of the column within the table.
	 */
	id?: string;
	/**
	 * The zero-based index of the column within the columns collection of the table.
	 */
	index?: number;
	/**
	 * The name of the table column.
	 */
	name?: string;
	/**
	 * A two-dimensional array with the raw value of each cell of the column, header and total rows included: a string, a number or a boolean. A cell with an error returns the error string.
	 */
	values?: Record<string, JSONValue>[][];
};

/**
 * Update a table column
 * Updates the name or the values of a table column.
 */
export async function updateTableColumn(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateTableColumnInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateTableColumnOutput>> {
	const response = await this.endpointCaller<UpdateTableColumnOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'updateTableColumn',
		},
		payload,
	);
	return response;
}
