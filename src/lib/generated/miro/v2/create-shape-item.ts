// Generated file. Do not edit by hand.
import type { EndpointFunctionThis, EndpointResult } from '../../../shared.ts';

export type CreateShapeItemInput = {
	/**
	 * Unique identifier (ID) of the board where you want to create the shape.
	 */
	boardId: string;
	/**
	 * Contains the shape item data, such as the text content and the type of the shape.
	 */
	data?: {
		/**
		 * Text displayed on the shape.
		 */
		content?: string;
		/**
		 * Geometric shape of the item. Default: `rectangle`.
		 */
		shape?:
			| ''
			| 'rectangle'
			| 'round_rectangle'
			| 'circle'
			| 'triangle'
			| 'rhombus'
			| 'parallelogram'
			| 'trapezoid'
			| 'pentagon'
			| 'hexagon'
			| 'octagon'
			| 'wedge_round_rectangle_callout'
			| 'star'
			| 'flow_chart_predefined_process'
			| 'cloud'
			| 'cross'
			| 'can'
			| 'right_arrow'
			| 'left_arrow'
			| 'left_right_arrow'
			| 'left_brace'
			| 'right_brace';
	};
	/**
	 * Contains the shape style, such as the border color, fill color, and font. Numeric style values are sent as strings, as the Miro API expects.
	 */
	style?: {
		/**
		 * Color of the shape border, as a hex value. Default: `#1a1a1a` (dark gray).
		 */
		borderColor?: string;
		/**
		 * Opacity level of the shape border, a number between `0.0` (transparent) and `1.0` (solid). Default: `1.0`.
		 */
		borderOpacity?: string;
		/**
		 * Style of the shape border. Default: `normal`.
		 */
		borderStyle?: '' | 'normal' | 'dotted' | 'dashed';
		/**
		 * Thickness of the shape border in dp, a number between `1` and `24`. Default: `2.0`.
		 */
		borderWidth?: string;
		/**
		 * Color of the text on the shape, as a hex value. Default: `#1a1a1a`.
		 */
		color?: string;
		/**
		 * Fill color of the shape, as a hex value (for example `#f5f6f8`, `#d5f692`, `#fff9b1`, `#000000`). Default: `#ffffff`.
		 */
		fillColor?: string;
		/**
		 * Opacity level of the fill color, a number between `0.0` (transparent) and `1.0` (solid). Default: `1.0` when `fillColor` is set, otherwise `0.0`.
		 */
		fillOpacity?: string;
		/**
		 * Font of the text on the shape. Default: `arial`.
		 */
		fontFamily?:
			| ''
			| 'arial'
			| 'abril_fatface'
			| 'bangers'
			| 'eb_garamond'
			| 'georgia'
			| 'graduate'
			| 'gravitas_one'
			| 'fredoka_one'
			| 'nixie_one'
			| 'open_sans'
			| 'permanent_marker'
			| 'pt_sans'
			| 'pt_sans_narrow'
			| 'pt_serif'
			| 'rammetto_one'
			| 'roboto'
			| 'roboto_condensed'
			| 'roboto_slab'
			| 'caveat'
			| 'times_new_roman'
			| 'titan_one'
			| 'lemon_tuesday'
			| 'roboto_mono'
			| 'noto_sans'
			| 'plex_sans'
			| 'plex_serif'
			| 'plex_mono'
			| 'spoof'
			| 'tiempos_text'
			| 'formular';
		/**
		 * Font size of the text on the shape in dp, a number between `10` and `288`. Default: `14`.
		 */
		fontSize?: string;
		/**
		 * Horizontal alignment of the text on the shape. Default: `left`.
		 */
		textAlign?: '' | 'left' | 'right' | 'center';
		/**
		 * Vertical alignment of the text on the shape. Default: `top`.
		 */
		textAlignVertical?: '' | 'top' | 'middle' | 'bottom';
	};
	/**
	 * Position of the shape on the board. The center point of the board has `x: 0` and `y: 0`.
	 */
	position?: {
		/**
		 * X-axis coordinate of the center of the shape. Default: `0`.
		 */
		x?: number;
		/**
		 * Y-axis coordinate of the center of the shape. Default: `0`.
		 */
		y?: number;
	};
	/**
	 * Size and rotation of the shape.
	 */
	geometry?: {
		/**
		 * Height of the shape, in pixels.
		 */
		height?: number;
		/**
		 * Width of the shape, in pixels.
		 */
		width?: number;
		/**
		 * Rotation angle of the shape in degrees, relative to the board. Positive values rotate clockwise, negative values counterclockwise.
		 */
		rotation?: number;
	};
	/**
	 * Parent frame of the shape. Omit it to place the shape directly on the board canvas.
	 */
	parent?: {
		/**
		 * Unique identifier (ID) of the frame in which the shape is placed.
		 */
		id?: string;
	};
};

