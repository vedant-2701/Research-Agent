import { ChartConfiguration } from "chart.js";
import { ChartConfigInput } from "../schemas/chartSchema";

// Helper function to create Chart.js configurations
export default function createChartConfig({
    labels,
    data,
    label,
    type,
    colors,
}: ChartConfigInput): ChartConfiguration {
    return {
        type: type,
        data: {
            labels: labels,
            datasets: [
                {
                    label: label,
                    data: data,
                    borderWidth: 1,
                    ...(type === "bar" && { backgroundColor: colors }),
                    ...(type === "line" &&
                        colors.length > 0 && { borderColor: colors[0] }),
                },
            ],
        },
        options: {
            animation: { duration: 0 }, // Disable animations for static PDF rendering
        },
    };
}