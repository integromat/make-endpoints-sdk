// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListTablesInput = {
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
	 * A comma-separated list of properties to return, for example `id,name,style,showHeaders`. Sent as `$select`.
	 */
	select?: string;
	/**
	 * An OData `$filter` expression, for example `showHeaders eq true`. Sent as `$filter`. Microsoft Graph accepts it on workbook collections but returns every item regardless (a no-match filter still returned all items, observed on worksheets, tables, columns and rows).
	 */
	filter?: string;
	/**
	 * An OData `$orderby` expression, for example `name desc`. Sent as `$orderby`. Microsoft Graph accepts it on workbook collections but returns the items in position order regardless.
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

export type ListTablesOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The tables of the worksheet.
	 *
	 * Items: A table of the worksheet.
	 */
	value?: {
		/**
		 * The OData entity reference of the resource. May be absent.
		 */
		'@odata.id'?: string;
		/**
		 * The OData type of the resource, for example `#microsoft.graph.workbookTable`. May be absent.
		 */
		'@odata.type'?: string;
		/**
		 * The unique identifier of the table in the workbook. Stays the same when the table is renamed.
		 */
		id?: string;
		/**
		 * The name of the table.
		 */
		name?: string;
		/**
		 * Whether the header row is visible.
		 */
		showHeaders?: boolean;
		/**
		 * Whether the total row is visible.
		 */
		showTotals?: boolean;
		/**
		 * The table style, for example `TableStyleMedium2`, or the name of a custom style of the workbook.
		 */
		style?: string;
		/**
		 * Whether the first column has special formatting.
		 */
		highlightFirstColumn?: boolean;
		/**
		 * Whether the last column has special formatting.
		 */
		highlightLastColumn?: boolean;
		/**
		 * Whether odd and even columns are highlighted differently.
		 */
		showBandedColumns?: boolean;
		/**
		 * Whether odd and even rows are highlighted differently.
		 */
		showBandedRows?: boolean;
		/**
		 * Whether the filter buttons are visible at the top of each column header.
		 */
		showFilterButton?: boolean;
		/**
		 * A legacy identifier used by older Excel clients. Stays the same when the table is renamed.
		 */
		legacyId?: string;
	}[];
	/**
	 * The URL of the next page of results. Absent on the last page. To follow it with the arbitraryCall endpoint, strip `https://graph.microsoft.com` and pass the remaining path and query string in `url`.
	 */
	'@odata.nextLink'?: string;
};

/**
 * List tables of a worksheet
 * Retrieves the tables of a worksheet.
 */
export async function listTables(
	this: EndpointFunctionThis,
	payload: {
		input: ListTablesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTablesOutput>> {
	const response = await this.endpointCaller<ListTablesOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'listTables',
		},
		payload,
	);
	return response;
}
