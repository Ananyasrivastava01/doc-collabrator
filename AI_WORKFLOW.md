# AI-Native Workflow Note

AI has reshaped modern development. For this challenge, it was leveraged responsibly to bypass the cognitive overload of bootstrapping environments and boilerplate architectures—while explicitly retaining focus on integration patterns, error resolution, and prioritization.

## How AI Was Utilized
### Accelerants
1. **Scaffolding**: AI agents successfully generated standard React boilerplate interfaces and Node.js MVC directories.
2. **Schema Modeling**: The initial draft of the Prisma `schema.prisma` was constructed by AI via a natural text prompt concerning the "Document Editor model with users and specific document sharing pivots."
3. **Drafting UI Component Structures**: The base structure for the `Editor` file incorporating `Tiptap` and `lucide-react` icons.

### Adjustments and Retentions
1. AI produced `moduleResolution` errors using TypeScript locally across `npx tsc` outputs (`2305` and `5107`). Specifically, Node 22 ESM/CommonJS imports conflicted with `@prisma/client` defaults. I manually replaced those setups with `tsx` to aggressively circumvent TypeScript compilation overhead in the backend during constrained sprints.
2. AI-generated code initially lacked isolated mock users to verify sharing effectively due to missing seed environments. I instructed the tooling to generate a custom `seed.ts` script to immediately boot up Alice, Bob, and Charlie—guaranteeing immediate reviewability.
3. The AI was directed to avoid CSS frameworks in favor of modular vanilla CSS per style guidelines, forcing manual adjustments to CSS classes spanning `Editor.css` and `Dashboard.css`.

## Verifying Correctness
- I heavily verified implementation reliability manually in the browser after compilation tasks ran, observing terminal traces (`command_status`) step-by-step.
- The `Upload` features logic parsing (`utf8`) was validated directly against typical Node file reads without executing generic unsanitized `fs` calls.

The core principle was: "Use AI to type fast, use the human to build right."
