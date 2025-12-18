import axios from "axios";
import { ResearchFormData, ReportResponse } from "~/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

export const api = {
    generateReport: async (data: ResearchFormData): Promise<ReportResponse> => {
        const response = await apiClient.post<ReportResponse>("/api/reports/generate", data);
        return response.data;
    },

    getDownloadUrl: (filename: string): string => {
        return `${API_BASE_URL}/api/reports/${filename}`;
    },
};