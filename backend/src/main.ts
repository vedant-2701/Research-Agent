import "dotenv/config";
import { generateSearchPrompt } from "./steps/01-generateSearchPrompt";
import { searchMarketTrends } from "./steps/02-searchMarketTrends";
import { extractChartData } from "./steps/03-extractChartData";
import { generateReport } from "./steps/04-generateReport";
import { generatePDF } from "./utils/pdfGenerator";

const INPUT = {
    topic: "Electric Vehicles",
    region: "North America",
    timeframe: "2024-2025",
}

async function main() {
    const { topic, region, timeframe } = INPUT;

    console.log(`\n🔍 Researching: "${topic}" in ${region} for ${timeframe}\n`);

    // Step 1: Generate search prompt
    console.log("📝 Step 1/5: Generating search strategy...");
    const searchPrompt = await generateSearchPrompt(topic, region, timeframe);

    // Step 2: Search market trends
    console.log("🌐 Step 2/5: Searching market trends...");
    const { marketTrends, sources } = await searchMarketTrends(searchPrompt);

    // Step 3: Extract chart data
    console.log("📊 Step 3/5: Generating charts...");
    const chartConfigs = await extractChartData(marketTrends);

    // Step 4: Generate HTML report
    console.log("📄 Step 4/5: Creating report...");
    const htmlReport = await generateReport(topic, marketTrends, chartConfigs, sources);

    // Step 5: Generate PDF
    console.log("💾 Step 5/5: Generating PDF...");
    const filename = `${topic.replace(/\s+/g, "_")}_Report.pdf`;
    await generatePDF(htmlReport, filename);

    console.log(`\n✅ Report generated: ${filename}\n`);
}

main().catch(console.error);