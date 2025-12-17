import { ai } from "../utils/aiService";
import { prompts } from "../utils/prompt";
import { ChartConfiguration } from "chart.js";

export async function generateReport(
    topic: string,
    marketTrends: string,
    chartConfigs: ChartConfiguration[],
    sources: any
): Promise<string> {
    const { data: htmlReport } = await ai.text({
        prompt: prompts.reportGeneration(topic, marketTrends, chartConfigs, sources),
    });

    // Strip markdown code blocks if present
    return htmlReport
        .replace(/^```html\n?/, "")
        .replace(/\n?```$/, "");
}