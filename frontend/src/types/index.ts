export interface ResearchFormData {
    topic: string;
    region: string;
    timeframe: string;
}

export interface ReportResponse {
    success: boolean;
    message: string;
    data: {
        filename: string;
        downloadUrl: string;
    };
}

export interface Suggestion {
    id: string;
    label: string;
}