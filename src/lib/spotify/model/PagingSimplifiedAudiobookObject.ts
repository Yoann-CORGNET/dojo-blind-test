import { SimplifiedAudiobookObject } from "./SimplifiedAudiobookObject"
import { PagingObject } from "./PagingObject"

export type PagingSimplifiedAudiobookObject = PagingObject & {
	items ?: SimplifiedAudiobookObject[];
};