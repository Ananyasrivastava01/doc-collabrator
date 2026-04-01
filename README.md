# CollabDocs - Lightweight Document Editor

CollabDocs is an AI-assisted lightweight collaborative document editor built to demonstrate product judgment and full-stack execution.

## Tech Stack
- **Frontend**: React, TypeScript, Vite, Tailwind CSS (vanilla CSS used strictly following constraints), Tiptap Rich Text Editor.
- **Backend**: Node.js, Express, TypeScript, Prisma ORM.
- **Persistence**: SQLite.

## Core Features
- Document Creation & Rich Text Editing (Bold, Italic, Underline, Lists, Headings)
- Auto-Persistence via Save Button
- Simulated "Mock Auth" system to switch contexts without registration hassle
- File Upload: Import `.txt` and `.md` files to generate a brand new document immediately
- Document Sharing: Easily select a mock user and grant them access to collaborative documents

## Local Setup Instructions

1. **Prerequisites**
   - Node.js (v18+)
   - npm

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   npx prisma db push
   npx tsx src/utils/seed.ts
   npm start
   ```
   *The backend will boot up on `http://localhost:3001`.*

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   *The frontend will be accessible at `http://localhost:5173`.*

4. **Testing the App**
   - Open localhost:5173 in the browser.
   - You will be prompted to select a user from the top right dropdown header (e.g., Alice).
   - Create a New Document, edit text, and press Save.
   - Click "Share" and select a mock user (e.g., Bob).
   - Switch user to Bob via the header dropdown, return to the Dashboard (click the Logo), and find the document under "Shared With Me".
   - View, edit, and save as Bob.

Happy Collaborating!
