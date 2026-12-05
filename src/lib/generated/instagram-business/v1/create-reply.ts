// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateReplyInput = {
	/**
	 * The ID of a top-level comment on media of the connected account. Get it with listMediaComments. Hidden comments and comments on live videos cannot be replied to.
	 */
	ig_comment_id: string;
	/**
	 * The text of the reply.
	 */
	message: string;
};

export type CreateReplyOutput = {
	/**
	 * The ID of the new reply.
	 */
	id?: string;
};

/**
 * Create a reply
 * Replies to a comment on Instagram media.
 */
export async function createReply(
	this: EndpointFunctionThis,
	payload: {
		input: CreateReplyInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateReplyOutput>> {
	const response = await this.endpointCaller<CreateReplyOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'createReply',
		},
		payload,
	);
	return response;
}
