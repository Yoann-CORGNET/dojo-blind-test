import { SavedTrackObject } from "./SavedTrackObject"
import { PagingObject } from "./PagingObject"

export type PagingSavedTrackObject = PagingObject & {
	items ?: SavedTrackObject[];
};