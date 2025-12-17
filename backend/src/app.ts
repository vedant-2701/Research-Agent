import "dotenv/config";
import express from "express";
import cors from "cors";
import reportRoutes from "./routes/reportRoutes";

const app = express();
const PORT = process.env.PORT || 8000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/reports", reportRoutes);

// Health check
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

app.get("/", (req, res) => {
    res.json({ message: "Market Research Agent Backend is running." });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});