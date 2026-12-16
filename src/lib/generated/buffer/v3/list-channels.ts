// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListChannelsInput = {
	/**
	 * A list of option filters - passing null means we don't want to filter.
	 */
	filter?: {
		/**
		 * If not defined, it returns all channels Else, if true, it only returns locked channels if false, it only returns not locked channels.
		 */
		isLocked?: boolean;
		/**
		 * If not passed, it return all channels Else, it filters the channels based on what the product supports.
		 */
		product?: '' | 'analyze' | 'buffer' | 'comments' | 'engage' | 'publish' | 'startPage';
	};
	/**
	 * The Organization id to fetch channels for.
	 */
	organizationId: string;
};

export type ListChannelsOutput = {
	/**
	 * Channels of the organization.
	 *
	 * Items: Channel entity.
	 */
	channels?: {
		/**
		 * The ID of the channel Source: mapper from channel collection - channel._id Defined in: both proposals.
		 */
		id?: string;
		/**
		 * The allowed actions for the current user Source: field resolver Defined in: new proposal.
		 *
		 * Items: A single allowed action. One of: `approvePosts`, `backfillChannel`, `exportInsights`, `interactWithTakeaways`, `manageCapabilities`, `manageChannelSettings`, `manageComments`, `manageDms`, `manageIntegrations`, `managePostingSchedule`, `manageUpdates`, `publishStartPage`, `readUpdates`, `reconnectChannel`, `removeChannel`, `scheduleUpdates`, `viewCapabilities`, `viewChannel`, `viewComments`, `viewDms`, `viewInsights`, `viewPublish`, `viewUpdates`.
		 */
		allowedActions?: string[];
		/**
		 * The avatar URL of the channel Source: mapper from channel collection - channel.avatar Defined in: both proposals.
		 */
		avatar?: string;
		/**
		 * Formatted name of the channel service and type: e.g. 'Twitter Profile' or 'Facebook Page' Source: mapper from channel collection - channel.service and channel.type Defined in: current implementation.
		 */
		descriptor?: string;
		/**
		 * The display name of the channel - nullable (reason?) Source: mapper from channel collection - channel.displayName Defined in: current implementation.
		 */
		displayName?: string;
		/**
		 * The channel's URL on the social network (e.g. instagram.com/username or facebook.com/page) Source: field resolver Returns null if the channel is not supported.
		 */
		externalLink?: string;
		/**
		 * Whether at least one member of the orginization who have access to this channel also has a user device registered for push notifications.
		 */
		hasActiveMemberDevice?: boolean;
		/**
		 * Indicates if the channel is properly connected to Buffer Source: mapper from channel collection - channel.credentials.invalid Defined in: both proposals.
		 */
		isDisconnected?: boolean;
		/**
		 * Indicates if the channel is locked - Locked channels can't be used for posting. A channel can be locked when the organization downgrades and reduces the channel quantity of their plan. Source: mapper from channel collection - channel.isLocked Defined in: both proposals.
		 */
		isLocked?: boolean;
		/**
		 * Indicates if the channel was recently created (in less than 10 seconds). This is used to determine the redirect modal after channel authorization Source: mapper from channel collection - channel.createdAt comparison with current time Defined in: current implementation.
		 */
		isNew?: boolean;
		/**
		 * Indicates is the queue is paused for the channel. A paused queue means schedules posts won't be published. Source: Field resolver - From profiles collection - profile.paused Defined in: new proposal.
		 */
		isQueuePaused?: boolean;
		/**
		 * Link Shortening settings for the channel.
		 */
		linkShortening?: {
			/**
			 * Configuration of link shortening integration. Null if disabled.
			 */
			config?: {
				/**
				 * Domain of the link shortener - eg buff.ly, dub.co, or the user's custom domain.
				 */
				domain?: string;
				/**
				 * Human readable string to describe the link shortening service.
				 */
				name?: string;
			};
			/**
			 * If link shortening is enabled for the channel.
			 */
			isEnabled?: boolean;
		};
		/**
		 * Metadata or settings depending on the service type - such as the server URL for Mastodon or Location data for Facebook/GPB Source: Field resolver - From channel collection: channel.locationData + channel.serverURL | profile collection: profile.default_to_reminder Defined in: new proposal.
		 */
		metadata?: {
			/**
			 * Which variant of the result this is: `InstagramMetadata`, `TiktokMetadata`, `YoutubeMetadata`, `PinterestMetadata`, `MastodonMetadata`, `BlueskyMetadata`, `GoogleBusinessMetadata`, `FacebookMetadata`, `TwitterMetadata`, `LinkedInMetadata`, `WhatsAppMetadata`.
			 */
			__typename?: string;
			/**
			 * Indicates if we should default to reminder for Instagram Source: field resolver: profile.default_to_reminders.
			 */
			defaultToReminders?: boolean;
			/**
			 * The list of boards the user has on Pinterest.
			 *
			 * Items: A Pinterest board.
			 */
			boards?: {
				/**
				 * The ID of the board.
				 */
				id?: string;
				/**
				 * The board avatar.
				 */
				avatar?: string;
				/**
				 * The board description.
				 */
				description?: string;
				/**
				 * The board name.
				 */
				name?: string;
				/**
				 * The ID of the service.
				 */
				serviceId?: string;
				/**
				 * The board URL.
				 */
				url?: string;
			}[];
			/**
			 * Maximum character limit allowed for this channel's server instance.
			 */
			maxCharacters?: number;
			/**
			 * The instance of mastodon of the channel.
			 */
			serverUrl?: string;
			/**
			 * Metadata about the location of the business associated with the channel. Only available for Facebook and GPB.
			 */
			locationData?: {
				/**
				 * Google Account Id of the business.
				 */
				googleAccountId?: string;
				/**
				 * Location of the business associated with the channel.
				 */
				location?: string;
				/**
				 * Link to the map.
				 */
				mapsLink?: string;
			};
			/**
			 * Indicates the type of subscription the user has on Twitter.
			 */
			subscriptionType?: string;
			/**
			 * Property parsed from scopes indicating whether the client should show the LinkedIn analytics refresh banner.
			 */
			shouldShowLinkedinAnalyticsRefreshBanner?: boolean;
			/**
			 * The Meta business portfolio that owns the WhatsApp Business Account.
			 */
			businessPortfolioId?: string;
			/**
			 * When Buffer last confirmed the WABA subscription. Null before confirmation.
			 */
			lastSubscribedAt?: string;
			/**
			 * Meta's ID for the business phone.
			 */
			phoneNumberId?: string;
			/**
			 * The WhatsApp Business Account that owns the phone.
			 */
			wabaId?: string;
		};
		/**
		 * The name of the channel - the handle name, username, etc. Source: mapper from channel collection - channel.name Defined in: both proposals.
		 */
		name?: string;
		/**
		 * The organization ID of the channel Source: mapper from channel collection - channel.organizationId Defined in: both proposals.
		 */
		organizationId?: string;
		/**
		 * The posting goal for the channel.
		 */
		postingGoal?: {
			/**
			 * The target number of posts for this goal.
			 */
			goal?: number;
			/**
			 * The end date of the period for this posting goal.
			 */
			periodEnd?: string;
			/**
			 * The start date of the period for this posting goal.
			 */
			periodStart?: string;
			/**
			 * The number of posts that are scheduled to be sent for this goal.
			 */
			scheduledCount?: number;
			/**
			 * The number of posts that have been sent (published or ingested) for this goal.
			 */
			sentCount?: number;
			/**
			 * The current status of the posting goal. One of: `AtRisk`, `Hit`, `OnTrack`.
			 */
			status?: string;
		};
		/**
		 * Provides the posting slots for each day of the week Source: field resolver based on profiles collection - getPostingSchedule.
		 *
		 * Items: Posting schedule for a specific day of the week.
		 */
		postingSchedule?: {
			/**
			 * The day of the week: mon, tue, wed, thu, fri, sat, sun. One of: `fri`, `mon`, `sat`, `sun`, `thu`, `tue`, `wed`.
			 */
			day?: string;
			/**
			 * Indicates if this day is paused in the posting schedule.
			 */
			paused?: boolean;
			/**
			 * The times the channel is scheduled to post on the day: HH:MM.
			 *
			 * Items: A single time.
			 */
			times?: string[];
		}[];
		/**
		 * Products that support a given channel.
		 *
		 * Items: A single product. One of: `analyze`, `buffer`, `comments`, `engage`, `publish`, `startPage`.
		 */
		products?: string[];
		/**
		 * Scopes requested for a given channel - empty array if we don't have them tracked Source: mapper from channel collection - channel.credentials.scopes Defined in: current implementation.
		 *
		 * Items: A single scope.
		 */
		scopes?: string[];
		/**
		 * Represents the social network Source: mapper from channel collection - channel.serviceType Defined in: both proposals. One of: `bluesky`, `facebook`, `googlebusiness`, `instagram`, `linkedin`, `mastodon`, `pinterest`, `startPage`, `substack`, `threads`, `tiktok`, `twitter`, `whatsapp`, `youtube`.
		 */
		service?: string;
		/**
		 * Represents the external ID of the channel on social network API Source: mapper from channel collection - channel.serviceId Defined in: both proposals.
		 */
		serviceId?: string;
		/**
		 * Indicates if trending topic suggestions should be shown in the composer. When false, users can still access trends via the trending icon button. Defaults to true for backward compatibility. Source: Field resolver - From profiles collection - profile.show_trending_topic_suggestions.
		 */
		showTrendingTopicSuggestions?: boolean;
		/**
		 * The timezone of the channel - Default if not set is Europe/London Source: field resolver based on profiles collection - timezone Defined in: both proposals.
		 */
		timezone?: string;
		/**
		 * The type of the channel - Page, Profile, Business, Group, Account, etc. Source: mapper from channel collection - channel.type Defined in: both proposals. One of: `account`, `business`, `channel`, `group`, `page`, `profile`.
		 */
		type?: string;
		/**
		 * The creation date of the channel Source: mapper from channel collection - channel.createdAt Defined in: both proposals.
		 */
		createdAt?: string;
		/**
		 * The last time the channel was updated Source: mapper from channel collection - channel.updatedAt Defined in: both proposals.
		 */
		updatedAt?: string;
	}[];
};

/**
 * Search channels
 * Returns a list of channels in an organization filtered by lock status or product.
 */
export async function listChannels(
	this: EndpointFunctionThis,
	payload: {
		input: ListChannelsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListChannelsOutput>> {
	const response = await this.endpointCaller<ListChannelsOutput>(
		{
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'listChannels',
		},
		payload,
	);
	return response;
}
