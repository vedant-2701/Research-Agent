// import "dotenv/config";
// import { google } from "@ai-sdk/google";
// import { generateText, generateObject } from "ai";
// import { chartDataSchema } from "./schemas/chartSchema";
// import createChartConfig from "./config/chartConfig";
// import puppeteer from "puppeteer";

// async function main() {
//     // Step 1: Search market trends
//     const { text: marketTrends, sources } = await generateText({
//         model: google("gemini-2.5-flash"),
//         tools: {
//             google_search: google.tools.googleSearch({}),
//         },
//         prompt: `Search the web for market trends for plant-based milk in North America for 2024-2025.
//           I need to know the market size, key players and their market share, and primary consumer drivers.
//           `,
//     });

//     console.log("Market trends found.");

//     // Step 2: Extract chart data
//     const { object: chartData } = await generateObject({
//         model: google("gemini-2.5-flash"),
//         schema: chartDataSchema,
//         prompt: `
//         Given the following market trends text, come up with a list of 1-3 meaningful bar or line charts
//     and generate chart data.
    
// Market Trends:
// ${marketTrends}`,
//     });

//     const chartConfigs = chartData.chartConfigurations.map(createChartConfig);

//     console.log("Chart configurations generated.");

//     // Step 3: Generate the final HTML report and save it as a PDF
//     const { text: htmlReport } = await generateText({
//         model: google("gemini-2.5-flash"),
//         prompt: `You are an expert financial analyst and report writer.
//     Your task is to generate a comprehensive market analysis report in HTML format.

//     **Instructions:**
//     1.  Write a full HTML document.
//     2.  Use the provided "Market Trends" text to write the main body of the report. Structure it with clear headings and paragraphs.
//     3.  Incorporate the provided "Chart Configurations" to visualize the data. For each chart, you MUST create a unique <canvas> element and a corresponding <script> block to render it using Chart.js.
//     4.  Reference the "Sources" at the end of the report.
//     5.  Do not include any placeholder data; use only the information provided.
//     6.  Return only the raw HTML code.

//     **Chart Rendering Snippet:**
//     Include this script in the head of the HTML: <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
//     For each chart, use a structure like below, ensuring the canvas 'id' is unique for each chart, and apply the corresponding config:

//     ---
//     <div style="width: 800px; height: 600px;">
//       <canvas id="chart1"></canvas>
//     </div>
//     <script>
//       new Chart(document.getElementById('chart1'), config);
//     </script>
//     ---
//     (For the second chart, use 'chart2' and the corresponding config, and so on.)

//     **Data:**
//     - Market Trends: ${marketTrends}
//     - Chart Configurations: ${JSON.stringify(chartConfigs)}
//     - Sources: ${JSON.stringify(sources)}
//     `,
//     });

//     // LLMs may wrap the HTML in a markdown code block, so strip it.
//     const finalHtml = htmlReport
//         .replace(/^```html\n/, "")
//         .replace(/\n```$/, "");

//     const browser = await puppeteer.launch();
//     const page = await browser.newPage();
//     await page.setContent(finalHtml);
//     await page.pdf({ path: "report.pdf", format: "A4" });
//     await browser.close();

//     console.log("\nReport generated successfully: report.pdf");
// }

// main().catch(console.error);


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