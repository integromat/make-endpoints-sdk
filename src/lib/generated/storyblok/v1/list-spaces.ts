// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult, JSONValue } from '../../../shared.ts';

export type ListSpacesInput = Record<string, never>;

export type ListSpacesOutput = {
	/**
	 * The spaces the personal access token has access to. Each space is a simplified object with fewer properties than the response of the get a space endpoint.
	 *
	 * Items: A space.
	 */
	spaces?: {
		/**
		 * The name of the space.
		 */
		name?: string;
		/**
		 * The numeric ID of the space.
		 */
		id?: number;
		/**
		 * The EUID of the space.
		 */
		euid?: string;
		/**
		 * The domain of the default preview URL.
		 */
		domain?: string;
		/**
		 * The region of the space, for example `eu-central-1`.
		 */
		region?: string;
		/**
		 * The numeric ID of the space owner.
		 */
		owner_id?: number;
		/**
		 * The latest update date and time.
		 */
		updated_at?: string;
		/**
		 * The name of the space plan.
		 */
		plan?: string;
		/**
		 * The level of the space plan.
		 */
		plan_level?: number;
		/**
		 * The pending traffic boosts of the space.
		 */
		pending_traffic_boosts?: Record<string, JSONValue>;
		/**
		 * The pending limit boosts of the space.
		 */
		pending_limit_boosts?: Record<string, JSONValue>;
		/**
		 * Whether the space is in trial mode.
		 */
		trial?: boolean;
		/**
		 * Whether two-factor authentication is required.
		 */
		requires_2fa?: boolean;
		/**
		 * The creation date and time.
		 */
		created_at?: string;
		/**
		 * The ID of the organization, if the space belongs to one.
		 */
		org_id?: number;
		/**
		 * The ID of the partner, if the space belongs to one.
		 */
		partner_id?: Record<string, JSONValue>;
		/**
		 * The ID of the space this space was duplicated from, if any.
		 */
		origin_id?: Record<string, JSONValue>;
		/**
		 * The status of the space duplication, for example `done`.
		 */
		duplication_status?: string;
		/**
		 * The color of the space.
		 */
		color?: string;
		/**
		 * The status of the space subscription.
		 */
		subscription_status?: string;
		/**
		 * The status of the Stripe trial, for example `pending_subscription`.
		 */
		stripe_trial_status?: string;
		/**
		 * The date and time the Stripe trial ends.
		 */
		stripe_trial_end?: string;
		/**
		 * The type of the space.
		 */
		space_type?: string;
		/**
		 * The date and time the space was canceled.
		 */
		canceled_at?: string;
		/**
		 * Whether the organization of the space requires two-factor authentication.
		 */
		org_requires_2fa?: boolean;
		/**
		 * The date and time the space became unpaid.
		 */
		unpaid_at?: string;
		/**
		 * The date and time the space was blocked.
		 */
		blocked_at?: string;
		/**
		 * The causes of the space suspension.
		 *
		 * Items: A cause of the space suspension.
		 */
		suspension_causes?: Record<string, JSONValue>[];
		/**
		 * Whether the space is in development mode.
		 */
		development_mode?: boolean;
		/**
		 * Flags that show which feature limits of the plan the space exceeded. A flag is `null` when the limit is not exceeded.
		 */
		feature_limit_exceeded_flags?: {
			/**
			 * The flag for the roles limit.
			 */
			roles?: Record<string, JSONValue>;
			/**
			 * The flag for the assets limit.
			 */
			assets?: Record<string, JSONValue>;
			/**
			 * The flag for the folders limit.
			 */
			folders?: Record<string, JSONValue>;
			/**
			 * The flag for the data sources limit.
			 */
			datasources?: Record<string, JSONValue>;
			/**
			 * The flag for the stories limit.
			 */
			stories?: Record<string, JSONValue>;
			/**
			 * The flag for the preview URLs limit.
			 */
			preview_urls?: Record<string, JSONValue>;
			/**
			 * The flag for the API requests limit.
			 */
			api_requests?: Record<string, JSONValue>;
			/**
			 * The flag for the locales limit.
			 */
			locales?: Record<string, JSONValue>;
			/**
			 * The flag for the taxonomies limit.
			 */
			taxonomies?: Record<string, JSONValue>;
			/**
			 * The flag for the taxonomy terms limit.
			 */
			taxonomy_terms?: Record<string, JSONValue>;
		};
		/**
		 * The status of the organization of the space.
		 */
		org_status?: string;
		/**
		 * Whether the space is in a Joyride trial.
		 */
		joyride_trial?: boolean;
		/**
		 * The date and time the Joyride trial expires.
		 */
		joyride_trial_expires_at?: string;
		/**
		 * The date and time the Joyride trial started.
		 */
		joyride_trial_started_at?: string;
		/**
		 * Whether the traffic limit of the Joyride trial is exceeded.
		 */
		joyride_traffic_limit_exceeded?: boolean;
		/**
		 * The roles available in the space.
		 *
		 * Items: A role available in the space.
		 */
		space_roles?: Record<string, JSONValue>[];
	}[];
};

/**
 * List spaces
 * Retrieves the spaces the personal access token has access to, using the Management API.
 */
export async function listSpaces(
	this: EndpointFunctionThis,
	payload: {
		input: ListSpacesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListSpacesOutput>> {
	const response = await this.endpointCaller<ListSpacesOutput>(
		{
			appName: 'storyblok',
			appVersion: 1,
			endpointName: 'listSpaces',
		},
		payload,
	);
	return response;
}
