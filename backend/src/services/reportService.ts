import path from "path";
import fs from "fs";
import { generateSearchPrompt } from "../steps/01-generateSearchPrompt";
import { searchMarketTrends } from "../steps/02-searchMarketTrends";
import { extractChartData } from "../steps/03-extractChartData";
import { generateReport } from "../steps/04-generateReport";
import { generatePDF } from "../utils/pdfGenerator";
import { logger } from "../utils/logger";

interface ReportInput {
    topic: string;
    region: string;
    timeframe: string;
}

interface ReportResult {
    filename: string;
    downloadUrl: string;
}

const REPORTS_DIR = path.join(process.cwd(), "reports");

// Ensure reports directory exists
if (!fs.existsSync(REPORTS_DIR)) {
    fs.mkdirSync(REPORTS_DIR, { recursive: true });
}

export class ReportService {
    async generateReport(input: ReportInput): Promise<ReportResult> {
        const { topic, region, timeframe } = input;

        logger.info(`Starting report generation for: "${topic}" in ${region} (${timeframe})`);

        // Step 1: Generate search prompt
        logger.info("Step 1/5: Generating search strategy...");
        const searchPrompt = await generateSearchPrompt(topic, region, timeframe);
        logger.info(`Generated ${searchPrompt.searchQueries.length} search queries`);

        // Step 2: Search market trends
        logger.info("Step 2/5: Searching market trends...");
        const { marketTrends, sources } = await searchMarketTrends(searchPrompt);
        logger.info("Market data collected");

        // Step 3: Extract chart data
        logger.info("Step 3/5: Generating charts...");
        const chartConfigs = await extractChartData(marketTrends);
        logger.info(`Generated ${chartConfigs.length} chart configurations`);

        // Step 4: Generate HTML report
        logger.info("Step 4/5: Creating report...");
        const htmlReport = await generateReport(topic, marketTrends, chartConfigs, sources);

        // Step 5: Generate PDF
        logger.info("Step 5/5: Generating PDF...");
        const filename = `${topic.replace(/\s+/g, "_")}_Report_${Date.now()}.pdf`;
        const filePath = path.join(REPORTS_DIR, filename);
        await generatePDF(htmlReport, filePath);

        logger.info(`Report generated successfully: ${filename}`);

        return {
            filename,
            downloadUrl: `/api/reports/${filename}`,
        };
    }

    async getReportPath(filename: string): Promise<string> {
        const filePath = path.join(REPORTS_DIR, filename);

        if (!fs.existsSync(filePath)) {
            logger.warn(`Report not found: ${filename}`);
            throw new Error("Report not found");
        }

        logger.info(`Report download requested: ${filename}`);
        return filePath;
    }
}