// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListTimeEntryHistoryInput = {
	/**
	 * The ID of the Workspace.
	 */
	team_id: string;
	/**
	 * The ID of the time entry. Get it from the listTimeEntries endpoint.
	 */
	timer_id: string;
};

export type ListTimeEntryHistoryOutput = {
	/**
	 * The changes made to the time entry.
	 *
	 * Items: A change of the time entry.
	 */
	data?: {
		/**
		 * The ID of the change.
		 */
		id?: string;
		/**
		 * The changed field, for example `duration` or `description`.
		 */
		field?: string;
		/**
		 * The previous value.
		 */
		before?: Record<string, JSONValue>;
		/**
		 * The new value.
		 */
		after?: Record<string, JSONValue>;
		/**
		 * The date of the change. Unix time in milliseconds, returned as a string.
		 */
		date?: string;
		/**
		 * The ID of the user who made the change.
		 */
		user_id?: string;
		/**
		 * The ID of the task of the time entry.
		 */
		task_id?: string;
	}[];
};

/**
 * List time entry history
 * Returns the changes made to a time entry.
 */
export async function listTimeEntryHistory(
	this: EndpointFunctionThis,
	payload: {
		input: ListTimeEntryHistoryInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListTimeEntryHistoryOutput>> {
	const response = await this.endpointCaller<ListTimeEntryHistoryOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'listTimeEntryHistory',
		},
		payload,
	);
	return response;
}
