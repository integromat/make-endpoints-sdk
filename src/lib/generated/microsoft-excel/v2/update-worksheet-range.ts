// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type UpdateWorksheetRangeInput = {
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
	 * A two-dimensional array of raw cell values (rows, then columns) with the same dimensions as the range, for example `[["Name", "Qty"], ["Pen", 3]]`. A `null` cell is left unchanged.
	 */
	values?: Record<string, JSONValue>[][];
	/**
	 * A two-dimensional array of formulas in A1-style notation with the same dimensions as the range, for example `[[null, "=B1*2"]]`. A `null` cell is left unchanged.
	 */
	formulas?: Record<string, JSONValue>[][];
	/**
	 * A two-dimensional array of formulas in A1-style notation in the user's language and number-formatting locale. A `null` cell is left unchanged.
	 */
	formulasLocal?: Record<string, JSONValue>[][];
	/**
	 * A two-dimensional array of formulas in R1C1-style notation. A `null` cell is left unchanged.
	 */
	formulasR1C1?: Record<string, JSONValue>[][];
	/**
	 * A two-dimensional array of Excel number format codes, for example `[["m-ddd", "0.00"]]`. A `null` cell is left unchanged.
	 */
	numberFormat?: string[][];
	/**
	 * Set to `true` to hide all columns of the range, `false` to show them.
	 */
	columnHidden?: boolean;
	/**
	 * Set to `true` to hide all rows of the range, `false` to show them.
	 */
	rowHidden?: boolean;
};

export type UpdateWorksheetRangeOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The OData type of the resource, for example `#microsoft.graph.workbookRange`. May be absent.
	 */
	'@odata.type'?: string;
	/**
	 * The OData entity reference of the resource. May be absent.
	 */
	'@odata.id'?: string;
	/**
	 * The range reference in A1 style, including the sheet name, for example `Sheet1!A1:B4`.
	 */
	address?: string;
	/**
	 * The range reference in the language of the user.
	 */
	addressLocal?: string;
	/**
	 * The number of cells in the range.
	 */
	cellCount?: number;
	/**
	 * The total number of columns in the range.
	 */
	columnCount?: number;
	/**
	 * Whether all columns of the range are hidden.
	 */
	columnHidden?: boolean;
	/**
	 * The zero-based column number of the first cell in the range.
	 */
	columnIndex?: number;
	/**
	 * A two-dimensional array with the formula of each cell in A1-style notation.
	 */
	formulas?: Record<string, JSONValue>[][];
	/**
	 * A two-dimensional array with the formula of each cell in A1-style notation in the user's language and number-formatting locale.
	 */
	formulasLocal?: Record<string, JSONValue>[][];
	/**
	 * A two-dimensional array with the formula of each cell in R1C1-style notation.
	 */
	formulasR1C1?: Record<string, JSONValue>[][];
	/**
	 * Whether all cells of the range are hidden.
	 */
	hidden?: boolean;
	/**
	 * A two-dimensional array with the Excel number format code of each cell.
	 */
	numberFormat?: string[][];
	/**
	 * The total number of rows in the range.
	 */
	rowCount?: number;
	/**
	 * Whether all rows of the range are hidden.
	 */
	rowHidden?: boolean;
	/**
	 * The zero-based row number of the first cell in the range.
	 */
	rowIndex?: number;
	/**
	 * A two-dimensional array with the displayed text of each cell. Independent of the cell width.
	 */
	text?: string[][];
	/**
	 * A two-dimensional array with the data type of each cell: `Unknown`, `Empty`, `String`, `Integer`, `Double`, `Boolean` or `Error`.
	 */
	valueTypes?: string[][];
	/**
	 * A two-dimensional array with the raw value of each cell: a string, a number or a boolean. A cell with an error returns the error string.
	 */
	values?: Record<string, JSONValue>[][];
};

/**
 * Update a worksheet range
 * Writes values, formulas or number formats into a range of cells of a worksheet.
 */
export async function updateWorksheetRange(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateWorksheetRangeInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateWorksheetRangeOutput>> {
	const response = await this.endpointCaller<UpdateWorksheetRangeOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'updateWorksheetRange',
		},
		payload,
	);
	return response;
}
