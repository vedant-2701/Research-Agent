import { ai } from "../utils/aiService";
import { prompts } from "../utils/prompt";
import { ToolType } from "../utils/tools";


export interface MarketTrendsResult {
    marketTrends: string;
    sources: any;
}

export async function searchMarketTrends(
    searchPrompt: { mainPrompt: string; keyAspects: string[] }
): Promise<MarketTrendsResult> {
    const { data, sources } = await ai.text({
        prompt: prompts.marketResearch(searchPrompt.mainPrompt, searchPrompt.keyAspects),
        tools:[ToolType.GOOGLE_SEARCH],
    });

    return {
        marketTrends: data,
        sources,
    };
}