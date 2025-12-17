import { ai } from "../utils/aiService";
import { searchPromptSchema, SearchPrompt } from "../schemas/searchPromptSchema";
import { prompts } from "../utils/prompt";

export async function generateSearchPrompt(
    topic: string,
    region: string,
    timeframe: string
): Promise<SearchPrompt> {
    const { data } = await ai.object({
        schema: searchPromptSchema,
        prompt: prompts.searchPromptGeneration(topic, region, timeframe),
    });

    return data;
}