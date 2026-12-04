// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type RunMondayAiInput = {
	/**
	 * The conversation so far, in order. Put instructions in a `system` message, the request in a `user` message, and prior replies as `assistant` messages for multi-turn use.
	 *
	 * Items: A single chat message.
	 */
	messages: {
		/**
		 * Who the message is from.
		 */
		role: 'system' | 'user' | 'assistant';
		/**
		 * The message text.
		 */
		content: string;
	}[];
	/**
	 * The model alias or ID. Aliases: `monday-fast`, `monday-standard` (default), `monday-powerful`. Direct vendor IDs such as `gpt-4.1` or `claude-sonnet-4-6` are also accepted; prefer aliases.
	 */
	model?: string;
	/**
	 * Sampling temperature between 0 and 2. Lower values are more focused and deterministic; higher values are more creative. Defaults to 1.
	 */
	temperature?: number;
	/**
	 * The maximum number of tokens to generate. Omit to let the model decide.
	 */
	max_tokens?: number;
	/**
	 * Nucleus sampling: only tokens within this cumulative probability mass are considered (0–1). Alter this or `temperature`, not both.
	 */
	top_p?: number;
	/**
	 * Up to 4 sequences at which generation stops.
	 *
	 * Items: A stop sequence.
	 */
	stop?: string[];
	/**
	 * Forces the reply to be a valid JSON object. Also ask for JSON in your messages. Omit for plain text.
	 */
	response_format?: '' | 'json_object';
};

export type RunMondayAiOutput = {
	/**
	 * The unique identifier of the completion.
	 */
	id?: string;
	/**
	 * The object type, always `chat.completion`.
	 */
	object?: string;
	/**
	 * The Unix timestamp (seconds) of when the completion was created.
	 */
	created?: number;
	/**
	 * The model that generated the reply.
	 */
	model?: string;
	/**
	 * The generated replies. Normally one.
	 *
	 * Items: A generated reply.
	 */
	choices?: {
		/**
		 * The index of the choice.
		 */
		index?: number;
		/**
		 * The generated message.
		 */
		message?: {
			/**
			 * The role of the author, `assistant`.
			 */
			role?: string;
			/**
			 * The reply text (a JSON string when `response_format` is `json_object`).
			 */
			content?: string;
		};
		/**
		 * Why generation stopped: `stop` (natural end or stop sequence), `length` (max tokens reached), or `content_filter`.
		 */
		finish_reason?: string;
	}[];
	/**
	 * Token usage for the request.
	 */
	usage?: {
		/**
		 * Tokens in the input messages.
		 */
		prompt_tokens?: number;
		/**
		 * Tokens in the generated reply.
		 */
		completion_tokens?: number;
		/**
		 * Total tokens used.
		 */
		total_tokens?: number;
	};
	/**
	 * The monday.com AI credits consumed by this request, as reported by the gateway.
	 */
	monday_credits_used?: number;
};

/**
 * Run monday.com AI
 * Sends a chat conversation to monday.com AI (OpenAI-compatible chat completions) and returns the generated reply.
 */
export async function runMondayAi(
	this: EndpointFunctionThis,
	payload: {
		input: RunMondayAiInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RunMondayAiOutput>> {
	const response = await this.endpointCaller<RunMondayAiOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'runMondayAi',
		},
		payload,
	);
	return response;
}
