// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { createAstory } from './create-astory.ts';
import { deleteAstory } from './delete-astory.ts';
import { getAcomponent } from './get-acomponent.ts';
import { getAstory } from './get-astory.ts';
import { getDeliverySpace } from './get-delivery-space.ts';
import { getDeliveryStory } from './get-delivery-story.ts';
import { listComponents } from './list-components.ts';
import { listDeliveryDatasourceEntries } from './list-delivery-datasource-entries.ts';
import { listDeliveryDatasources } from './list-delivery-datasources.ts';
import { listDeliveryLinks } from './list-delivery-links.ts';
import { listDeliveryStories } from './list-delivery-stories.ts';
import { listDeliveryTags } from './list-delivery-tags.ts';
import { listSpaces } from './list-spaces.ts';
import { listStories } from './list-stories.ts';
import { publishAstory } from './publish-astory.ts';
import { unpublishAstory } from './unpublish-astory.ts';
import { updateAstory } from './update-astory.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CreateAStoryInput, CreateAStoryOutput } from './create-astory.ts';
export type { DeleteAStoryInput, DeleteAStoryOutput } from './delete-astory.ts';
export type { GetAComponentInput, GetAComponentOutput } from './get-acomponent.ts';
export type { GetAStoryInput, GetAStoryOutput } from './get-astory.ts';
export type { GetDeliverySpaceInput, GetDeliverySpaceOutput } from './get-delivery-space.ts';
export type { GetDeliveryStoryInput, GetDeliveryStoryOutput } from './get-delivery-story.ts';
export type { ListComponentsInput, ListComponentsOutput } from './list-components.ts';
export type {
	ListDeliveryDatasourceEntriesInput,
	ListDeliveryDatasourceEntriesOutput,
} from './list-delivery-datasource-entries.ts';
export type {
	ListDeliveryDatasourcesInput,
	ListDeliveryDatasourcesOutput,
} from './list-delivery-datasources.ts';
export type { ListDeliveryLinksInput, ListDeliveryLinksOutput } from './list-delivery-links.ts';
export type {
	ListDeliveryStoriesInput,
	ListDeliveryStoriesOutput,
} from './list-delivery-stories.ts';
export type { ListDeliveryTagsInput, ListDeliveryTagsOutput } from './list-delivery-tags.ts';
export type { ListSpacesInput, ListSpacesOutput } from './list-spaces.ts';
export type { ListStoriesInput, ListStoriesOutput } from './list-stories.ts';
export type { PublishAStoryInput, PublishAStoryOutput } from './publish-astory.ts';
export type { UnpublishAStoryInput, UnpublishAStoryOutput } from './unpublish-astory.ts';
export type { UpdateAStoryInput, UpdateAStoryOutput } from './update-astory.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		createAstory: createAstory.bind({ endpointCaller }),
		deleteAstory: deleteAstory.bind({ endpointCaller }),
		getAcomponent: getAcomponent.bind({ endpointCaller }),
		getAstory: getAstory.bind({ endpointCaller }),
		getDeliverySpace: getDeliverySpace.bind({ endpointCaller }),
		getDeliveryStory: getDeliveryStory.bind({ endpointCaller }),
		listComponents: listComponents.bind({ endpointCaller }),
		listDeliveryDatasourceEntries: listDeliveryDatasourceEntries.bind({ endpointCaller }),
		listDeliveryDatasources: listDeliveryDatasources.bind({ endpointCaller }),
		listDeliveryLinks: listDeliveryLinks.bind({ endpointCaller }),
		listDeliveryStories: listDeliveryStories.bind({ endpointCaller }),
		listDeliveryTags: listDeliveryTags.bind({ endpointCaller }),
		listSpaces: listSpaces.bind({ endpointCaller }),
		listStories: listStories.bind({ endpointCaller }),
		publishAstory: publishAstory.bind({ endpointCaller }),
		unpublishAstory: unpublishAstory.bind({ endpointCaller }),
		updateAstory: updateAstory.bind({ endpointCaller }),
	};
};

export class StoryblokV1Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
