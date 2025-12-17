import { z } from "zod/v4";

export const searchPromptSchema = z.object({
    searchQueries: z
        .array(z.string())
        .describe("List of optimized search queries to gather market data"),
    keyAspects: z
        .array(z.string())
        .describe("Key aspects to research (e.g., market size, competitors, trends)"),
    mainPrompt: z
        .string()
        .describe("The main comprehensive prompt to use for market research"),
});

export type SearchPrompt = z.infer<typeof searchPromptSchema>;