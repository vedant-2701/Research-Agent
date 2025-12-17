import { ChartConfiguration } from "chart.js";

export const prompts = {

    /**
     * Prompt to generate search queries and a comprehensive research prompt
     * @param topic 
     * @param region 
     * @param timeframe 
     * @returns prompt string
     */
    searchPromptGeneration: (topic: string, region: string, timeframe: string) => `
You are a market research expert. Given the following research parameters, generate optimized search queries and a comprehensive research prompt.

**Research Parameters:**
- Topic: ${topic}
- Region: ${region}
- Timeframe: ${timeframe}

**Your task:**
1. Generate 3-5 specific search queries that will help gather comprehensive market data
2. Identify 4-6 key aspects that should be researched (e.g., market size, key players, growth drivers, challenges, consumer trends)
3. Create a main comprehensive prompt that combines all aspects for thorough market research

Make the queries specific and actionable for web search.
`,

    /**
     * Prompt to guide market research based on key aspects
     * @param mainPrompt 
     * @param keyAspects 
     * @returns prompt string
     */
    marketResearch: (mainPrompt: string, keyAspects: string[]) => `
${mainPrompt}

Key Aspects to Cover:
${keyAspects.map((aspect, i) => `${i + 1}. ${aspect}`).join("\n")}

Search the web thoroughly and provide comprehensive, data-driven insights for each aspect. Include specific numbers, statistics, and facts where available.
`,

    /**
     * Prompt to extract chart configurations from market trends text
     * @param marketTrends 
     * @returns prompt string
     */
    chartExtraction: (marketTrends: string) => `
You are a data visualization expert. Analyze the following market trends data and generate 1-3 meaningful chart configurations.

**Guidelines:**
- Choose chart types that best represent the data (bar for comparisons, line for trends over time)
- Use realistic, accurate data extracted from the text
- Use visually appealing colors (rgba format)
- Make labels clear and concise

**Market Trends Data:**
${marketTrends}

Generate chart configurations that will effectively visualize the key insights from this data.
`,

    /**
     * Prompt to generate a comprehensive HTML market analysis report
     * @param topic 
     * @param marketTrends 
     * @param chartConfigs 
     * @param sources 
     * @returns prompt string
     */
    reportGeneration: (topic: string, marketTrends: string, chartConfigs: ChartConfiguration[], sources: any) => `
    You are an expert financial analyst and report writer.
Generate a comprehensive market analysis report in HTML format for: "${topic}"

**Instructions:**
1. Write a full HTML document with proper styling (use inline CSS for a professional look)
2. Include a header with the report title and generation date
3. Structure the report with clear sections: Executive Summary, Market Overview, Key Findings, and Sources
4. Use the provided "Market Trends" text to write the main body
5. Incorporate the provided "Chart Configurations" - create a unique <canvas> element for each chart
6. Reference the "Sources" at the end of the report
7. Return only the raw HTML code

**Styling Guidelines:**
- Use a clean, professional design
- Add proper margins and padding
- Use a readable font family (e.g., Arial, sans-serif)
- Make charts responsive within their containers

**Chart Rendering:**
Include this in the head: <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

For each chart:
<div style="width: 100%; max-width: 800px; margin: 20px auto;">
  <canvas id="chart1"></canvas>
</div>
<script>
  new Chart(document.getElementById('chart1'), ${JSON.stringify(chartConfigs[0] || {})});
</script>

**Data:**
- Market Trends: ${marketTrends}
- Chart Configurations: ${JSON.stringify(chartConfigs)}
- Sources: ${JSON.stringify(sources)}
- Generation Date: ${new Date().toLocaleDateString()}
    `
};