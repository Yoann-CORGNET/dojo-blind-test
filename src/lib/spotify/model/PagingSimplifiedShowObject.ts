import { SimplifiedShowObject } from "./SimplifiedShowObject"
import { PagingObject } from "./PagingObject"

export type PagingSimplifiedShowObject = PagingObject & {
	items ?: SimplifiedShowObject[];
};