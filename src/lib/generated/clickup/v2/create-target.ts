// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateTargetInput = {
	/**
	 * The ID of the Goal (a UUID).
	 */
	goal_id: string;
	/**
	 * The name of the Target.
	 */
	name: string;
	/**
	 * The type of the Target.
	 */
	type: 'number' | 'currency' | 'boolean' | 'percentage' | 'automatic';
	/**
	 * The start value of the Target. Used by `number`, `currency`, and `percentage`. Optional; ClickUp uses `0` when omitted.
	 */
	steps_start?: number;
	/**
	 * The end (goal) value of the Target. Required for `number`, `currency`, `percentage`, and `automatic`; not needed for `boolean`.
	 */
	steps_end?: number;
	/**
	 * The unit of the Target. Used by `number` and `currency`; for `currency` use a currency code such as `USD`. ClickUp sets `%` for `percentage` and `tasks` for `automatic`.
	 */
	unit?: string;
	/**
	 * The IDs of the users who own the Target.
	 *
	 * Items: The ID of a ClickUp user.
	 */
	owners?: number[];
	/**
	 * The IDs of the tasks to link to the Target. Used by the `automatic` type.
	 *
	 * Items: The ID of a task.
	 */
	task_ids?: string[];
	/**
	 * The IDs of the Lists to link to the Target. Used by the `automatic` type.
	 *
	 * Items: The ID of a List.
	 */
	list_ids?: string[];
};

export type CreateTargetOutput = {
	/**
	 * The Target (key result).
	 */
	key_result?: {
		/**
		 * The ID of the Target (key result), a UUID.
		 */
		id?: string;
		/**
		 * The ID of the Goal the Target belongs to.
		 */
		goal_id?: string;
		/**
		 * The name of the Target.
		 */
		name?: string;
		/**
		 * The type of the Target: `number`, `currency`, `boolean`, `percentage`, or `automatic`.
		 */
		type?: string;
		/**
		 * The unit of the Target, for example a currency code, `%`, or `tasks`.
		 */
		unit?: string;
		/**
		 * The ID of the user who created the Target.
		 */
		creator?: number;
		/**
		 * The date the Target was created. Unix time in milliseconds, returned as a string.
		 */
		date_created?: string;
		/**
		 * The short sequential number of the Goal in the Workspace.
		 */
		goal_pretty_id?: string;
		/**
		 * The progress of the Target as a fraction between `0` and `1`, or `null`.
		 */
		percent_completed?: number;
		/**
		 * The ID of the Workspace.
		 */
		workspace_id?: string;
		/**
		 * The end value of the Target. Returned for `automatic` Targets, as a string.
		 */
		steps_end?: string;
		/**
		 * The current value of the Target. Returned for `automatic` Targets, as a string.
		 */
		steps_current?: string;
		/**
		 * The start value of the Target. Returned for `automatic` Targets.
		 */
		step_start?: number;
		/**
		 * Whether the Target is completed.
		 */
		completed?: boolean;
		/**
		 * The IDs of the tasks linked to the Target.
		 *
		 * Items: The ID of a linked task.
		 */
		task_ids?: string[];
		/**
		 * The IDs of the Lists linked to the Target.
		 *
		 * Items: The ID of a linked List.
		 */
		subcategory_ids?: string[];
		/**
		 * The owners of the Target.
		 *
		 * Items: An owner of the Target.
		 */
		owners?: {
			/**
			 * The ID of the user.
			 */
			id?: number;
			/**
			 * The name of the user, or `null`.
			 */
			username?: string;
			/**
			 * The initials of the user.
			 */
			initials?: string;
			/**
			 * The email address of the user.
			 */
			email?: string;
			/**
			 * The color of the user avatar as a hex code, or `null`.
			 */
			color?: string;
			/**
			 * The URL of the profile picture of the user, or `null`.
			 */
			profilePicture?: string;
		}[];
		/**
		 * The last progress update of the Target.
		 */
		last_action?: {
			/**
			 * The ID of the progress update.
			 */
			id?: string;
			/**
			 * The ID of the Target (key result).
			 */
			key_result_id?: string;
			/**
			 * The ID of the user who made the update.
			 */
			userid?: number;
			/**
			 * The date of the update. Unix time in milliseconds, returned as a string.
			 */
			date_modified?: string;
			/**
			 * The change in progress made by the update, or `null`.
			 */
			steps_taken?: string;
			/**
			 * The note added to the update.
			 */
			note?: string;
			/**
			 * The progress before the update, or `null`.
			 */
			steps_before?: string;
			/**
			 * The progress after the update, or `null`.
			 */
			steps_current?: string;
			/**
			 * The progress before the update as a number.
			 */
			steps_before_float?: number;
			/**
			 * The change in progress made by the update as a number.
			 */
			steps_taken_float?: number;
			/**
			 * The progress after the update as a number, or `null`.
			 */
			steps_current_float?: number;
			/**
			 * The ID of the Workspace.
			 */
			workspace_id?: string;
		};
	};
};

/**
 * Create a target
 * Adds a target (key result) to a goal.
 */
export async function createTarget(
	this: EndpointFunctionThis,
	payload: {
		input: CreateTargetInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateTargetOutput>> {
	const response = await this.endpointCaller<CreateTargetOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'createTarget',
		},
		payload,
	);
	return response;
}
