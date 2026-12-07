import { ExplicitContentSettingsObject } from "./ExplicitContentSettingsObject"
import { ImageObject } from "./ImageObject"
import { ExternalUrlObject } from "./ExternalUrlObject"
import { FollowersObject } from "./FollowersObject"

export type PrivateUserObject = {
	country ?: string;
	display_name ?: string;
	email ?: string;
	explicit_content ?: ExplicitContentSettingsObject;
	external_urls ?: ExternalUrlObject;
	followers ?: FollowersObject;
	href ?: string;
	id ?: string;
	images ?: ImageObject[];
	product ?: string;
	type ?: string;
	uri ?: string;
};