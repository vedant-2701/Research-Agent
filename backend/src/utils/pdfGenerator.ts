// filepath: e:\Gen AI\Market Research Agent\utils\pdfGenerator.ts
import puppeteer from "puppeteer";

export async function generatePDF(
    htmlContent: string,
    filename: string
): Promise<string> {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    await page.setContent(htmlContent, {
        waitUntil: "networkidle0", // Wait for Chart.js to load
    });
    
    await page.pdf({
        path: filename,
        format: "A4",
        printBackground: true,
        margin: {
            top: "20px",
            right: "20px",
            bottom: "20px",
            left: "20px",
        },
    });
    
    await browser.close();
    
    return filename;
}