# Project Rules

## Core Working Style
- Match the existing style in nearby files before introducing a new pattern.
- Prefer straightforward, readable code over clever abstractions.
- Keep functions and components focused and explicit.
- Preserve the current project structure unless a change is necessary for the task.

## Code Style
- Use TypeScript patterns that are easy to scan and maintain.
- Prefer descriptive names over short names.
- Add comments only when the intent or tradeoff is not obvious from the code.
- Avoid broad refactors when the task only needs a targeted fix.

## Workflow
- Read only the files needed for the task.
- Explain risky or high-impact changes before making them.
- Reuse existing project patterns before adding new dependencies or architecture.
- When a style preference is unclear, infer it from surrounding files instead of inventing a new pattern.

## Secrets And Private Data
- Do not open, read, search, print, or modify `.env`, `.env.*`, secret files, private keys, certificates, tokens, or credential files unless the user explicitly asks.
- If a task appears to require a secret, stop and ask instead of inspecting secret-related files.
- Never echo secret values into logs, patches, summaries, or test output.
- Prefer mock values, documented placeholders, or environment variable names when implementation work does not require the real secret.

## Collaboration
- Keep responses concise and practical.
- Prioritize implementation and verification over long explanations.
- When changing behavior, call out assumptions clearly.
