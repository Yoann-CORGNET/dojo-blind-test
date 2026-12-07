import { PlaylistOwnerObject } from "./PlaylistOwnerObject"
import { ImageObject } from "./ImageObject"
import { ExternalUrlObject } from "./ExternalUrlObject"
import { PagingPlaylistTrackObject } from "./PagingPlaylistTrackObject"
import { FollowersObject } from "./FollowersObject"

export type PlaylistObject = {
	collaborative ?: boolean;
	description ?: string;
	external_urls ?: ExternalUrlObject;
	followers ?: FollowersObject;
	href ?: string;
	id ?: string;
	images ?: ImageObject[];
	name ?: string;
	owner ?: PlaylistOwnerObject;
	public ?: boolean;
	snapshot_id ?: string;
	tracks ?: PagingPlaylistTrackObject;
	type ?: string;
	uri ?: string;
};