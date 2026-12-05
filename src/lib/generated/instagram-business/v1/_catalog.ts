// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { createCarouselPhoto } from './create-carousel-photo.ts';
import { createReply } from './create-reply.ts';
import { downloadMedia } from './download-media.ts';
import { getAlbumMedia } from './get-album-media.ts';
import { getContainerStatus } from './get-container-status.ts';
import { getMediaInsights } from './get-media-insights.ts';
import { getUserData } from './get-user-data.ts';
import { getUserInsights2 } from './get-user-insights2.ts';
import { getUserMedia } from './get-user-media.ts';
import { listCommentReplies } from './list-comment-replies.ts';
import { listInstagramAccounts } from './list-instagram-accounts.ts';
import { listMediaComments } from './list-media-comments.ts';
import { listUserStories } from './list-user-stories.ts';
import { publishMedia } from './publish-media.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type {
	CreateCarouselPhotoInput,
	CreateCarouselPhotoOutput,
} from './create-carousel-photo.ts';
export type { CreateReplyInput, CreateReplyOutput } from './create-reply.ts';
export type { DownloadMediaInput, DownloadMediaOutput } from './download-media.ts';
export type { GetAlbumMediaInput, GetAlbumMediaOutput } from './get-album-media.ts';
export type { GetContainerStatusInput, GetContainerStatusOutput } from './get-container-status.ts';
export type { GetMediaInsightsInput, GetMediaInsightsOutput } from './get-media-insights.ts';
export type { GetUserDataInput, GetUserDataOutput } from './get-user-data.ts';
export type { GetUserInsights2Input, GetUserInsights2Output } from './get-user-insights2.ts';
export type { GetUserMediaInput, GetUserMediaOutput } from './get-user-media.ts';
export type { ListCommentRepliesInput, ListCommentRepliesOutput } from './list-comment-replies.ts';
export type {
	ListInstagramAccountsInput,
	ListInstagramAccountsOutput,
} from './list-instagram-accounts.ts';
export type { ListMediaCommentsInput, ListMediaCommentsOutput } from './list-media-comments.ts';
export type { ListUserStoriesInput, ListUserStoriesOutput } from './list-user-stories.ts';
export type { PublishMediaInput, PublishMediaOutput } from './publish-media.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		createCarouselPhoto: createCarouselPhoto.bind({ endpointCaller }),
		createReply: createReply.bind({ endpointCaller }),
		downloadMedia: downloadMedia.bind({ endpointCaller }),
		getAlbumMedia: getAlbumMedia.bind({ endpointCaller }),
		getContainerStatus: getContainerStatus.bind({ endpointCaller }),
		getMediaInsights: getMediaInsights.bind({ endpointCaller }),
		getUserData: getUserData.bind({ endpointCaller }),
		getUserInsights2: getUserInsights2.bind({ endpointCaller }),
		getUserMedia: getUserMedia.bind({ endpointCaller }),
		listCommentReplies: listCommentReplies.bind({ endpointCaller }),
		listInstagramAccounts: listInstagramAccounts.bind({ endpointCaller }),
		listMediaComments: listMediaComments.bind({ endpointCaller }),
		listUserStories: listUserStories.bind({ endpointCaller }),
		publishMedia: publishMedia.bind({ endpointCaller }),
	};
};

export class InstagramBusinessV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
