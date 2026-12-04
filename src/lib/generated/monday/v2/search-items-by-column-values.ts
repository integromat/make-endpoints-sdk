// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type SearchItemsByColumnValuesInput = {
	/**
	 * The board's unique identifier.
	 */
	board_id: string;
	/**
	 * The columns and values to match. Items must match every column (AND) and any of the values within a column (OR). Cannot be combined with `cursor`.
	 *
	 * Items: A column and the values to match.
	 */
	columns?: {
		/**
		 * The column's unique identifier.
		 */
		column_id: string;
		/**
		 * The values to match, as strings — e.g. status label text `"Done"`, date `"2024-01-31"`, people user ID or name, country name or code, checkbox `"true"`. Use `""` or `null` to match empty values. See the [supported columns](https://developer.monday.com/api-reference/reference/items-page-by-column-values#supported-and-unsupported-columns).
		 *
		 * Items: A value to match.
		 */
		column_values: string[];
	}[];
	/**
	 * The number of items to return. The API default is 25, the maximum is 500.
	 */
	limit?: number;
	/**
	 * An opaque cursor from a previous page. Cannot be combined with `columns`.
	 */
	cursor?: string;
};

export type SearchItemsByColumnValuesOutput = {
	/**
	 * An opaque cursor for the next page. `null` when there are no more items. Pass it to `nextItemsPage`.
	 */
	cursor?: string;
	/**
	 * The items of this page.
	 *
	 * Items: A monday.com item.
	 */
	items?: {
		/**
		 * The item's unique identifier.
		 */
		id?: string;
		/**
		 * The item's name.
		 */
		name?: string;
		/**
		 * The item's state: `active`, `archived` or `deleted`.
		 */
		state?: string;
		/**
		 * The item's URL.
		 */
		url?: string;
		/**
		 * The item's relative path.
		 */
		relative_link?: string;
		/**
		 * The item's email address (send an email to it to add an update).
		 */
		email?: string;
		/**
		 * The item's creation date.
		 */
		created_at?: string;
		/**
		 * The date the item was last updated.
		 */
		updated_at?: string;
		/**
		 * The unique identifier of the item's creator. `null` if the item was created by default on the board.
		 */
		creator_id?: string;
		/**
		 * The item's creator.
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
		 * The board that contains the item.
		 */
		board?: {
			/**
			 * The board's unique identifier.
			 */
			id?: string;
			/**
			 * The board's name.
			 */
			name?: string;
		};
		/**
		 * The item's group.
		 */
		group?: {
			/**
			 * The group's unique identifier.
			 */
			id?: string;
			/**
			 * The group's color.
			 */
			color?: string;
			/**
			 * The group's position on the board.
			 */
			position?: string;
			/**
			 * Returns `true` if the group is archived.
			 */
			archived?: boolean;
			/**
			 * Returns `true` if the group is deleted.
			 */
			deleted?: boolean;
		};
		/**
		 * A subitem's parent item. `null` for top-level items.
		 */
		parent_item?: {
			/**
			 * The parent item's unique identifier.
			 */
			id?: string;
			/**
			 * The parent item's name.
			 */
			name?: string;
			/**
			 * The parent item's board.
			 */
			board?: {
				/**
				 * The board's unique identifier.
				 */
				id?: string;
			};
		};
		/**
		 * The item's subitems.
		 *
		 * Items: A subitem reference.
		 */
		subitems?: {
			/**
			 * The subitem's unique identifier.
			 */
			id?: string;
			/**
			 * The subitem's name.
			 */
			name?: string;
		}[];
		/**
		 * The item's subscribers.
		 *
		 * Items: A subscribed user.
		 */
		subscribers?: {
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
		}[];
		/**
		 * The item's column values. Common fields are always present; type-specific fields are populated only for the matching column type.
		 *
		 * Items: A single column value.
		 */
		column_values?: {
			/**
			 * The column's unique identifier.
			 */
			id?: string;
			/**
			 * The column's type, e.g. `status`, `date`, `people`.
			 */
			type?: string;
			/**
			 * The text representation of the column's value. Not every column type supports it (e.g. mirror and connect-boards columns return `display_value` instead).
			 */
			text?: string;
			/**
			 * The column's raw value as a JSON-encoded string — parse it to get the structured value (e.g. `{"index":1}` for a status, `"7"` for a number). `null` when the column is empty.
			 */
			value?: string;
			/**
			 * The column the value belongs to.
			 */
			column?: {
				/**
				 * The column's unique identifier.
				 */
				id?: string;
			};
			/**
			 * Status: the label index.
			 */
			index?: number;
			/**
			 * Status: whether the label is marked as done.
			 */
			is_done?: boolean;
			/**
			 * Status / button: the label text.
			 */
			label?: string;
			/**
			 * Status: the ID of the update attached to the status change.
			 */
			update_id?: string;
			/**
			 * Status: the label colors.
			 */
			label_style?: {
				/**
				 * The label color in hex format.
				 */
				color?: string;
				/**
				 * The label border color in hex format.
				 */
				border?: string;
			};
			/**
			 * Date: the date in `YYYY-MM-DD` format.
			 */
			date?: string;
			/**
			 * Date: the time in `HH:mm:ss` format.
			 */
			time?: string;
			/**
			 * Date: the icon set on the date.
			 */
			icon?: string;
			/**
			 * Timeline: the start date.
			 */
			from?: string;
			/**
			 * Timeline: the end date.
			 */
			to?: string;
			/**
			 * Timeline: the visualization type (e.g. `milestone`).
			 */
			visualization_type?: string;
			/**
			 * People: the assigned users and teams.
			 *
			 * Items: An assigned person or team.
			 */
			persons_and_teams?: {
				/**
				 * The person's or team's unique identifier.
				 */
				id?: string;
				/**
				 * `person` or `team`.
				 */
				kind?: string;
			}[];
			/**
			 * Connect boards / dependency / mirror / subitems: the displayed value.
			 */
			display_value?: string;
			/**
			 * Connect boards / dependency: the IDs of the linked items.
			 *
			 * Items: A linked item's unique identifier.
			 */
			linked_item_ids?: string[];
			/**
			 * Connect boards / dependency: the linked items.
			 *
			 * Items: A linked item.
			 */
			linked_items?: {
				/**
				 * The linked item's unique identifier.
				 */
				id?: string;
				/**
				 * The linked item's name.
				 */
				name?: string;
				/**
				 * When the linked item was last updated.
				 */
				updated_at?: string;
			}[];
			/**
			 * Subitems: the IDs of the subitems.
			 *
			 * Items: A subitem's unique identifier.
			 */
			subitems_ids?: string[];
			/**
			 * Dropdown: the selected options.
			 *
			 * Items: A selected dropdown option.
			 */
			values?: {
				/**
				 * The option's unique identifier.
				 */
				id?: string;
				/**
				 * The option's label.
				 */
				label?: string;
			}[];
			/**
			 * Link: the URL.
			 */
			url?: string;
			/**
			 * Link: the displayed text.
			 */
			url_text?: string;
			/**
			 * Numbers: the numeric value.
			 */
			number?: number;
			/**
			 * Numbers: the unit symbol.
			 */
			symbol?: string;
			/**
			 * Numbers: the unit position, `left` or `right`.
			 */
			direction?: string;
			/**
			 * Email: the address.
			 */
			email?: string;
			/**
			 * Phone: the number.
			 */
			phone?: string;
			/**
			 * Phone: the two-letter country code.
			 */
			country_short_name?: string;
			/**
			 * Checkbox: whether it is checked.
			 */
			checked?: boolean;
			/**
			 * Tags: the IDs of the assigned tags.
			 *
			 * Items: A tag's unique identifier.
			 */
			tag_ids?: number[];
			/**
			 * Tags: the assigned tags.
			 *
			 * Items: An assigned tag.
			 */
			tags?: {
				/**
				 * The tag's unique identifier.
				 */
				id?: string;
				/**
				 * The tag's name.
				 */
				name?: string;
				/**
				 * The tag's color.
				 */
				color?: string;
			}[];
			/**
			 * Files: the files in the column.
			 *
			 * Items: A file, uploaded asset, link or doc.
			 */
			files?: {
				/**
				 * `FileAssetValue` (uploaded file), `FileLinkValue` (external link) or `FileDocValue` (monday doc).
				 */
				__typename?: string;
				/**
				 * Uploaded file: the asset's unique identifier (use `listAssets` for URLs).
				 */
				asset_id?: string;
				/**
				 * Link / doc: the file's unique identifier.
				 */
				file_id?: string;
				/**
				 * Doc: the doc's object identifier.
				 */
				object_id?: string;
				/**
				 * The file name.
				 */
				name?: string;
				/**
				 * Link / doc: the URL.
				 */
				url?: string;
				/**
				 * Link: `box`, `dropbox`, `google_drive`, `link` or `onedrive`.
				 */
				kind?: string;
				/**
				 * Uploaded file: whether the file is an image.
				 */
				is_image?: boolean;
				/**
				 * Uploaded file: when the file was added.
				 */
				created_at?: string;
				/**
				 * Uploaded file: the ID of the user who added it.
				 */
				creator_id?: string;
			}[];
			/**
			 * Location: the full address.
			 */
			address?: string;
			/**
			 * Location: latitude.
			 */
			lat?: number;
			/**
			 * Location: longitude.
			 */
			lng?: number;
			/**
			 * Location: city.
			 */
			city?: string;
			/**
			 * Location: short city name.
			 */
			city_short?: string;
			/**
			 * Location: the country name.
			 */
			country?: string;
			/**
			 * Country column: the selected country.
			 */
			country_value?: {
				/**
				 * The country's two-letter code.
				 */
				code?: string;
				/**
				 * The country's name.
				 */
				name?: string;
			};
			/**
			 * Location: the two-letter country code.
			 */
			country_short?: string;
			/**
			 * Location: street.
			 */
			street?: string;
			/**
			 * Location: short street name.
			 */
			street_short?: string;
			/**
			 * Location: street number.
			 */
			street_number?: string;
			/**
			 * Location: short street number.
			 */
			street_number_short?: string;
			/**
			 * Location: the Google place ID.
			 */
			place_id?: string;
			/**
			 * Hour: the hour (0–23).
			 */
			hour?: number;
			/**
			 * Hour: the minute (0–59).
			 */
			minute?: number;
			/**
			 * Week: the first day of the week.
			 */
			start_date?: string;
			/**
			 * Week: the last day of the week.
			 */
			end_date?: string;
			/**
			 * Rating: the rating value.
			 */
			rating?: number;
			/**
			 * Time tracking: the total duration in seconds.
			 */
			duration?: number;
			/**
			 * Time tracking: whether the timer is running.
			 */
			running?: boolean;
			/**
			 * Time tracking: when the running session started.
			 */
			started_at?: string;
			/**
			 * Time tracking: the individual tracked sessions.
			 *
			 * Items: One time-tracking session.
			 */
			history?: {
				/**
				 * The session's unique identifier.
				 */
				id?: string;
				/**
				 * The session status (e.g. `active`, `ended`).
				 */
				status?: string;
				/**
				 * The ID of the user who started the session.
				 */
				started_user_id?: string;
				/**
				 * The ID of the user who ended the session.
				 */
				ended_user_id?: string;
				/**
				 * When the session started.
				 */
				started_at?: string;
				/**
				 * When the session ended.
				 */
				ended_at?: string;
				/**
				 * Whether the start time was entered manually.
				 */
				manually_entered_start_time?: boolean;
				/**
				 * Whether the end time was entered manually.
				 */
				manually_entered_end_time?: boolean;
				/**
				 * Whether the start date was entered manually.
				 */
				manually_entered_start_date?: boolean;
				/**
				 * Whether the end date was entered manually.
				 */
				manually_entered_end_date?: boolean;
				/**
				 * When the session record was created.
				 */
				created_at?: string;
				/**
				 * When the session record was last updated.
				 */
				updated_at?: string;
			}[];
			/**
			 * Vote: the number of votes.
			 */
			vote_count?: number;
			/**
			 * Vote: the IDs of the users who voted.
			 *
			 * Items: A voter's unique identifier.
			 */
			voter_ids?: string[];
			/**
			 * Creation log: when the item was created.
			 */
			created_at?: string;
			/**
			 * Creation log: the ID of the user who created the item.
			 */
			creator_id?: string;
			/**
			 * Last updated: when the item was last updated.
			 */
			updated_at?: string;
			/**
			 * Last updated: the ID of the user who last updated the item.
			 */
			updater_id?: string;
			/**
			 * Item ID column: the item's unique identifier.
			 */
			item_id?: string;
			/**
			 * Color picker / button: the color in hex format.
			 */
			color?: string;
			/**
			 * World clock: the IANA timezone identifier.
			 */
			timezone?: string;
			/**
			 * monday doc: the linked doc file.
			 */
			file?: {
				/**
				 * The doc file's unique identifier.
				 */
				file_id?: string;
				/**
				 * The doc's object identifier.
				 */
				object_id?: string;
				/**
				 * The doc's URL.
				 */
				url?: string;
			};
		}[];
		/**
		 * The item's files.
		 *
		 * Items: A file attached to the item.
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
	}[];
};

/**
 * Search items by column values
 * Returns a page of items on a board whose columns match the given values.
 */
export async function searchItemsByColumnValues(
	this: EndpointFunctionThis,
	payload: {
		input: SearchItemsByColumnValuesInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<SearchItemsByColumnValuesOutput>> {
	const response = await this.endpointCaller<SearchItemsByColumnValuesOutput>(
		{
			appName: 'monday',
			appVersion: 2,
			endpointName: 'searchItemsByColumnValues',
		},
		payload,
	);
	return response;
}
