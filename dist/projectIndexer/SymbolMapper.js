import { SymbolInfo } from "../types/SymbolInfo.ts";
export class SymbolMapper {
    static mapClass(cls) {
        return new SymbolInfo(cls.getName() ?? "", 'class', `class ${cls.getName()}`, cls.isExported(), cls.getJsDocs().map((doc) => doc.getInnerText()).join("\n"), cls.getMethods().map(SymbolMapper.mapMethod));
    }
    static mapMethod(method) {
        return new SymbolInfo(method.getName(), 'method', `${method.getName()}(${method.getParameters().map((p) => p.getText()).join(", ")}): ${method.getReturnType().getText()}`, false, method.getJsDocs().map((doc) => doc.getInnerText()).join("\n"));
    }
    static mapEnum(enumDecl) {
        return new SymbolInfo(enumDecl.getName(), 'enum', `enum ${enumDecl.getName()}`, enumDecl.isExported(), enumDecl.getJsDocs().map((doc) => doc.getInnerText()).join("\n"), enumDecl.getMembers().map(m => new SymbolInfo(m.getName(), 'enum-member', m.getName(), false)));
    }
    static mapFunction(fn) {
        return new SymbolInfo(fn.getName() || "Anonymous", 'function', `function ${fn.getName()}(${fn.getParameters().map(p => p.getText()).join(", ")}): ${fn.getReturnType().getText()}`, fn.isExported(), fn.getJsDocs().map((doc) => doc.getInnerText()).join("\n"));
    }
    static mapInterface(iface) {
        return new SymbolInfo(iface.getName(), 'interface', `interface ${iface.getName()}`, iface.isExported(), iface.getJsDocs().map((doc) => doc.getInnerText()).join("\n"));
    }
    static mapTypeAlias(typeAlias) {
        return new SymbolInfo(typeAlias.getName(), 'type', `type ${typeAlias.getName()} = ${typeAlias.getType().getText()}`, typeAlias.isExported(), typeAlias.getJsDocs().map((doc) => doc.getInnerText()).join("\n"));
    }
    static mapVariable(variable) {
        const name = variable.getName();
        const type = variable.getType().getText();
        const parent = variable.getVariableStatement();
        const isExported = parent ? parent.isExported() : false;
        return new SymbolInfo(name, 'variable', `const ${name}: ${type}`, isExported, parent ? parent.getJsDocs().map((doc) => doc.getInnerText()).join("\n") : "");
    }
}
