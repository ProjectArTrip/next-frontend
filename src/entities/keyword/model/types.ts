import { z } from "zod";

export const KEYWORD_TYPES = ["GENRE", "STYLE"] as const;

export const keywordSchema = z.object({
    keywordId: z.number(),
    name: z.string(),
    type: z.enum(KEYWORD_TYPES),
});

export const keywordListSchema = z.object({
    keywords: z.array(keywordSchema),
});

export type KeywordType = (typeof KEYWORD_TYPES)[number];
export type Keyword = z.infer<typeof keywordSchema>;

export const keywordNamesOf = (keywords: Keyword[], type: KeywordType): string[] =>
    keywords.filter((keyword) => keyword.type === type).map((keyword) => keyword.name);