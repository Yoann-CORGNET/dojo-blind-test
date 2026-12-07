import { ImageObject } from "./ImageObject"
import { ExternalUrlObject } from "./ExternalUrlObject"
import { FollowersObject } from "./FollowersObject"

export type ArtistObject = {
	external_urls ?: ExternalUrlObject;
	followers ?: FollowersObject;
	genres ?: string[];
	href ?: string;
	id ?: string;
	images ?: ImageObject[];
	name ?: string;
	popularity ?: number;
	type ?: "artist";
	uri ?: string;
};