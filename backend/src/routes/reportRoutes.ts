import { Router } from "express";
import { ReportController } from "../controllers/reportController";

const router = Router();
const reportController = new ReportController();

// POST /api/reports/generate
router.post("/generate", reportController.generate);

// GET /api/reports/:filename
router.get("/:filename", reportController.download);

export default router;