import { zodToJsonSchema } from "zod-to-json-schema";
import { ReadFileTool } from "./tools/ReadFileTool.ts";
import { z } from "zod";
/**
 * Registre centralisant tous les outils disponibles pour l'agent.
 * Il gère l'enregistrement, la conversion vers JSON Schema pour Ollama,
 * et l'exécution sécurisée des outils.
 */
export class ToolRegistry {
    tools = new Map();
    constructor(projectPath) {
        this.register(new ReadFileTool(projectPath));
    }
    /**
     * Enregistre un nouvel outil.
     * @param tool L'instance de l'outil implémentant l'interface Tool.
     */
    register(tool) {
        this.tools.set(tool.name, tool);
    }
    getToolDefinitions() {
        return Array.from(this.tools.values()).map(tool => {
            const schema = zodToJsonSchema(tool.parameters);
            // Supprimer le champ $schema qui peut perturber certains LLMs
            if (schema && typeof schema === 'object' && '$schema' in schema) {
                delete schema.$schema;
            }
            return {
                type: "function",
                function: {
                    name: tool.name,
                    description: tool.description,
                    parameters: schema
                }
            };
        });
    }
    /**
     * Exécute un outil après avoir validé les arguments envoyés par le LLM.
     * @param name Nom de l'outil à appeler.
     * @param args Arguments non typés provenant du LLM (JSON ou objet).
     */
    async callTool(name, args) {
        const tool = this.tools.get(name);
        if (!tool) {
            return `Erreur : L'outil '${name}' est inconnu.`;
        }
        try {
            // Si args est une string (JSON), on le parse
            const parsedArgs = typeof args === 'string' ? JSON.parse(args) : args;
            const validatedArgs = tool.parameters.parse(parsedArgs);
            return await tool.execute(validatedArgs);
        }
        catch (error) {
            // On retourne une erreur plus détaillée au LLM
            let errorMessage = error.message;
            if (error instanceof z.ZodError) {
                errorMessage = JSON.stringify(error.format(), null, 2);
            }
            return `Erreur lors de l'appel de l'outil '${name}' : ${errorMessage}`;
        }
    }
}
