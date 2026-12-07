import { TrackObject } from "./TrackObject"
import { PagingObject } from "./PagingObject"

export type PagingTrackObject = PagingObject & {
	items ?: TrackObject[];
};