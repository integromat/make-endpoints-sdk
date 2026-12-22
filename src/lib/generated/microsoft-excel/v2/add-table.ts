// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type AddTableInput = {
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
	 * The address of the range that becomes the table, including the sheet name, for example `Sheet1!A1:D10`. Quote the sheet name whenever it contains anything other than letters and digits, such as a space, a hyphen or `&`: `'My Sheet'!A1:D10`, `'report-2026'!A1:D10`; unquoted, such a name is rejected with `400`. Without a sheet name the currently active sheet is used.
	 */
	address: string;
	/**
	 * Whether the first row of the range holds the column names. When `false`, Excel inserts a generated header row (`Column1`, `Column2`, ...) and shifts the data down by one row. Required: Microsoft Graph treats a missing value as `false`, which silently turns an intended header row into data.
	 */
	hasHeaders: boolean;
};

export type AddTableOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The OData type of the resource, for example `#microsoft.graph.workbookTable`. May be absent.
	 */
	'@odata.type'?: string;
	/**
	 * The OData entity reference of the resource. May be absent.
	 */
	'@odata.id'?: string;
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
};

/**
 * Add a table
 * Creates a table from a range of cells.
 */
export async function addTable(
	this: EndpointFunctionThis,
	payload: {
		input: AddTableInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<AddTableOutput>> {
	const response = await this.endpointCaller<AddTableOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'addTable',
		},
		payload,
	);
	return response;
}
