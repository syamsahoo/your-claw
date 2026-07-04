import chalk from "chalk";
import { select, isCancel } from "@clack/prompts";
import { runAgentMode } from "./agent/orchestrator";

export async function runCliMode() {
    while (true) {
        const mode = await select({
            message: "Select CLI sub-mode",
            options: [
                { value: "agent", label: "Agent mode" },
                { value: "plan", label: "Plan mode" },
                { value: "ask", label: "Ask mode" },
                { value: "back", label: "Back to menu" }
            ]
        })

        if (isCancel(mode) || mode === "back") return
        if (mode === "agent") {
            await runAgentMode()
        }
        if (mode === "ask") {
            console.log("Ask")
        }
        if (mode === "plan") {
            console.log("Plan")
        }

        if (!['agent', 'ask', 'plan'].includes(mode)) {
            console.log(chalk.yellow("This mode is not available..."))
        }
    }
}