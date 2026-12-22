// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateWorkbookSessionInput = {
	/**
	 * The ID of the drive that holds the workbook. Take it from `parentReference.driveId` of the file's drive item, or from `GET /v1.0/me/drive` for the signed-in user's OneDrive.
	 */
	driveId: string;
	/**
	 * The drive item ID of the workbook file (`.xlsx` or `.xlsm`). It is the `id` of the file's drive item: find it with the arbitraryCall endpoint, for example `GET /v1.0/drives/{driveId}/root/search(q='Book.xlsx')` or `GET /v1.0/me/drive/root/search(q='Book.xlsx')`, or by listing a folder with `GET /v1.0/drives/{driveId}/root/children`.
	 */
	itemId: string;
	/**
	 * Whether changes made in the session are saved to the file. `true` creates a persistent session. `false` creates a non-persistent session whose changes are discarded when the session expires, useful for calculations or analysis that must not alter the file. Omitted, the session is persistent (`true`).
	 */
	persistChanges?: boolean;
};

export type CreateWorkbookSessionOutput = {
	/**
	 * The OData metadata URL that describes the response.
	 */
	'@odata.context'?: string;
	/**
	 * The session ID. Pass it as `workbookSessionId` to the other workbook endpoints and to the closeWorkbookSession endpoint.
	 */
	id?: string;
	/**
	 * Whether changes made in this session are saved to the file.
	 */
	persistChanges?: boolean;
};

/**
 * Create a workbook session
 * Creates a new session on a workbook so that several calls can share it.
 */
export async function createWorkbookSession(
	this: EndpointFunctionThis,
	payload: {
		input: CreateWorkbookSessionInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateWorkbookSessionOutput>> {
	const response = await this.endpointCaller<CreateWorkbookSessionOutput>(
		{
			appName: 'microsoft-excel',
			appVersion: 2,
			endpointName: 'createWorkbookSession',
		},
		payload,
	);
	return response;
}
