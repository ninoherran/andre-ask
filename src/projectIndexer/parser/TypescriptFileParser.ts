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
        const types = this.extractTypes();
        const variables = this.extractVariables();
        const enums = this.extractEnums();

        return [classes, functions, interfaces, types, variables, enums].flat();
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
    private extractTypes(): SymbolInfo[] {
        return this.sourceFile.getTypeAliases().map(SymbolMapper.mapTypeAlias)
    }
    private extractVariables(): SymbolInfo[] {
        return this.sourceFile.getVariableDeclarations().map(SymbolMapper.mapVariable)
    }
    private extractEnums(): SymbolInfo[] {
        return this.sourceFile.getEnums().map(SymbolMapper.mapEnum)
    }
}