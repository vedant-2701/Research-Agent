import { ai } from "../utils/aiService";
import { prompts } from "../utils/prompt";
import { ChartConfiguration } from "chart.js";
import { chartDataSchema } from "../schemas/chartSchema";
import createChartConfig from "../config/chartConfig";

export async function extractChartData(
    marketTrends: string
): Promise<ChartConfiguration[]> {
    const { data: chartData } = await ai.object({
        schema: chartDataSchema,
        prompt: prompts.chartExtraction(marketTrends),
    });

    return chartData.chartConfigurations.map(createChartConfig);
}