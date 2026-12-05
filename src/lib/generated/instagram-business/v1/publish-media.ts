// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type PublishMediaInput = {
	/**
	 * The ID of the Instagram professional account (IG user) connected to a Facebook page that the connected user manages. Get it from `instagram_business_account.id` in listInstagramAccounts. The container is published on this account.
	 */
	ig_user_id: string;
	/**
	 * The ID of the media container to publish, returned by createCarouselPhoto. Its `status_code` must be `FINISHED` (check with getContainerStatus).
	 */
	creation_id: string;
};

export type PublishMediaOutput = {
	/**
	 * The ID of the published media.
	 */
	id?: string;
	/**
	 * A part of the request that was dropped although the media was published: `CAPTION_NOT_ATTACHED` or `USER_TAGGING_FAILURE`. Missing when there is nothing to report.
	 */
	config_issue?: string;
	/**
	 * The caption poll or comment prompt failed to attach although the media was published: `POLL_CREATION_FAILURE` or `PROMPT_CREATION_FAILURE`. Missing when the add-on attached or none was requested.
	 */
	caption_add_on_attachment_status?: string;
};

/**
 * Publish a media container
 * Publishes an Instagram media container as a post, reel, carousel, or story.
 */
export async function publishMedia(
	this: EndpointFunctionThis,
	payload: {
		input: PublishMediaInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<PublishMediaOutput>> {
	const response = await this.endpointCaller<PublishMediaOutput>(
		{
			appName: 'instagram-business',
			appVersion: 1,
			endpointName: 'publishMedia',
		},
		payload,
	);
	return response;
}
