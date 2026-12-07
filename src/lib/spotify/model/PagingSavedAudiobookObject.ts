import { SavedAudiobookObject } from "./SavedAudiobookObject"
import { PagingObject } from "./PagingObject"

export type PagingSavedAudiobookObject = PagingObject & {
	items ?: SavedAudiobookObject[];
};