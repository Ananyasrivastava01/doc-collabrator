# Architecture Note

## High-Level Architecture Overview
This application uses a standard MVC architecture tailored for rapid deployment and easy testing. 
- **Frontend**: A React application bootstrapped with Vite utilizing Tiptap as the headless rich text editor logic and React Router for view states.
- **Backend**: A Node.js Express server acting as a REST API managing documents, simulated users, and sharing metadata.
- **Database**: SQLite, integrated using Prisma ORM.

## Prioritizations and Tradeoffs
Given the 4-6 hour strict delivery constraint, scope management was essential. The following prioritization decisions were formed:

1. **Lightweight Mock Auth instead of JWT/OAuth**
   - **Why**: Real authentication (e.g. Supabase Auth or Auth0) takes multiple hours to refine effectively, cluttering the UI testing flow.
   - **How**: Using an Application-level "Simulated User Switcher," I achieved distinct user contexts explicitly satisfying the "visible distinction between owned/shared" and "grant access to other users" requirements while maintaining zero dependency friction.

2. **Standard REST over Real-time WebSockets**
   - **Why**: Google Docs utilizes WebSockets (OT/CRDT) for concurrent collaboration. Implementing real-time diffing in 4 hours introduces extreme complexity that degrades core stability.
   - **How**: We rely on standard persistence REST API calls (`Save` button implementation) ensuring content consistency.

3. **Prisma over Raw SQLite Queries**
   - **Why**: Prisma guarantees strongly typed data modeling, self-documenting schema (`schema.prisma`), and rapid iteration if constraints change.

4. **Tiptap rich text over generic `contenteditable`**
   - **Why**: Managing cursors and AST document states natively is failure-prone. Tiptap provides stable `document` structures for bold, italics, headers, and lists exactly as requested.

## Next Steps with 2-4 Extra Hours
1. **Auto-save mechanism**: Debouncing Tiptap's `onUpdate()` by 3 seconds to silently emit a PUT request to the backend.
2. **Comment system**: Implement a generic comment anchor node system for basic line-based feedback.
3. **Markdown support**: True markdown extraction. Currently, file text is wrapped dynamically in `<p>` blocks natively for the editor, but more structural conversion (Remark/Rehype) would be great.
