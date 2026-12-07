import { PagingSimplifiedChapterObject } from "./PagingSimplifiedChapterObject"
import { AudiobookBase } from "./AudiobookBase"

export type AudiobookObject = AudiobookBase & {
	chapters : PagingSimplifiedChapterObject;
};