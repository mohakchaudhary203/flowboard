# 📋 FlowBoard

A modern Kanban project management application built with **Next.js**, **TypeScript**, and **Tailwind CSS**. FlowBoard provides an intuitive drag-and-drop workflow, task organization, AI-assisted task descriptions, and persistent local storage for managing software projects.

Developed by **Mohak Chaudhary** as a full-stack software engineering project.

---

# ✨ Features

- 📌 Drag-and-drop Kanban board
- 📂 Custom workflow columns
- ✅ Task creation and management
- 🔍 Search and priority filtering
- 🤖 AI-generated task descriptions
- 🏷 Issue-style task identifiers (e.g., `TASK-7`)
- 💾 Persistent local JSON storage
- ⚡ Responsive user interface

---

# 🚀 Tech Stack

## Frontend

- Next.js 14 (App Router)
- React
- TypeScript
- Tailwind CSS

## Backend

- Next.js API Routes

## Storage

- Local JSON persistence

## AI

- Claude API *(optional)*
- Built-in fallback generator (no API key required)

---

# 📋 Core Features

## Kanban Workflow

Organize work across customizable columns using native HTML5 drag-and-drop.

Supported actions:

- Create columns
- Rename columns
- Delete columns
- Move tasks
- Reorder tasks

---

## Task Management

Each task includes:

- Title
- Description
- Priority
- Assignee
- Status
- Auto-generated issue key

Example:

```
TASK-15
```

---

## AI Task Descriptions

Generate detailed task descriptions from a task title.

If an AI API key is unavailable, FlowBoard automatically generates a structured fallback description, allowing the feature to remain functional without external services.

---

## Search & Filtering

Quickly locate tasks using:

- Task title
- Assignee
- Issue key

Filter tasks by:

- High Priority
- Medium Priority
- Low Priority

---

# 📂 Project Structure

```text
app/
├── api/
│   ├── board/
│   ├── columns/
│   ├── tasks/
│   └── ai/
│       └── task-description/
│
├── page.tsx
└── layout.tsx

components/
├── Column.tsx
├── Header.tsx
├── TaskCard.tsx
└── TaskDetail.tsx

lib/
├── ai.ts
├── reorder.ts
├── storage.ts
└── types.ts
```

---

# ⚙️ Getting Started

## Clone the repository

```bash
git clone https://github.com/mohakchaudhary203/flowboard.git
cd flowboard
```

## Install dependencies

```bash
npm install
```

## Configure environment variables *(optional)*

```bash
cp .env.local.example .env.local
```

Add an AI API key only if you want AI-generated task descriptions.

Without one, FlowBoard uses its built-in fallback generator.

## Start the development server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

# 🔧 Environment Variables

Optional:

```env
ANTHROPIC_API_KEY=
```

FlowBoard functions normally without this value.

---

# 📸 Screenshots

Add screenshots after deployment.

- Dashboard
- Kanban Board
- Task Details
- AI Description Generator
- Search & Filters

---

# 🛣 Roadmap

- [ ] User authentication
- [ ] Team workspaces
- [ ] Due dates
- [ ] File attachments
- [ ] Activity history
- [ ] Notifications
- [ ] Dark mode
- [ ] Database support
- [ ] Sprint analytics

---

# 🤝 Contributing

Contributions, suggestions, and issue reports are welcome.

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

# 📄 License

This project is licensed under the **MIT License**.

See the LICENSE file for details.

---

# 👨‍💻 Author

**Mohak Chaudhary**

- GitHub: https://github.com/mohakchaudhary203

---

## ⚠️ Disclaimer

FlowBoard was developed as an educational full-stack project demonstrating modern Kanban workflows, Next.js application development, and optional AI-assisted productivity features.