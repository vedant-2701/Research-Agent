"use client";

import { useState } from "react";
import { SearchInput } from "~/components/ui/SearchInput";
import { Select } from "~/components/ui/Select";
import { Button } from "~/components/ui/Button";
import { PdfViewer } from "~/components/ui/PdfViewer";
import { api } from "~/services/api";
import { ResearchFormData } from "~/types";

const TOPIC_SUGGESTIONS = [
    "Electric Vehicles",
    "Artificial Intelligence",
    "Renewable Energy",
    "E-commerce",
    "Healthcare Technology",
    "Fintech",
    "Cryptocurrency",
    "Cloud Computing",
    "Cybersecurity",
    "Plant-based Foods",
    "Remote Work Tools",
    "EdTech",
    "Gaming Industry",
    "Streaming Services",
    "Social Media Marketing",
];

const REGION_SUGGESTIONS = [
    "Global",
    "North America",
    "Europe",
    "Asia Pacific",
    "Latin America",
    "Middle East",
    "Africa",
    "United States",
    "United Kingdom",
    "India",
    "China",
    "Japan",
    "Germany",
    "Australia",
];

const TIMEFRAME_OPTIONS = [
    { value: "2024-2025", label: "2024-2025" },
    { value: "2023-2024", label: "2023-2024" },
    { value: "2022-2023", label: "2022-2023" },
    { value: "2025-2026", label: "2025-2026 (Forecast)" },
];

export function ResearchForm() {
    const [formData, setFormData] = useState<ResearchFormData>({
        topic: "",
        region: "",
        timeframe: "2024-2025",
    });
    const [errors, setErrors] = useState<Partial<ResearchFormData>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ filename: string; downloadUrl: string } | null>(null);
    const [showPdfViewer, setShowPdfViewer] = useState(false);

    const validate = (): boolean => {
        const newErrors: Partial<ResearchFormData> = {};

        if (!formData.topic.trim()) {
            newErrors.topic = "Topic is required";
        }
        if (!formData.region.trim()) {
            newErrors.region = "Region is required";
        }
        if (!formData.timeframe) {
            newErrors.timeframe = "Timeframe is required";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);
        setResult(null);
        setShowPdfViewer(false);

        try {
            const response = await api.generateReport(formData);
            setResult(response.data);
            setShowPdfViewer(true); // Auto-show PDF viewer
        } catch (error) {
            console.error("Error generating report:", error);
            setErrors({ topic: "Failed to generate report. Please try again." });
        } finally {
            setIsLoading(false);
        }
    };

    const handleDownload = () => {
        if (result) {
            window.open(api.getDownloadUrl(result.filename), "_blank");
        }
    };

    const handleViewPdf = () => {
        setShowPdfViewer(true);
    };

    const handleClosePdf = () => {
        setShowPdfViewer(false);
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-6">
                <SearchInput
                    label="Research Topic"
                    value={formData.topic}
                    onChange={(value) => setFormData({ ...formData, topic: value })}
                    suggestions={TOPIC_SUGGESTIONS}
                    placeholder="e.g., Electric Vehicles, AI in Healthcare"
                    required
                    error={errors.topic}
                />

                <SearchInput
                    label="Region"
                    value={formData.region}
                    onChange={(value) => setFormData({ ...formData, region: value })}
                    suggestions={REGION_SUGGESTIONS}
                    placeholder="e.g., North America, Global"
                    required
                    error={errors.region}
                />

                <Select
                    label="Timeframe"
                    value={formData.timeframe}
                    onChange={(e) => setFormData({ ...formData, timeframe: e.target.value })}
                    options={TIMEFRAME_OPTIONS}
                    required
                    error={errors.timeframe}
                />

                <Button type="submit" isLoading={isLoading} className="w-full">
                    {isLoading ? "Generating Report..." : "Generate Report"}
                </Button>

                {/* Success Result */}
                {result && !showPdfViewer && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg space-y-3">
                        <p className="text-green-800 font-medium">
                            ✅ Report generated successfully!
                        </p>
                        <div className="flex gap-3">
                            <Button type="button" onClick={handleViewPdf} variant="primary">
                                View PDF
                            </Button>
                            <Button type="button" onClick={handleDownload} variant="secondary">
                                Download
                            </Button>
                        </div>
                    </div>
                )}
            </form>

            {/* PDF Viewer Modal */}
            {showPdfViewer && result && (
                <PdfViewer
                    url={api.getDownloadUrl(result.filename)}
                    filename={result.filename}
                    onClose={handleClosePdf}
                    onDownload={handleDownload}
                />
            )}
        </>
    );
}