import { SimplifiedEpisodeObject } from "./SimplifiedEpisodeObject"
import { PagingObject } from "./PagingObject"

export type PagingSimplifiedEpisodeObject = PagingObject & {
	items ?: SimplifiedEpisodeObject[];
};