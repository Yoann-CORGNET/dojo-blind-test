import { SimplifiedChapterObject } from "./SimplifiedChapterObject"
import { PagingObject } from "./PagingObject"

export type PagingSimplifiedChapterObject = PagingObject & {
	items ?: SimplifiedChapterObject[];
};