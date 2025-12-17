import { Request, Response } from "express";
import { ReportService } from "../services/reportService";

export class ReportController {
    private reportService: ReportService;

    constructor() {
        this.reportService = new ReportService();
    }

    generate = async (req: Request, res: Response) => {
        try {
            const { topic, region, timeframe } = req.body;

            // Validation
            if (!topic) {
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
            console.error("Report generation failed:", error);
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
                return res.status(400).json({ error: "Filename is required" });
            }

            const filePath = await this.reportService.getReportPath(filename);

            res.download(filePath, filename, (err) => {
                if (err) {
                    res.status(404).json({ error: "Report not found" });
                }
            });
        } catch (error: any) {
            res.status(404).json({ error: "Report not found" });
        }
    };
}