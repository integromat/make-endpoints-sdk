// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type AddWorksheetInput = {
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
	 * The name of the new worksheet. Must be unique in the workbook. When omitted, Excel picks the name (`Sheet2`, `Sheet3`, ...).
	 */
	name?: string;
};

export type AddWorksheetOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The OData type of the resource, for example `#microsoft.graph.workbookWorksheet`. May be absent.
	 */
	'@odata.type'?: string;
	/**
	 * The OData entity reference of the resource. May be absent.
	 */
	'@odata.id'?: string;
	/**
	 * The unique identifier of the worksheet in the workbook. Stays the same when the worksheet is renamed or moved.
	 */
	id?: string;
	/**
	 * The display name of the worksheet.
	 */
	name?: string;
	/**
	 * The zero-based position of the worksheet within the workbook.
	 */
	position?: number;
	/**
	 * The visibility of the worksheet: `Visible`, `Hidden` or `VeryHidden`.
	 */
	visibility?: string;
};

/**
 * Add a worksheet
 * Adds a new worksheet to a workbook.
 */
export async function addWorksheet(
	this: EndpointFunctionThis,
	payload: {
		input: AddWorksheetInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<AddWorksheetOutput>> {
	const response = await this.endpointCaller<AddWorksheetOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'addWorksheet',
		},
		payload,
	);
	return response;
}
