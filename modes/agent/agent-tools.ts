import { tool } from "ai";
import { z } from "zod"
import type { ToolExecuter } from "./tool-executer.";
import { path } from "@clack/prompts";

export function creatAgentTools(executer: ToolExecuter) {
    return{
        read_file: tool({
            description: "Read a text file from the workspace. Use a path relative to the project",
            inputSchema: z.object({
                path: z.string().describe("Relative file path")
            }),
            execute: async({ path: p }) => executer.readFile(p)
        }),

        create_file: tool({
            description: "Stage creation of a new file (not written until the use approves)",
            inputSchema: z.object({path: z.string(), content: z.string()}),
            execute: async ({ path: p, content } ) => executer.createFile(p, content)
        }),

        delete_file: tool({
            description: "Stage deletion of a file (pending approval)",
            inputSchema: z.object({ path: z.string() }),
            execute: async ({ path: p }) => executer.deleteFile(p)
        }),

        create_folder: tool({
            description: "Stage creation of a directory tree (pending approval). Uses mkdir -p on apply",
            inputSchema: z.object({ path: z.string().describe("Relative direcotry path") }),
            execute: async ({ path:p }) => executer.createFolder(p)
        }),

        list_files: tool({
            description: "List the files and directoreis under a path.",
            inputSchema: z.object({ path: z.string(), recursive: z.boolean().optional().default(false) }),
            execute: async ({ path: p, recursive }) => executer.listFiles(p, recursive)
        }),

        search_files: tool({
            description: 'Find the files matching to glob pattern(e.g. "*ts", "**/*.md") Optional content substring filter',
            inputSchema: z.object({
                root: z.string().describe("Directory to search, relative to root"),
                pattern: z.string().describe("Glob like pattern using * and ** (forward slashes"),
                constent_contains: z.string().optional()
            }),
            execute: async({ root, pattern, constent_contains }) => executer.searchFile(root, pattern, constent_contains)
        }),

        analyze_codebase: tool({
            description: "Summarize struture: file counts, size, extensions. Read-only",
            inputSchema: z.object({ path: z.string().default(".") }),
            execute: async ({ path: p }) => executer.analyzeCodebase(p)
        }),

        execute_shell: tool({
            description: "Queue a shell command to run in the workspace after user approval. Use with care.",
            inputSchema: z.object({ command: z.string().describe("Single command; runs with shell: true") }),
            execute: async ({ command }) => executer.queueShell(command)
        }),

        list_skills: tool({
            description: "List absolute paths to SKILL.md files under configured skills directoreis (Cursor/Claude).",
            inputSchema: z.object({}),
            execute: async () => executer.listSkills()
        }),

        read_skills: tool({
            description: "Read a SKILL.md file. Path must be absolute and under skill roots, or using tool list_skills",
            inputSchema: z.object({ path: z.string() }),
            execute: async ({ path: p }) => executer.readSkill(p)
        })
    }
}