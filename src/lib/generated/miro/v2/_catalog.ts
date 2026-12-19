// Generated file. Do not edit by hand.
import type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
import { BaseEndpointsSdk } from '../../../base-endpoints-sdk.ts';
import type { EndpointCaller } from '../../../shared.ts';

import { arbitraryCall } from './arbitrary-call.ts';
import { copyBoard } from './copy-board.ts';
import { createBoard } from './create-board.ts';
import { createShapeItem } from './create-shape-item.ts';
import { getBoard } from './get-board.ts';
import { getItem } from './get-item.ts';
import { getTeam } from './get-team.ts';
import { listBoards } from './list-boards.ts';
import { listItems } from './list-items.ts';
import { updateBoard } from './update-board.ts';

export type { EndpointsSdkOptions } from '../../../base-endpoints-sdk.ts';
export type { ArbitraryCallInput, ArbitraryCallOutput } from './arbitrary-call.ts';
export type { CopyBoardInput, CopyBoardOutput } from './copy-board.ts';
export type { CreateBoardInput, CreateBoardOutput } from './create-board.ts';
export type { CreateShapeItemInput, CreateShapeItemOutput } from './create-shape-item.ts';
export type { GetBoardInput, GetBoardOutput } from './get-board.ts';
export type { GetItemInput, GetItemOutput } from './get-item.ts';
export type { GetTeamInput, GetTeamOutput } from './get-team.ts';
export type { ListBoardsInput, ListBoardsOutput } from './list-boards.ts';
export type { ListItemsInput, ListItemsOutput } from './list-items.ts';
export type { UpdateBoardInput, UpdateBoardOutput } from './update-board.ts';

export const endpoints = (endpointCaller: EndpointCaller) => {
	return {
		arbitraryCall: arbitraryCall.bind({ endpointCaller }),
		copyBoard: copyBoard.bind({ endpointCaller }),
		createBoard: createBoard.bind({ endpointCaller }),
		createShapeItem: createShapeItem.bind({ endpointCaller }),
		getBoard: getBoard.bind({ endpointCaller }),
		getItem: getItem.bind({ endpointCaller }),
		getTeam: getTeam.bind({ endpointCaller }),
		listBoards: listBoards.bind({ endpointCaller }),
		listItems: listItems.bind({ endpointCaller }),
		updateBoard: updateBoard.bind({ endpointCaller }),
	};
};

export class MiroV2Sdk extends BaseEndpointsSdk<ReturnType<typeof endpoints>> {
	constructor(options: EndpointsSdkOptions) {
		super(options, endpoints);
	}
}