export type CreateShapeItemOutput = {
	/**
	 * Unique identifier (ID) of an item.
	 */
	id?: string;
	/**
	 * Contains shape item data, such as the content or the type of the shape.
	 */
	data?: {
		/**
		 * The text you want to display on the shape. **Not supported for shapes:** flow_chart_or flow_chart_summing_junction.
		 */
		content?: string;
		/**
		 * Geometric shape of the item, for example `rectangle`, `circle`, or `triangle`.
		 */
		shape?: string;
	};
	/**
	 * Contains information about the shape style, such as the border color or opacity.
	 */
	style?: {
		/**
		 * Defines the color of the border of the shape. Default: `#1a1a1a` (dark gray).
		 */
		borderColor?: string;
		/**
		 * Opacity level of the shape border, a number between `0.0` (transparent) and `1.0` (solid), returned as a string.
		 */
		borderOpacity?: string;
		/**
		 * Defines the style used to represent the border of the shape. Default: `normal`. Possible values: `normal`, `dotted`, `dashed`.
		 */
		borderStyle?: string;
		/**
		 * Thickness of the shape border, in dp, returned as a string.
		 */
		borderWidth?: string;
		/**
		 * Hex value representing the color for the text within the shape item. Default: `#1a1a1a`.
		 */
		color?: string;
		/**
		 * Fill color of the shape, as a hex value.
		 */
		fillColor?: string;
		/**
		 * Opacity level of the fill color, a number between `0.0` (transparent) and `1.0` (solid), returned as a string.
		 */
		fillOpacity?: string;
		/**
		 * Defines the font type for the text in the shape item. Default: `arial`. Possible values: `arial`, `abril_fatface`, `bangers`, `eb_garamond`, `georgia`, `graduate`, `gravitas_one`, `fredoka_one`, `nixie_one`, `open_sans`, `permanent_marker`, `pt_sans`, `pt_sans_narrow`, `pt_serif`, `rammetto_one`, `roboto`, `roboto_condensed`, `roboto_slab`, `caveat`, `times_new_roman`, `titan_one`, `lemon_tuesday`, `roboto_mono`, `noto_sans`, `plex_sans`, `plex_serif`, `plex_mono`, `spoof`, `tiempos_text`, `formular`.
		 */
		fontFamily?: string;
		/**
		 * Font size, in dp, of the text on the shape, returned as a string.
		 */
		fontSize?: string;
		/**
		 * Defines how the shape text is horizontally aligned. Default: Flowchart shapes: `center`. Basic shapes: `left`. `unknown` is returned for unsupported shapes. Possible values: `left`, `right`, `center`, `unknown`.
		 */
		textAlign?: string;
		/**
		 * Defines how the shape text is vertically aligned. Default: Flowchart shapes: `middle`. Basic shapes: `top`. `unknown` is returned for unsupported shapes. Possible values: `top`, `middle`, `bottom`, `unknown`.
		 */
		textAlignVertical?: string;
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
		/**
		 * Contains applicable links for the current object.
		 */
		links?: {
			/**
			 * Link to obtain more information about the current object.
			 */
			self?: string;
		};
	};
	/**
	 * Contains applicable links for the item.
	 */
	links?: {
		/**
		 * Link to obtain information about the child items related to the frame.
		 */
		related?: string;
		/**
		 * Link to obtain information about the current item.
		 */
		self?: string;
	};
	/**
	 * Type of item that is returned.
	 */
	type?: string;
};

/**
 * Create a shape item
 * Adds a shape item to a board.
 */
export async function createShapeItem(
	this: EndpointFunctionThis,
	payload: {
		input: CreateShapeItemInput;
		connectionId: number;
		confidential?: boolean;
		idempotencyKey?: string;
	},
): Promise<EndpointResult<CreateShapeItemOutput>> {
	const response = await this.endpointCaller<CreateShapeItemOutput>(
		{
			appName: 'miro',
			appVersion: 2,
			endpointName: 'createShapeItem',
		},
		payload,
	);
	return response;
}
