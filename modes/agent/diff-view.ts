import { createTwoFilesPatch } from "diff";
import type { ActionLog } from "./types";
import string from "figlet/fonts/babyface-lame";

export function formatPatch(filePath: string, before: string, after: string) {
    return createTwoFilesPatch(filePath, filePath, before, after, "", "")
}

export function compoaseBeforeAfter(sorted: ActionLog[]): { before:string, after:string } {
    const first = sorted[0]!
    const last = sorted[sorted.length-1]!
    if(last.type === 'file_delete') {
        return { before: last.details.before ?? "", after: "" }
    }
    const before = first.type === "file_create" ? "" : (first.details.before ?? "")
    const after = last.details.after ?? ""
    return { before, after }
 }