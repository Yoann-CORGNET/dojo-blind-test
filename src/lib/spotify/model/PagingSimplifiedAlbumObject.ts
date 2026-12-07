import { SimplifiedAlbumObject } from "./SimplifiedAlbumObject"
import { PagingObject } from "./PagingObject"

export type PagingSimplifiedAlbumObject = PagingObject & {
	items ?: SimplifiedAlbumObject[];
};