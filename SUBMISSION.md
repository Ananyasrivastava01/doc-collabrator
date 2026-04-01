# Submission Form

## What is Included
- **`/frontend`**: React + TypeScript + Vite project for navigating and editing documents intuitively via generic components and Vanilla CSS styling.
- **`/backend`**: Node.js + Express + TypeScript project providing the RESTful APIs that connect simulated auth users to `Prisma/SQLite` persistent data stores.
- **`README.md`**: Guide for localized environment spin-up and testing validation.
- **`ARCHITECTURE.md`**: Outlines stack capabilities, decision pivots, and tradeoffs mapped directly to the 4-6 hour constraint.
- **`AI_WORKFLOW.md`**: Detailed mapping of accelerating development paths alongside areas specifically tailored by engineering review.

## Partially Implemented Details
1. **True Real-time Editing**: To strictly cap project scoping within standard bounds and prevent unhandled AST document collisions locally, standard 'Save' functionality manages database alignment.
2. **True Component Authentication**: Users authenticate globally across a dropdown representing a mocked contextual session scope allowing isolated review testing between mocked users (Alice and Bob).
3. **Markdown Structural Parsing**: `.txt` and `.md` file imports parse rapidly as line-broken HTML structures to successfully ingest contents into Tiptap immediately. True recursive parsing (Remark) is noted for a follow-up feature phase.
4. **Live Deployment URL**: Due to the immediate 4-6 hour constraint and the use of a localized SQLite schema for rapid persistence testing, a permanent cloud deployment (requiring Postgres migration and PaaS hosting) was intentionally deferred. The `README.md` acts as the source of truth for reliable local spin-up. If granted 2 additional hours, the SQLite schema would be transposed to Supabase Postgres, and the Vite frontend deployed globally via Vercel.

Thank you for reviewing!
