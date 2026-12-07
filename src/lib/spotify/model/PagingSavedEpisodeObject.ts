import { SavedEpisodeObject } from "./SavedEpisodeObject"
import { PagingObject } from "./PagingObject"

export type PagingSavedEpisodeObject = PagingObject & {
	items ?: SavedEpisodeObject[];
};