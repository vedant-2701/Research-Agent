import { google } from "@ai-sdk/google";
import { generateText, generateObject } from "ai";
import { z } from "zod/v4";
import { getTools, ToolType } from "./tools";

const model = google("gemini-2.5-flash-lite");

// Define response types
type AIResponse<T> = {
    data: T;
    sources?: any;
};

// Service options
type BaseOptions = {
    prompt: string;
};

type TextOptions = BaseOptions & {
    tools?: ToolType[];
};

type ObjectOptions<T extends z.ZodType> = BaseOptions & {
    schema: T;
};

export const ai = {
    // For text generation (with optional tools)
    async text(options: TextOptions): Promise<AIResponse<string>> {
        const { prompt, tools: toolTypes } = options;
        // console.log(options);

        const { text, sources } = await generateText({
            model,
            prompt,
            ...(toolTypes && { tools: getTools(...toolTypes) }),
        });

        return { data: text, sources };
    },

    // For structured object generation
    async object<T extends z.ZodType>(
        options: ObjectOptions<T>
    ): Promise<AIResponse<z.infer<T>>> {
        const { prompt, schema } = options;

        const { object } = await generateObject({
            model,
            prompt,
            schema,
        });

        return { data: object as z.infer<T> };
    },
};