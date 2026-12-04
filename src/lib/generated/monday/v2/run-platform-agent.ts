// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type RunPlatformAgentInput = {
	/**
	 * The instruction or question for the agent. It can reference boards, items and people by name; the agent reads the current time rounded down to 5 minutes.
	 */
	prompt: string;
	/**
	 * Your own stable identifier for a conversation, e.g. an item ID or `support-thread-42`. Reuse it to let the agent recall earlier turns; a new value starts a fresh conversation. Omitted from the request when empty.
	 */
	contextId?: string;
	/**
	 * When true the agent completes the whole task in one pass without pausing for confirmation, even for risky actions — use for unattended workflows. When false (default) it may stop and ask a clarifying question instead of acting.
	 */
	noHumanInTheLoop?: boolean;
	/**
	 * The timezone used to resolve relative times in the prompt (e.g. "tomorrow 9am").
	 */
	timezone?: string;
};

export type RunPlatformAgentOutput = {
	/**
	 * The agent's reply text. In interactive mode this may be a clarifying question rather than a result.
	 */
	response?: string;
	/**
	 * The conversation identifier, echoed back when one was sent; `null` otherwise.
	 */
	contextId?: string;
};

/**
 * Run platform agent
 * Sends a prompt to monday.com's Platform Agent (Sidekick), which can read and act on the account's data, and returns its reply.
 */
export async function runPlatformAgent(
	this: EndpointFunctionThis,
	payload: {
		input: RunPlatformAgentInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<RunPlatformAgentOutput>> {
	const response = await this.endpointCaller<RunPlatformAgentOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'runPlatformAgent',
		},
		payload,
	);
	return response;
}
