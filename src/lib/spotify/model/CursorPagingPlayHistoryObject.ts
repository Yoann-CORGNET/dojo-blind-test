import { PlayHistoryObject } from "./PlayHistoryObject"
import { CursorPagingObject } from "./CursorPagingObject"

export type CursorPagingPlayHistoryObject = CursorPagingObject & {
	items ?: PlayHistoryObject[];
};