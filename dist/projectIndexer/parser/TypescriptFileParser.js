import { SymbolMapper } from "../SymbolMapper.ts";
export class TypescriptFileParser {
    sourceFile;
    constructor(sourceFile) {
        this.sourceFile = sourceFile;
    }
    parse() {
        const classes = this.extractClasses();
        const functions = this.extractFunctions();
        const interfaces = this.extractInterfaces();
        const types = this.extractTypes();
        const variables = this.extractVariables();
        const enums = this.extractEnums();
        return [classes, functions, interfaces, types, variables, enums].flat();
    }
    extractClasses() {
        return this.sourceFile.getClasses().map(SymbolMapper.mapClass);
    }
    extractFunctions() {
        return this.sourceFile.getFunctions().map(SymbolMapper.mapFunction);
    }
    extractInterfaces() {
        return this.sourceFile.getInterfaces().map(SymbolMapper.mapInterface);
    }
    extractTypes() {
        return this.sourceFile.getTypeAliases().map(SymbolMapper.mapTypeAlias);
    }
    extractVariables() {
        return this.sourceFile.getVariableDeclarations().map(SymbolMapper.mapVariable);
    }
    extractEnums() {
        return this.sourceFile.getEnums().map(SymbolMapper.mapEnum);
    }
}
