// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListWorksheetsInput = {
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
	 * A comma-separated list of properties to return, for example `id,name,position,visibility`. Sent as `$select`.
	 */
	select?: string;
	/**
	 * An OData `$filter` expression, for example `visibility eq 'Visible'`. Sent as `$filter`. Microsoft Graph accepts it on workbook collections but returns every item regardless (a no-match filter still returned all items, observed on worksheets, tables, columns and rows).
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

export type ListWorksheetsOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The worksheets of the workbook.
	 *
	 * Items: A worksheet of the workbook.
	 */
	value?: {
		/**
		 * The OData entity reference of the resource. May be absent.
		 */
		'@odata.id'?: string;
		/**
		 * The OData type of the resource, for example `#microsoft.graph.workbookWorksheet`. May be absent.
		 */
		'@odata.type'?: string;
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
	}[];
	/**
	 * The URL of the next page of results. Absent on the last page. To follow it with the arbitraryCall endpoint, strip `https://graph.microsoft.com` and pass the remaining path and query string in `url`.
	 */
	'@odata.nextLink'?: string;
};

/**
 * List worksheets
 * Retrieves the worksheets of a workbook.
 */
export async function listWorksheets(
	this: EndpointFunctionThis,
	payload: {
		input: ListWorksheetsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListWorksheetsOutput>> {
	const response = await this.endpointCaller<ListWorksheetsOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'listWorksheets',
		},
		payload,
	);
	return response;
}
