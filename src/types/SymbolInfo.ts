export class SymbolInfo {
    name: string;
    kind: string;
    structure: string;
    description?: string;
    children?: SymbolInfo[];

    constructor(name: string, kind: string, structure: string, description?: string, children?: SymbolInfo[]) {
        this.name = name;
        this.kind = kind;
        this.structure = structure;
        this.description = description;
        this.children = children;
    }
}

export class FileMap {
    filePath: string;
    symbols: SymbolInfo[];

    constructor(filePath: string, symbols: SymbolInfo[]) {
        this.filePath = filePath;
        this.symbols = symbols;
    }
}

export class ProjectMap {
    [filePath: string]: SymbolInfo[];
}