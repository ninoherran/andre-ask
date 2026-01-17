import { z } from "zod";

/**
 * Interface de base pour tous les outils de l'agent.
 * Utilise Zod pour définir les paramètres, ce qui permet à la fois :
 * 1. Une validation forte au runtime
 * 2. L'inférence de types TypeScript automatique
 * 3. La génération de JSON Schema pour le LLM
 */
export interface Tool<P extends z.ZodObject<any> = z.ZodObject<any>> {
    name: string;
    description: string;
    parameters: P;
    execute: (args: z.infer<P>) => Promise<string>;
}


export interface ToolDefinition {
    type: string;
    function: {
        name: string;
        description: string;
        parameters?: any;
    };
}