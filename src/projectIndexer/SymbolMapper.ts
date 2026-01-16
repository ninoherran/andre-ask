import {
    ClassDeclaration,
    FunctionDeclaration,
    InterfaceDeclaration,
    JSDoc,
    MethodDeclaration,
    ParameterDeclaration
} from "ts-morph";
import {SymbolInfo} from "../types/SymbolInfo.ts";

export class SymbolMapper {
    static mapClass(cls: ClassDeclaration): SymbolInfo {
        return new SymbolInfo(cls.getName() ?? "",
            'class',
            `class ${cls.getName()}`,
            cls.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n"),
            cls.getMethods().map(SymbolMapper.mapMethod)
        )
    }

    static mapMethod(method: MethodDeclaration): SymbolInfo {
        return new SymbolInfo(
            method.getName(),
            'method',
            `${method.getName()}(${method.getParameters().map((p: ParameterDeclaration) => p.getText()).join(", ")}): ${method.getReturnType().getText()}`,
            method.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n")
        )
    }

    static mapFunction(fn: FunctionDeclaration): SymbolInfo {
        return new SymbolInfo(
            fn.getName() || "Anonymous",
            'function',
            `function ${fn.getName()}(${fn.getParameters().map(p => p.getText()).join(", ")}): ${fn.getReturnType().getText()}`,
            fn.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n")
        )
    }

    static mapInterface(iface: InterfaceDeclaration): SymbolInfo {
        return new SymbolInfo(
            iface.getName(),
            'interface',
            `interface ${iface.getName()}`,
            iface.getJsDocs().map((doc: JSDoc) => doc.getInnerText()).join("\n")
        )
    }
}