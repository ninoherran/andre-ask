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
    [filePath: string]: SymbolInfo[];
}