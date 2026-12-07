import { SavedAlbumObject } from "./SavedAlbumObject"
import { PagingObject } from "./PagingObject"

export type PagingSavedAlbumObject = PagingObject & {
	items ?: SavedAlbumObject[];
};