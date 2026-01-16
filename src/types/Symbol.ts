export class Symbol {
    filePath: string;
    imports: Import[];
    exports: Export[];
    symbols: Symbol[];
}


export class Import {
    origin: string;
    names: string[];
}

export class Export {
    name: string;
    type: string;
}