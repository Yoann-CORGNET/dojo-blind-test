import { SimplifiedPlaylistObject } from "./SimplifiedPlaylistObject"
import { PagingObject } from "./PagingObject"

export type PagingPlaylistObject = PagingObject & {
	items ?: SimplifiedPlaylistObject[];
};