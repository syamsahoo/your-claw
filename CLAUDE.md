# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Run**: `bun run index.ts` or `bun index.ts`
- **Start with hot reload**: `bun --hot ./index.ts`
- **Install dependencies**: `bun install`
- **Run tests**: `bun test`

## Architecture

### Overview
This is a local AI agent CLI tool called "onesquare-pilot" that provides an interactive interface for AI-assisted development work. The tool uses the AI SDK with OpenRouter for model inference and features an approval-based workflow for mutations.

### Entry Point Flow
1. `index.ts` - Main CLI entry point using Commander.js
2. `tui/wakeup.ts` - Displays banner and main mode selector (CLI/Telegram/Exit)
3. `modes/cli.ts` - CLI sub-mode selector (agent/plan/ask/back)
4. `modes/agent/orchestrator.ts` - Runs ToolLoopAgent with generated tools

### Agent Mode Components
- **orchestrator.ts**: Initializes ToolLoopAgent with tools and generates responses
- **tool-executer.ts**: Implements file operations (read/create/delete/modify), shell execution, code analysis, file listing, and search with an approval-based staging system
- **action-tracker.ts**: Tracks all actions with status (pending/executed/approved/rejected)
- **approval.ts**: Interactive review flow showing diffs grouped by file
- **agent-tools.ts**: Defines AI SDK tools using Zod schemas for the agent
- **diff-view.ts**: Generates diff patches for approval flow
- **types.ts**: Type definitions for actions, statuses, and agent configuration

### Key Design Patterns
1. **Approval-based workflow**: All mutations are staged pending user approval before applying
2. **Path safety**: All operations validate paths stay within codebase root
3. **Excluded paths**: node_modules, .git, .env*, *.log, and config dirs are excluded
4. **Tool executer**: Single class handles all file operations with consistent tracking

### Environment
- Uses OpenRouter API for model inference
- Configuration in `.env`: OPENROUTER_API_KEY, OPENROUTER_DEFAULT_MODEL

### Recent Bug Fixes
Fixed multiple bugs across the agent codebase:
- Fixed `timetamp` -> `timestamp` typo in types.ts, action-tracker.ts, tool-executer.ts, approval.ts
- Fixed missing argument in `this.actions.push()` in action-tracker.ts
- Fixed redundant cancellation check in approval.ts

### File Structure
```
soumya-s-claw/
├── index.ts                      # Main CLI entry
├── ai/
│   ├── ai.config.ts              # Model configuration
│   └── index.ts
├── modes/
│   ├── cli.ts                    # CLI mode selector
│   └── agent/
│       ├── orchestrator.ts       # Agent orchestration
│       ├── action-tracker.ts     # Action tracking
│       ├── agent-tools.ts        # Tool definitions
│       ├── approval.ts           # Approval flow
│       ├── diff-view.ts          # Diff generation
│       ├── tool-executer.ts      # File operations
│       └── types.ts              # Type definitions
└── tui/
    ├── wakeup.ts                 # Banner and mode selection
    └── terminal-md.ts            # Terminal markdown rendering
```
