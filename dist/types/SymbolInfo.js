export class SymbolInfo {
    name;
    kind;
    structure;
    isExported;
    description;
    children;
    constructor(name, kind, structure, isExported, description, children) {
        this.name = name;
        this.kind = kind;
        this.structure = structure;
        this.isExported = isExported;
        this.description = description;
        this.children = children;
    }
}
export class ProjectMap {
}
