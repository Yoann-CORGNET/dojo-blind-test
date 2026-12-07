import { SavedShowObject } from "./SavedShowObject"
import { PagingObject } from "./PagingObject"

export type PagingSavedShowObject = PagingObject & {
	items ?: SavedShowObject[];
};