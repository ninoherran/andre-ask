export class SymbolInfo {
    name: string;
    kind: string;
    structure: string;
    isExported: boolean;
    description?: string;
    children?: SymbolInfo[];

    constructor(name: string, kind: string, structure: string, isExported: boolean, description?: string, children?: SymbolInfo[]) {
        this.name = name;
        this.kind = kind;
        this.structure = structure;
        this.isExported = isExported;
        this.description = description;
        this.children = children;
    }
}

export class ProjectMap {
    private readonly files: Record<string, SymbolInfo[]>;

    constructor() {
        this.files = {};
    }

    public getCompactContext(): string {
        let context = "";
        for (const [filePath, symbols] of Object.entries(this.files)) {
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

    addFile(relativePath: string, symbols: SymbolInfo[]) {
        this.files[relativePath] = symbols;
    }
}