// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type UpdateCommentInput = {
	/**
	 * The ID of the comment.
	 */
	comment_id: string;
	/**
	 * The new text of the comment in plain text. It replaces the current text.
	 */
	comment_text?: string;
	/**
	 * The ID of the user to assign the comment to.
	 */
	assignee?: number;
	/**
	 * The ID of the user group to assign the comment to.
	 */
	group_assignee?: string;
	/**
	 * Set to `true` to resolve the comment or `false` to reopen it.
	 */
	resolved?: boolean;
};

export type UpdateCommentOutput = Record<string, never>;

/**
 * Update a comment
 * Replaces the text of a comment, assigns it, or resolves it.
 */
export async function updateComment(
	this: EndpointFunctionThis,
	payload: {
		input: UpdateCommentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<UpdateCommentOutput>> {
	const response = await this.endpointCaller<UpdateCommentOutput>(
		{
			appName: 'clickup',
			appVersion: 2,
			endpointName: 'updateComment',
		},
		payload,
	);
	return response;
}
