import { PlaylistTrackObject } from "./PlaylistTrackObject"
import { PagingObject } from "./PagingObject"

export type PagingPlaylistTrackObject = PagingObject & {
	items ?: PlaylistTrackObject[];
};