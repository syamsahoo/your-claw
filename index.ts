#!/usr/bin/env bun

import { Command } from "commander";
import { runWakeup } from "./tui/wakeup";
const program = new Command()

program.name("onesquare-pilot").description("This is a local AI agent").version("1.0.0")

program
    .command("wakeup")
    .description("Lets start")
    .action(
        async () => {
            await runWakeup()
        }
    )

await program.parseAsync(process.argv)
