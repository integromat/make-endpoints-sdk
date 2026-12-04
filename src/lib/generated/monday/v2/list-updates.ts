// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type ListUpdatesInput = {
	/**
	 * The specific update IDs to return.
	 *
	 * Items: An update's unique identifier.
	 */
	ids?: string[];
	/**
	 * Returns updates created on or after this date and time (compared in UTC). Must be used together with `to_date`.
	 */
	from_date?: string;
	/**
	 * Returns updates created on or before this date and time (compared in UTC). Must be used together with `from_date`.
	 */
	to_date?: string;
	/**
	 * The number of updates per page. Defaults to 25, maximum 100.
	 */
	limit?: number;
	/**
	 * The page number to return. Starts at 1.
	 */
	page?: number;
};

export type ListUpdatesOutput = {
	/**
	 * The updates, newest first.
	 *
	 * Items: An update.
	 */
	updates?: {
		/**
		 * The update's unique identifier.
		 */
		id?: string;
		/**
		 * The update's HTML-formatted body.
		 */
		body?: string;
		/**
		 * The update's plain-text body.
		 */
		text_body?: string;
		/**
		 * The update's creation date.
		 */
		created_at?: string;
		/**
		 * The date the update was last edited.
		 */
		updated_at?: string;
		/**
		 * The date the update's body was last edited.
		 */
		edited_at?: string;
		/**
		 * The unique identifier of the update's creator.
		 */
		creator_id?: string;
		/**
		 * The unique identifier of the update's item.
		 */
		item_id?: string;
		/**
		 * The update's original creation date, if it was imported with one.
		 */
		original_creation_date?: string;
		/**
		 * The update's creator.
		 */
		creator?: {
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
		};
		/**
		 * The update's item.
		 */
		item?: {
			/**
			 * The item's unique identifier.
			 */
			id?: string;
			/**
			 * The item's name.
			 */
			name?: string;
		};
		/**
		 * The update's files.
		 *
		 * Items: A file attached to the update.
		 */
		assets?: {
			/**
			 * The asset's unique identifier.
			 */
			id?: string;
			/**
			 * The asset's file name.
			 */
			name?: string;
			/**
			 * The asset's URL (requires authentication to download).
			 */
			url?: string;
			/**
			 * The asset's temporary public URL, valid for one hour.
			 */
			public_url?: string;
			/**
			 * The URL of the asset's thumbnail.
			 */
			url_thumbnail?: string;
			/**
			 * The asset's file extension.
			 */
			file_extension?: string;
			/**
			 * The asset's size in bytes.
			 */
			file_size?: number;
			/**
			 * The asset's original geometry (for images).
			 */
			original_geometry?: string;
			/**
			 * The asset's creation date.
			 */
			created_at?: string;
			/**
			 * The user who uploaded the asset.
			 */
			uploaded_by?: {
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
			};
		}[];
		/**
		 * The update's likes.
		 *
		 * Items: A reaction to the update.
		 */
		likes?: {
			/**
			 * The like's unique identifier.
			 */
			id?: string;
			/**
			 * The reaction type, e.g. `Like`, `Love`, `Clap`.
			 */
			reaction_type?: string;
			/**
			 * The unique identifier of the user who reacted.
			 */
			creator_id?: string;
			/**
			 * The like's creation date.
			 */
			created_at?: string;
			/**
			 * The like's last update date.
			 */
			updated_at?: string;
		}[];
		/**
		 * The update's pinned-to-top data. Non-empty when the update is pinned.
		 *
		 * Items: A pin record.
		 */
		pinned_to_top?: {
			/**
			 * The unique identifier of the item the update is pinned on.
			 */
			item_id?: string;
		}[];
		/**
		 * The users who viewed the update.
		 *
		 * Items: A viewer record.
		 */
		viewers?: {
			/**
			 * Where the update was viewed, e.g. `web`, `mobile`, `email`.
			 */
			medium?: string;
			/**
			 * The viewer's unique identifier.
			 */
			user_id?: string;
			/**
			 * The viewer.
			 */
			user?: {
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
			};
		}[];
		/**
		 * The update's replies.
		 *
		 * Items: A reply to the update.
		 */
		replies?: {
			/**
			 * The reply's unique identifier.
			 */
			id?: string;
			/**
			 * The reply's HTML-formatted body.
			 */
			body?: string;
			/**
			 * The reply's plain-text body.
			 */
			text_body?: string;
			/**
			 * The reply's kind.
			 */
			kind?: string;
			/**
			 * The reply's creation date.
			 */
			created_at?: string;
			/**
			 * The date the reply was last edited.
			 */
			updated_at?: string;
			/**
			 * The date the reply's body was last edited.
			 */
			edited_at?: string;
			/**
			 * The unique identifier of the reply's creator.
			 */
			creator_id?: string;
			/**
			 * The reply's creator.
			 */
			creator?: {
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
			};
			/**
			 * The reply's likes.
			 *
			 * Items: A reaction to the reply.
			 */
			likes?: {
				/**
				 * The like's unique identifier.
				 */
				id?: string;
				/**
				 * The reaction type, e.g. `Like`, `Love`, `Clap`.
				 */
				reaction_type?: string;
				/**
				 * The unique identifier of the user who reacted.
				 */
				creator_id?: string;
				/**
				 * The like's creation date.
				 */
				created_at?: string;
				/**
				 * The like's last update date.
				 */
				updated_at?: string;
			}[];
			/**
			 * The reply's pinned-to-top data.
			 *
			 * Items: A pin record.
			 */
			pinned_to_top?: {
				/**
				 * The unique identifier of the item the update is pinned on.
				 */
				item_id?: string;
			}[];
		}[];
	}[];
};

/**
 * List updates
 * Returns a page of updates across the account, newest first, optionally filtered by IDs or a date range.
 */
export async function listUpdates(
	this: EndpointFunctionThis,
	payload: {
		input: ListUpdatesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<ListUpdatesOutput>> {
	const response = await this.endpointCaller<ListUpdatesOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'listUpdates',
		},
		payload,
	);
	return response;
}
