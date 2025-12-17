import winston from "winston";
import path from "path";
import fs from "fs";

const LOG_DIR = path.join(process.cwd(), "logs");

// Ensure logs directory exists
if (!fs.existsSync(LOG_DIR)) {
    fs.mkdirSync(LOG_DIR, { recursive: true });
}

const logFormat = winston.format.combine(
    winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    winston.format.printf(({ timestamp, level, message }) => {
        return `[${timestamp}] ${level.toUpperCase()}: ${message}`;
    })
);

export const logger = winston.createLogger({
    level: "info",
    format: logFormat,
    transports: [
        // Console output with colors
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
                winston.format.printf(({ timestamp, level, message }) => {
                    return `[${timestamp}] ${level}: ${message}`;
                })
            ),
        }),
        // All logs
        new winston.transports.File({
            filename: path.join(LOG_DIR, "app.log"),
            maxsize: 5242880, // 5MB
            maxFiles: 5,
        }),
        // Error logs only
        new winston.transports.File({
            filename: path.join(LOG_DIR, "error.log"),
            level: "error",
            maxsize: 5242880,
            maxFiles: 5,
        }),
    ],
});