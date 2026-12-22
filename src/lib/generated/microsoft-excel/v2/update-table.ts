// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateTableInput = {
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
	 * The new name of the table. Must be unique in the workbook.
	 */
	name?: string;
	/**
	 * Set to `true` to show the header row, `false` to remove it.
	 */
	showHeaders?: boolean;
	/**
	 * Set to `true` to show the total row, `false` to remove it.
	 */
	showTotals?: boolean;
	/**
	 * The table style: `TableStyleLight1` to `TableStyleLight21`, `TableStyleMedium1` to `TableStyleMedium28`, `TableStyleDark1` to `TableStyleDark11`, or the name of a custom style present in the workbook.
	 */
	style?: string;
};

export type UpdateTableOutput = {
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
 * Update a table
 * Updates the name, header row, total row or style of a table.
 */
export async function updateTable(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateTableInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateTableOutput>> {
	const response = await this.endpointCaller<UpdateTableOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'updateTable',
		},
		payload,
	);
	return response;
}
