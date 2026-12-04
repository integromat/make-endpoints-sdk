// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListUsersInput = {
	/**
	 * The specific user IDs to return.
	 *
	 * Items: A user's unique identifier.
	 */
	ids?: string[];
	/**
	 * The specific user emails to return.
	 *
	 * Items: A user's email address.
	 */
	emails?: string[];
	/**
	 * A fuzzy search of users by name.
	 */
	name?: string;
	/**
	 * The kind of users to return.
	 */
	kind?: '' | 'all' | 'guests' | 'non_guests' | 'non_pending';
	/**
	 * Returns the account's non-active (deactivated) users instead of active ones.
	 */
	non_active?: boolean;
	/**
	 * Lists the most recently created users at the top.
	 */
	newest_first?: boolean;
	/**
	 * The number of users to return per page. Without a limit the API returns all users.
	 */
	limit?: number;
	/**
	 * The page number to return. Starts at 1.
	 */
	page?: number;
};

export type ListUsersOutput = {
	/**
	 * The users matching the filters.
	 *
	 * Items: A monday.com user.
	 */
	users?: {
		/**
		 * The user's unique identifier.
		 */
		id?: string;
		/**
		 * The user's name.
		 */
		name?: string;
		/**
		 * The user's email.
		 */
		email?: string;
		/**
		 * The user's profile URL.
		 */
		url?: string;
		/**
		 * The user's phone number.
		 */
		phone?: string;
		/**
		 * The user's mobile phone number.
		 */
		mobile_phone?: string;
		/**
		 * The user's location.
		 */
		location?: string;
		/**
		 * The user's country code.
		 */
		country_code?: string;
		/**
		 * The user's date of birth (YYYY-MM-DD).
		 */
		birthday?: string;
		/**
		 * The user's creation date.
		 */
		created_at?: string;
		/**
		 * The date the user joined the account.
		 */
		join_date?: string;
		/**
		 * The last date and time the user was active.
		 */
		last_activity?: string;
		/**
		 * Whether the user is enabled.
		 */
		enabled?: boolean;
		/**
		 * Whether the user is an admin.
		 */
		is_admin?: boolean;
		/**
		 * Whether the user is a guest.
		 */
		is_guest?: boolean;
		/**
		 * Whether the user hasn't confirmed their email yet.
		 */
		is_pending?: boolean;
		/**
		 * Whether the user is a viewer.
		 */
		is_view_only?: boolean;
		/**
		 * Whether the user verified their email.
		 */
		is_verified?: boolean;
		/**
		 * The user's language.
		 */
		current_language?: string;
		/**
		 * The user's IANA timezone identifier.
		 */
		time_zone_identifier?: string;
		/**
		 * The user's UTC offset in hours.
		 */
		utc_hours_diff?: number;
		/**
		 * The URL of the user's photo in its original size.
		 */
		photo_original?: string;
		/**
		 * The URL of the user's photo in small size (150x150 px).
		 */
		photo_small?: string;
		/**
		 * The URL of the user's photo in thumbnail size (100x100 px).
		 */
		photo_thumb?: string;
		/**
		 * The URL of the user's photo in small thumbnail size (50x50 px).
		 */
		photo_thumb_small?: string;
		/**
		 * The URL of the user's photo in tiny size (30x30 px).
		 */
		photo_tiny?: string;
		/**
		 * The product the user first signed up to.
		 */
		sign_up_product_kind?: string;
		/**
		 * The user's account.
		 */
		account?: {
			/**
			 * The account's unique identifier.
			 */
			id?: string;
			/**
			 * The account's name.
			 */
			name?: string;
			/**
			 * The account's slug (subdomain).
			 */
			slug?: string;
			/**
			 * The account's tier.
			 */
			tier?: string;
			/**
			 * The account's country code.
			 */
			country_code?: string;
		};
		/**
		 * The user's out-of-office status.
		 */
		out_of_office?: {
			/**
			 * Whether out-of-office is active.
			 */
			active?: boolean;
			/**
			 * Whether notifications are disabled while out of office.
			 */
			disable_notifications?: boolean;
			/**
			 * The start date.
			 */
			start_date?: string;
			/**
			 * The end date.
			 */
			end_date?: string;
			/**
			 * The out-of-office type.
			 */
			type?: string;
		};
		/**
		 * The user's teams.
		 *
		 * Items: A team the user belongs to.
		 */
		teams?: {
			/**
			 * The team's unique identifier.
			 */
			id?: string;
			/**
			 * The team's name.
			 */
			name?: string;
			/**
			 * The team's picture URL.
			 */
			picture_url?: string;
		}[];
	}[];
};

/**
 * List users
 * Returns a page of users in the account matching the given filters.
 */
export async function listUsers(
	this: EndpointFunctionThis,
	payload: {
		input: ListUsersInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListUsersOutput>> {
	const response = await this.endpointCaller<ListUsersOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'listUsers',
		},
		payload,
	);
	return response;
}
