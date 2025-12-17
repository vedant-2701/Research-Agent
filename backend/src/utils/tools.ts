import { google } from "@ai-sdk/google";

export enum ToolType {
    GOOGLE_SEARCH = "google_search",
}

type ToolConfig = {
    [ToolType.GOOGLE_SEARCH]: ReturnType<typeof google.tools.googleSearch>;
};

const toolFactories: Record<ToolType, () => ToolConfig[keyof ToolConfig]> = {
    [ToolType.GOOGLE_SEARCH]: () => google.tools.googleSearch({}),
};

export function getTools<T extends ToolType>(
    ...toolTypes: T[]
): Record<T, ToolConfig[T]> {
    const tools = {} as Record<T, ToolConfig[T]>;

    for (const type of toolTypes) {
        tools[type] = toolFactories[type]() as ToolConfig[T];
    }

    return tools;
}
