# CodeSense – AI Codebase & PR Analyzer

**CodeSense** is an AI-powered developer tool designed to help developers understand, explore, and analyze codebases using natural language.

It connects GitHub repositories with AI-powered code analysis to make code exploration and understanding easier.

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js, TypeScript |
| Backend | Python, FastAPI |
| Database | PostgreSQL, pgvector |
| AI | Google Gemini |
| Integration | GitHub API |

## ✨ Key Features

- **AI Codebase Q&A:** Ask natural-language questions about your codebase.
- **Code Embeddings:** Convert source-code chunks into vector embeddings.
- **Semantic Search:** Retrieve relevant code using vector similarity.
- **GitHub Integration:** Connect and retrieve repository source files.
- **AI Code Review:** Backend support for AI-powered code review workflows.
- **Pull Request Analysis:** API support for pull request review.

## 🏗️ Architecture

```text
CodeSense
│
├── frontend/
│   └── Next.js + TypeScript
│
├── backend/
│   └── FastAPI + Python
│
└── Database
    └── PostgreSQL + pgvector
```

## ⚙️ Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/SuruthiKesavan/CodeSense.git
cd CodeSense
```

### 2. Start the Backend

```bash
cd backend
```

Activate the Python virtual environment and install the project dependencies.

Start FastAPI:

```bash
uvicorn main:app --reload
```

Backend API documentation:

http://127.0.0.1:8000/docs

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

http://localhost:3000

## 🔐 Environment Configuration

Configure the required API credentials and database connection settings in your local environment files.

Never commit API keys, GitHub tokens, or other secrets to GitHub.

## 🛠️ Project Status

CodeSense is currently under active development.

Upcoming improvements:
- Enhanced repository indexing
- Improved semantic code retrieval
- Advanced AI code review
- Pull request insights
- Better code navigation and explanations

## 👩‍💻 Developer

**Suruthi K**

B.Tech Information Technology Student

GitHub: [SuruthiKesavan](https://github.com/SuruthiKesavan)

---

*Built to make understanding and analyzing codebases easier with AI.*
