// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListBoardActivityLogsInput = {
	/**
	 * The board's unique identifier.
	 */
	board_id: string;
	/**
	 * Returns events from this date and time (inclusive).
	 */
	from?: string;
	/**
	 * Returns events up to this date and time (inclusive).
	 */
	to?: string;
	/**
	 * Returns events for these items only.
	 *
	 * Items: An item's unique identifier.
	 */
	item_ids?: string[];
	/**
	 * Returns events initiated by these users only.
	 *
	 * Items: A user's unique identifier.
	 */
	user_ids?: string[];
	/**
	 * Returns events for these groups only.
	 *
	 * Items: A group's unique identifier.
	 */
	group_ids?: string[];
	/**
	 * Returns events for these columns only.
	 *
	 * Items: A column's unique identifier.
	 */
	column_ids?: string[];
	/**
	 * The number of events per page. Defaults to 25.
	 */
	limit?: number;
	/**
	 * The page number to return. Starts at 1.
	 */
	page?: number;
};

export type ListBoardActivityLogsOutput = {
	/**
	 * The board's events, newest first.
	 *
	 * Items: An activity log event.
	 */
	activity_logs?: {
		/**
		 * The event's unique identifier.
		 */
		id?: string;
		/**
		 * The action that took place, e.g. `create_pulse`, `update_column_value`, `add_owner`.
		 */
		event?: string;
		/**
		 * The entity that was changed: `board` or `pulse` (item).
		 */
		entity?: string;
		/**
		 * The event payload as a JSON string. Parse it to get item, board, column and value details.
		 */
		data?: string;
		/**
		 * The unique identifier of the user who initiated the event.
		 */
		user_id?: string;
		/**
		 * The unique identifier of the account.
		 */
		account_id?: string;
		/**
		 * The event time as a 17-digit Unix timestamp. Divide by 10,000 for milliseconds or by 10,000,000 for seconds.
		 */
		created_at?: string;
	}[];
};

/**
 * List board activity logs
 * Returns a page of a board's activity log events, newest first, with optional filters.
 */
export async function listBoardActivityLogs(
	this: EndpointFunctionThis,
	payload: {
		input: ListBoardActivityLogsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListBoardActivityLogsOutput>> {
	const response = await this.endpointCaller<ListBoardActivityLogsOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'listBoardActivityLogs',
		},
		payload,
	);
	return response;
}
