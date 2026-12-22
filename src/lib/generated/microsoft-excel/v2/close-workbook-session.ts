// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CloseWorkbookSessionInput = {
	/**
	 * The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.
	 */
	driveId: string;
	/**
	 * The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.
	 */
	itemId: string;
	/**
	 * The session ID returned by the createWorkbookSession endpoint. Sent as the `workbook-session-id` header.
	 */
	workbookSessionId: string;
};

export type CloseWorkbookSessionOutput = Record<string, never>;

/**
 * Close a workbook session
 * Closes an existing workbook session.
 */
export async function closeWorkbookSession(
	this: EndpointFunctionThis,
	payload: {
		input: CloseWorkbookSessionInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CloseWorkbookSessionOutput>> {
	const response = await this.endpointCaller<CloseWorkbookSessionOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'closeWorkbookSession',
		},
		payload,
	);
	return response;
}
