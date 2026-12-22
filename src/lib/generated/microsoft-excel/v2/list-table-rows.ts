// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListTableRowsInput = {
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
	 * A comma-separated list of properties to return, for example `index,values`. Sent as `$select`.
	 */
	select?: string;
	/**
	 * An OData `$filter` expression, for example `index ge 10`. Sent as `$filter`. Microsoft Graph accepts it on workbook collections but returns every item regardless (a no-match filter still returned all items, observed on worksheets, tables, columns and rows).
	 */
	filter?: string;
	/**
	 * An OData `$orderby` expression, for example `index desc`. Sent as `$orderby`. Microsoft Graph accepts it on workbook collections but returns the items in position order regardless.
	 */
	orderby?: string;
	/**
	 * The number of items to return in this page. Sent as `$top`.
	 */
	top?: number;
	/**
	 * The number of items to skip before the first returned item. Sent as `$skip`. Use it together with `top` to page through the collection. With `top` or `skip` set, no `@odata.nextLink` is returned; raise `skip` until `value` is empty.
	 */
	skip?: number;
};

export type ListTableRowsOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The rows of the table, in table order.
	 *
	 * Items: A row of the table.
	 */
	value?: {
		/**
		 * The OData entity reference of the resource. May be absent.
		 */
		'@odata.id'?: string;
		/**
		 * The OData type of the resource, for example `#microsoft.graph.workbookTableRow`. May be absent.
		 */
		'@odata.type'?: string;
		/**
		 * The zero-based index of the row within the rows collection of the table.
		 */
		index?: number;
		/**
		 * A two-dimensional array with the raw value of each cell of the row: a string, a number or a boolean. A cell with an error returns the error string.
		 */
		values?: Record<string, JSONValue>[][];
	}[];
	/**
	 * The URL of the next page of results. Absent on the last page. To follow it with the arbitraryCall endpoint, strip `https://graph.microsoft.com` and pass the remaining path and query string in `url`.
	 */
	'@odata.nextLink'?: string;
};

/**
 * List table rows
 * Retrieves the rows of a table of a worksheet.
 */
export async function listTableRows(
	this: EndpointFunctionThis,
	payload: {
		input: ListTableRowsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTableRowsOutput>> {
	const response = await this.endpointCaller<ListTableRowsOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'listTableRows',
		},
		payload,
	);
	return response;
}
