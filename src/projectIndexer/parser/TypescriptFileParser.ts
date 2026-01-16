import {SymbolInfo} from "../../types/SymbolInfo.ts";
import {FunctionDeclaration, InterfaceDeclaration, JSDoc, Project, SourceFile} from "ts-morph";
import {SymbolMapper} from "../SymbolMapper.ts";

export class TypescriptFileParser {
    private sourceFile: SourceFile;

    constructor(sourceFile: SourceFile) {
        this.sourceFile = sourceFile;
    }

    parse(): SymbolInfo[] {
        const classes = this.extractClasses();
        const functions = this.extractFunctions();
        const interfaces = this.extractInterfaces();

        return [classes, functions, interfaces].flat();
    }

    private extractClasses(): SymbolInfo[] {
        return this.sourceFile.getClasses().map(SymbolMapper.mapClass);
    }
    private extractFunctions(): SymbolInfo[]{
        return this.sourceFile.getFunctions().map(SymbolMapper.mapFunction);
    }
    private extractInterfaces(): SymbolInfo[] {
        return this.sourceFile.getInterfaces().map(SymbolMapper.mapInterface)
    }
}