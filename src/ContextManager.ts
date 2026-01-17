import * as fs from "node:fs";
import * as path from "node:path";
import {ProjectMap, SymbolInfo} from "./types/SymbolInfo.ts";

export class ContextManager {
    private projectPath: string;
    private projectMap: ProjectMap;

    constructor(projectPath: string) {
        this.projectPath = projectPath;
        this.projectMap = this.loadProjectMap();
    }

    private loadProjectMap(): ProjectMap {
        const mapPath = path.join(this.projectPath, ".andre", "projectMap.json");
        if (!fs.existsSync(mapPath)) {
            throw new Error("Project map not found. Please run index first.");
        }
        return JSON.parse(fs.readFileSync(mapPath, "utf-8"));
    }

    public getCompactContext(): string {
        let context = "";
        for (const [filePath, symbols] of Object.entries(this.projectMap)) {
            context += `File: ${filePath}\n`;
            for (const symbol of symbols) {
                context += this.formatSymbol(symbol, 1);
            }
            context += "\n";
        }
        return context;
    }

    private formatSymbol(symbol: SymbolInfo, level: number): string {
        const indent = "  ".repeat(level);
        let output = "";
        
        if (symbol.description) {
            output += `${indent}/** ${symbol.description.replace(/\n/g, " ")} */\n`;
        }
        
        output += `${indent}- ${symbol.structure}\n`;
        
        if (symbol.children && symbol.children.length > 0) {
            for (const child of symbol.children) {
                output += this.formatSymbol(child, level + 1);
            }
        }
        
        return output;
    }
}
