import { Request, Response } from "express";
import { ReportService } from "../services/reportService";
import { logger } from "../utils/logger";

export class ReportController {
    private reportService: ReportService;

    constructor() {
        this.reportService = new ReportService();
    }

    generate = async (req: Request, res: Response) => {
        try {
            const { topic, region, timeframe } = req.body;

            logger.info(`Received report request - Topic: ${topic}, Region: ${region}, Timeframe: ${timeframe}`);

            // Validation
            if (!topic) {
                logger.warn("Report request rejected: Topic is required");
                return res.status(400).json({ error: "Topic is required" });
            }

            const result = await this.reportService.generateReport({
                topic,
                region: region || "Global",
                timeframe: timeframe || "2024-2025",
            });

            res.json({
                success: true,
                message: "Report generated successfully",
                data: result,
            });
        } catch (error: any) {
            logger.error(`Report generation failed: ${error.message}`);
            res.status(500).json({
                success: false,
                error: error.message || "Failed to generate report",
            });
        }
    };

    download = async (req: Request, res: Response) => {
        try {
            const { filename } = req.params;

            if (!filename) {
                logger.warn("Download request rejected: Filename is required");
                return res.status(400).json({ error: "Filename is required" });
            }
            
            const filePath = await this.reportService.getReportPath(filename);

            // Set headers for PDF viewing in browser
            res.setHeader("Content-Type", "application/pdf");
            res.setHeader("Content-Disposition", `inline; filename="${filename}"`);

            res.sendFile(filePath, (err) => {
                if (err) {
                    logger.error(`Download failed for ${filename}: ${err.message}`);
                    res.status(404).json({ error: "Report not found" });
                }
            });
        } catch (error: any) {
            logger.error(`Download error: ${error.message}`);
            res.status(404).json({ error: "Report not found" });
        }
    };
}