import {
    ClassDeclaration,
    EnumDeclaration,
    FunctionDeclaration,
    InterfaceDeclaration,
    JSDoc,
    MethodDeclaration,
    ParameterDeclaration,
    TypeAliasDeclaration,
    VariableDeclaration
} from "ts-morph";
import {SymbolInfo} from "../types/SymbolInfo.ts";

export class SymbolMapper {
    static mapClass(cls: ClassDeclaration): SymbolInfo {
        return new SymbolInfo(
            cls.getName() ?? "",
            'class',
            `class ${cls.getName()}`,
            cls.isExported(),
            cls.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n"),
            cls.getMethods().map(SymbolMapper.mapMethod)
        )
    }

    static mapMethod(method: MethodDeclaration): SymbolInfo {
        return new SymbolInfo(
            method.getName(),
            'method',
            `${method.getName()}(${method.getParameters().map((p: ParameterDeclaration) => p.getText()).join(", ")}): ${method.getReturnType().getText()}`,
            false,
            method.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n")
        )
    }

    static mapEnum(enumDecl: EnumDeclaration): SymbolInfo {
        return new SymbolInfo(
            enumDecl.getName(),
            'enum',
            `enum ${enumDecl.getName()}`,
            enumDecl.isExported(),
            enumDecl.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n"),
            enumDecl.getMembers().map(m => new SymbolInfo(m.getName(), 'enum-member', m.getName(), false))
        )
    }

    static mapFunction(fn: FunctionDeclaration): SymbolInfo {
        return new SymbolInfo(
            fn.getName() || "Anonymous",
            'function',
            `function ${fn.getName()}(${fn.getParameters().map(p => p.getText()).join(", ")}): ${fn.getReturnType().getText()}`,
            fn.isExported(),
            fn.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n")
        )
    }

    static mapInterface(iface: InterfaceDeclaration): SymbolInfo {
        return new SymbolInfo(
            iface.getName(),
            'interface',
            `interface ${iface.getName()}`,
            iface.isExported(),
            iface.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n")
        )
    }

    static mapTypeAlias(typeAlias: TypeAliasDeclaration): SymbolInfo {
        return new SymbolInfo(
            typeAlias.getName(),
            'type',
            `type ${typeAlias.getName()} = ${typeAlias.getType().getText()}`,
            typeAlias.isExported(),
            typeAlias.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n")
        )
    }

    static mapVariable(variable: VariableDeclaration): SymbolInfo {
        const name = variable.getName();
        const type = variable.getType().getText();
        const parent = variable.getVariableStatement();
        const isExported = parent ? parent.isExported() : false;

        return new SymbolInfo(
            name,
            'variable',
            `const ${name}: ${type}`,
            isExported,
            parent ? parent.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n") : ""
        )
    }
}