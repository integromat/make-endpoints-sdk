// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { createIdea } from './create-idea.ts';
import { createPost } from './create-post.ts';
import { deletePost } from './delete-post.ts';
import { editPost } from './edit-post.ts';
import { getChannel } from './get-channel.ts';
import { getDailyPostingLimits } from './get-daily-posting-limits.ts';
import { getPost } from './get-post.ts';
import { listChannels } from './list-channels.ts';
import { listOrganizations } from './list-organizations.ts';
import { listPosts } from './list-posts.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CreateIdeaInput, CreateIdeaOutput } from './create-idea.ts';
export type { CreatePostInput, CreatePostOutput } from './create-post.ts';
export type { DeletePostInput, DeletePostOutput } from './delete-post.ts';
export type { EditPostInput, EditPostOutput } from './edit-post.ts';
export type { GetChannelInput, GetChannelOutput } from './get-channel.ts';
export type {
	GetDailyPostingLimitsInput,
	GetDailyPostingLimitsOutput,
} from './get-daily-posting-limits.ts';
export type { GetPostInput, GetPostOutput } from './get-post.ts';
export type { ListChannelsInput, ListChannelsOutput } from './list-channels.ts';
export type { ListOrganizationsInput, ListOrganizationsOutput } from './list-organizations.ts';
export type { ListPostsInput, ListPostsOutput } from './list-posts.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		createIdea: createIdea.bind({ endpointCaller }),
		createPost: createPost.bind({ endpointCaller }),
		deletePost: deletePost.bind({ endpointCaller }),
		editPost: editPost.bind({ endpointCaller }),
		getChannel: getChannel.bind({ endpointCaller }),
		getDailyPostingLimits: getDailyPostingLimits.bind({ endpointCaller }),
		getPost: getPost.bind({ endpointCaller }),
		listChannels: listChannels.bind({ endpointCaller }),
		listOrganizations: listOrganizations.bind({ endpointCaller }),
		listPosts: listPosts.bind({ endpointCaller }),
	};
};

export class BufferV3Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
