// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type GetItemInput = {
	/**
	 * Unique identifier (ID) of the board from which you want to retrieve the item.
	 */
	boardId: string;
	/**
	 * Unique identifier (ID) of the item that you want to retrieve. Use the listItems endpoint to find item IDs.
	 */
	itemId: string;
};

export type GetItemOutput = {
	/**
	 * Date and time when the item was created. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
	 */
	createdAt?: string;
	/**
	 * Contains information about the user who created the item.
	 */
	createdBy?: {
		/**
		 * Unique identifier (ID) of the user.
		 */
		id?: string;
		/**
		 * Indicates the type of object returned. In this case, `type` returns `user`.
		 */
		type?: string;
	};
	/**
	 * Contains the item data. Which fields are present depends on the item `type`.
	 */
	data?: {
		/**
		 * Text content of a text, shape, or sticky note item.
		 */
		content?: string;
		/**
		 * Type of the content of an embed item.
		 */
		contentType?: string;
		/**
		 * Description of a card, app card, or embed item.
		 */
		description?: string;
		/**
		 * HTML code of an embed item.
		 */
		html?: string;
		/**
		 * How the content of an embed item is displayed on the board. Possible values: `inline` (directly on the board), `modal` (in a modal overlay).
		 */
		mode?: string;
		/**
		 * URL to download the preview of an embed item. The request needs the access token. The returned resource URL is valid for 60 seconds.
		 */
		previewUrl?: string;
		/**
		 * Name of the content provider of an embed item.
		 */
		providerName?: string;
		/**
		 * URL of the content provider of an embed item.
		 */
		providerUrl?: string;
		/**
		 * URL of the content resource embedded in an embed item.
		 */
		url?: string;
		/**
		 * Numeric ID of the user assigned to a card item.
		 */
		assigneeId?: string;
		/**
		 * Due date of a card item, in UTC ISO 8601 format.
		 */
		dueDate?: string;
		/**
		 * Custom preview fields of an app card item, displayed on the bottom half of the card in the compact view.
		 *
		 * Items: A custom preview field of the app card.
		 */
		fields?: {
			/**
			 * Hex value representing the color that fills the background area of the preview field, when it's displayed on the app card.
			 */
			fillColor?: string;
			/**
			 * The shape of the icon on the preview field. Possible values: `round`, `square`.
			 */
			iconShape?: string;
			/**
			 * A valid URL pointing to an image available online. The transport protocol must be HTTPS. Possible image file formats: JPG/JPEG, PNG, SVG.
			 */
			iconUrl?: string;
			/**
			 * Hex value representing the color of the text string assigned to `value`.
			 */
			textColor?: string;
			/**
			 * A short text displayed in a tooltip when clicking or hovering over the preview field.
			 */
			tooltip?: string;
			/**
			 * The actual data value of the custom field. It can be any type of information that you want to convey.
			 */
			value?: string;
		}[];
		/**
		 * Whether the app card item is owned by the application making the call.
		 */
		owned?: boolean;
		/**
		 * Whether an app card item is in sync with its source. Possible values: `disconnected`, `connected`, `disabled` (the source was deleted).
		 */
		status?: string;
		/**
		 * URL to download an image item. The request needs the access token. Add `format=original` to the URL to get the original image instead of the preview.
		 */
		imageUrl?: string;
		/**
		 * URL to download a document item. The request needs the access token. The returned resource URL is valid for 60 seconds.
		 */
		documentUrl?: string;
		/**
		 * Shape of a shape item (for example `rectangle`, `circle`, `star`) or of a sticky note item (`square` or `rectangle`).
		 */
		shape?: string;
		/**
		 * Format of a frame item. Possible values: `custom`, `desktop`, `phone`, `tablet`, `a4`, `letter`, `ratio_1x1`, `ratio_4x3`, `ratio_16x9`.
		 */
		format?: string;
		/**
		 * Type of a frame item. Possible values: `freeform`, `heap`, `grid`, `rows`, `columns`.
		 */
		type?: string;
	};
	/**
	 * Contains geometrical information about the item, such as its width or height.
	 */
	geometry?: {
		/**
		 * Height of the item, in pixels.
		 */
		height?: number;
		/**
		 * Rotation angle of an item, in degrees, relative to the board. You can rotate items clockwise (right) and counterclockwise (left) by specifying positive and negative values, respectively.
		 */
		rotation?: number;
		/**
		 * Width of the item, in pixels.
		 */
		width?: number;
	};
	/**
	 * Unique identifier (ID) of an item.
	 */
	id?: string;
	/**
	 * Date and time when the item was last modified. Format: UTC, adheres to [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601), includes a [trailing Z offset](https://en.wikipedia.org/wiki/ISO_8601#Coordinated_Universal_Time_(UTC)).
	 */
	modifiedAt?: string;
	/**
	 * Contains information about the user who last modified the item.
	 */
	modifiedBy?: {
		/**
		 * Unique identifier (ID) of the user.
		 */
		id?: string;
		/**
		 * Indicates the type of object returned. In this case, `type` returns `user`.
		 */
		type?: string;
	};
	/**
	 * Contains information about the parent frame for the item.
	 */
	parent?: {
		/**
		 * Unique identifier (ID) of the parent frame for the item.
		 */
		id?: string;
	};
	/**
	 * Contains location information about the item, such as its x coordinate, y coordinate, and the origin of the x and y coordinates.
	 */
	position?: {
		/**
		 * Area of the item that is referenced by its x and y coordinates. For example, an item with a center origin will have its x and y coordinates point to its center. The center point of the board has x: 0 and y: 0 coordinates. Currently, only one option is supported. Possible values: `center`.
		 */
		origin?: string;
		/**
		 * Possible values: `canvas_center`, `parent_top_left`.
		 */
		relativeTo?: string;
		/**
		 * X-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.
		 */
		x?: number;
		/**
		 * Y-axis coordinate of the location of the item on the board. By default, all items have absolute positioning to the board, not the current viewport. Default: 0. The center point of the board has `x: 0` and `y: 0` coordinates.
		 */
		y?: number;
	};
	/**
	 * Type of the item, for example `sticky_note`, `shape`, `text`, `card`, `app_card`, `image`, `document`, `embed`, or `frame`.
	 */
	type?: string;
};

/**
 * Get an item
 * Returns information about an item on a board.
 */
export async function getItem(
	this: EndpointFunctionThis,
	payload: {
		input: GetItemInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<GetItemOutput>> {
	const response = await this.endpointCaller<GetItemOutput>(
		{
			appName: 'miro',
			appVersion: 2,
			endpointName: 'getItem',
		},
		payload,
	);
	return response;
}
