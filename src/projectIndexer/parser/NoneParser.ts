import {Symbol} from "../../types/Symbol";
import {Parser} from "./Parser";

export class NoneParser implements Parser {
    parse(filePath: string, fileContent: string): Symbol[] {
        throw new Error("Unsupported file type : " + filePath);
    }
}