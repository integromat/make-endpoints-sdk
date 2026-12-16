// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListOrganizationsInput = {
	/**
	 * Return only a specific organization.
	 */
	filter?: {
		/**
		 * ID of the organization to return. Required when **Filter** is provided.
		 */
		organizationId?: string;
	};
};

export type ListOrganizationsOutput = {
	/**
	 * Organizations the account belongs to.
	 *
	 * Items: Organization is a representation of a Buffer Organization.
	 */
	organizations?: {
		/**
		 * The ID of the organization.
		 */
		id?: string;
		/**
		 * The total number of channels connected to the organization.
		 */
		channelCount?: number;
		/**
		 * The limits of the organization. Can be used to check if the organization has reached the limit of channels, members, etc.
		 */
		limits?: {
			/**
			 * The maximum number of channels allowed for the organization.
			 */
			channels?: number;
			/**
			 * The maximum number of content generations allowed for the organization.
			 */
			generateContent?: number;
			/**
			 * The maximum number of idea groups allowed for the organization.
			 */
			ideaGroups?: number;
			/**
			 * The maximum number of ideas allowed for the organization.
			 */
			ideas?: number;
			/**
			 * The maximum number of members allowed for the organization.
			 */
			members?: number;
			/**
			 * The maximum number of post templates allowed for the organization.
			 */
			postTemplates?: number;
			/**
			 * The maximum number of saved replies allowed for the organization.
			 */
			savedReplies?: number;
			/**
			 * The maximum number of scheduled posts allowed for the organization.
			 */
			scheduledPosts?: number;
			/**
			 * The maximum number of scheduled stories allowed per channel.
			 */
			scheduledStoriesPerChannel?: number;
			/**
			 * The maximum number of scheduled threads allowed per channel.
			 */
			scheduledThreadsPerChannel?: number;
			/**
			 * The maximum number of tags allowed for the organization.
			 */
			tags?: number;
		};
		/**
		 * The members of the organization. Can be used to check the total number of members in the organization. In the future, it might contain more information about the members.
		 */
		members?: {
			/**
			 * The total count of team members counting the org owner and team members from the Publish DB.
			 */
			totalCount?: number;
		};
		/**
		 * The name of the organization.
		 */
		name?: string;
		/**
		 * The owner email of the organization.
		 */
		ownerEmail?: string;
		/**
		 * Whether the requesting actor should be sent through 2FA setup before they can use this organization. Derived: true only when the org has `settings.enforce2FA` ON and the actor has no 2FA configured on their own account.
		 *
		 * This is the single source of truth for the forced-2FA gate; app-shell and publish-frontend redirect to the setup flow when it's true. Exposed to the API gateway so any stitched consumer reads the same value.
		 */
		shouldEnforce2FASetup?: boolean;
	}[];
};

/**
 * List organizations
 * Returns a list of organizations the connected account belongs to.
 */
export async function listOrganizations(
	this: EndpointFunctionThis,
	payload: {
		input: ListOrganizationsInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListOrganizationsOutput>> {
	const response = await this.endpointCaller<ListOrganizationsOutput>(
		{
			appName: 'buffer',
			appVersion: 3,
			endpointName: 'listOrganizations',
		},
		payload,
	);
	return response;
}
