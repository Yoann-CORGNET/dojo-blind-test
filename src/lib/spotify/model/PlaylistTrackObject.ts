import { EpisodeObject } from "./EpisodeObject"
import { TrackObject } from "./TrackObject"
import { PlaylistUserObject } from "./PlaylistUserObject"

export type PlaylistTrackObject = {
	added_at ?: string;
	added_by ?: PlaylistUserObject;
	is_local ?: boolean;
	track ?: TrackObject | EpisodeObject;
};