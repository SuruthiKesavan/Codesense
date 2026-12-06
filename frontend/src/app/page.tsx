
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";

async function testBackend() {
  try {
    const data = await apiRequest<{ status: string }>("/health");

    alert("Backend Status: " + data.status);
  } catch (error) {
    alert("Backend connection failed!");
    console.error(error);
  }
}


export default function Home() {
  const [dark, setDark] = useState(true);
  const [repoName, setRepoName] = useState("CodeSense");
  const [question, setQuestion] = useState("");
  const [aiAnswer, setAiAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  async function askCodebase() {
  if (!question.trim()) {
    setAiError("Please enter a question.");
    return;
  }

  setAiLoading(true);
  setAiError("");
  setAiAnswer("");

  try {
    const data = await apiRequest<unknown>("/ai/ask", {
      method: "POST",
      body: JSON.stringify({
        repo_name: repoName,
        question: question,
        limit: 5,
      }),
    });

    setAiAnswer(
      typeof data === "string"
        ? data
        : JSON.stringify(data, null, 2)
    );
  } catch (error) {
    setAiError(
      error instanceof Error
        ? error.message
        : "Something went wrong."
    );
  } finally {
    setAiLoading(false);
  }
}

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) setDark(savedTheme === "dark");
  }, []);

  function toggleTheme() {
    const nextTheme = !dark;
    setDark(nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  }

  const repositories = [
    { name: "ecommerce-platform", language: "TypeScript", color: "#3178c6", status: "Analyzed", time: "2 hours ago" },
    { name: "portfolio-website", language: "JavaScript", color: "#e5c344", status: "Analyzed", time: "Yesterday" },
    { name: "ai-chat-application", language: "Python", color: "#3572A5", status: "Processing", time: "Just now" },
  ];

  return (
    <main className={dark ? "app dark" : "app light"}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">⌘</div>
          <span>CodeSense<span className="brand-dot">.</span></span>
        </div>

        <div className="workspace">
          <span className="workspace-avatar">S</span>
          <div>
            <strong>My Workspace</strong>
            <small>Personal account</small>
          </div>
          <span className="muted">⌄</span>
        </div>

        <p className="nav-label">WORKSPACE</p>
        <nav>
          <a className="nav-item active" href="#">
            <span>▦</span> Overview
          </a>
          <a className="nav-item" href="#">
            <span>◈</span> Repositories
          </a>
          <a className="nav-item" href="#">
            <span>⌘</span> AI Code Assistant
          </a>
          <a className="nav-item" href="#">
            <span>⑂</span> Pull Requests
          </a>
        </nav>

        <p className="nav-label second-label">PREFERENCES</p>
        <nav>
          <a className="nav-item" href="#">
            <span>◷</span> Analysis History
          </a>
          <a className="nav-item" href="#">
            <span>⚙</span> Settings
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <strong>Need help?</strong>
            <p>Explore documentation and learn how CodeSense works.</p>
            <a href="#">View documentation ↗</a>
          </div>
          <div className="profile">
            <div className="profile-avatar">SK</div>
            <div>
              <strong>Suruthi K</strong>
              <small>Developer</small>
            </div>
            <span className="muted">•••</span>
          </div>
        </div>
      </aside>

      <section className="main-content">
        <header className="topbar">
          <div className="breadcrumb">Workspace <span>/</span> Overview</div>
          <div className="top-actions">
            <button className="icon-button" onClick={toggleTheme} title="Switch theme">
              {dark ? "☀" : "☾"}
            </button>
            <button className="icon-button" title="Notifications">♧</button>
            <div className="top-avatar">SK</div>
          </div>
        </header>

        <div className="dashboard">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">DEVELOPER WORKSPACE</p>
              <h1>Good morning, Suruthi <span>✦</span></h1>
              <p className="subtitle">
                Understand your codebase better. Let AI do the exploring.
              </p>
            </div>
            <button className="primary-button" onClick={() => alert("GitHub integration coming soon!")}>
              <span>+</span> Connect Repository
            </button>
          </section>

          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-heading">Total Repositories <span>◈</span></div>
              <h2>03</h2>
              <p>Your connected repositories</p>
            </div>
            <div className="stat-card">
              <div className="stat-heading">Files Analyzed <span>▤</span></div>
              <h2>248</h2>
              <p>Across all repositories</p>
            </div>
            <div className="stat-card">
              <div className="stat-heading">PR Reviews <span>⑂</span></div>
              <h2>12</h2>
              <p>Pull requests reviewed</p>
            </div>
            <div className="stat-card">
              <div className="stat-heading">AI Conversations <span>✧</span></div>
              <h2>36</h2>
              <p>Questions asked to AI</p>
            </div>
          </section>

          <section className="content-grid">
            <div className="panel repositories-panel">
              <div className="panel-header">
                <div>
                  <h3>Recent Repositories</h3>
                  <p>Your recently accessed projects</p>
                </div>
                <a href="#">View all →</a>
              </div>

              {repositories.map((repo) => (
                <div className="repo-row" key={repo.name}>
                  <div className="repo-icon">⌘</div>
                  <div className="repo-info">
                    <strong>{repo.name}</strong>
                    <small>
                      <span className="language-dot" style={{ background: repo.color }} />
                      {repo.language} · {repo.time}
                    </small>
                  </div>
                  <span className={repo.status === "Analyzed" ? "status analyzed" : "status processing"}>
                    {repo.status}
                  </span>
                </div>
              ))}
            </div>


<div className="panel activity-panel">
  <div className="panel-header">
    <div>
      <h3>Quick Actions</h3>
      <p>Get started with AI</p>
      <button onClick={testBackend}>
        Test Backend Connection
      </button>
    </div>
  </div>

  <div className="ai-assistant-form">
    <h3>Ask Your Codebase</h3>

    <label>GitHub Repository Name</label>
    <input
      type="text"
      value={repoName}
      onChange={(e) => setRepoName(e.target.value)}
      placeholder="Enter repository name"
    />

    <label>Your Question</label>
    <textarea
      value={question}
      onChange={(e) => setQuestion(e.target.value)}
      placeholder="Ask something about your code..."
      rows={4}
    />

    <button
      className="primary-button"
      onClick={askCodebase}
      disabled={aiLoading}
    >
      {aiLoading ? "Analyzing..." : "Ask AI"}
    </button>

    {aiError && (
      <p className="error-message">{aiError}</p>
    )}

    {aiAnswer && (
      <div className="ai-answer">
        <h4>AI Response</h4>
        <pre>{aiAnswer}</pre>
      </div>
    )}
  </div>

  <button
    className="action-card"
    onClick={() => {
  const form = document.querySelector(".ai-assistant-form");
  const textarea = document.querySelector(
    ".ai-assistant-form textarea"
  ) as HTMLTextAreaElement | null;

  form?.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });

  textarea?.focus();
}}
  >
    <span className="action-icon purple">✧</span>
    <span>
      <strong>Ask your codebase</strong>
      <small>Get answers using natural language</small>
    </span>
    <span className="action-arrow">→</span>
  </button>

  <button
    className="action-card"
    onClick={() => alert("PR Analyzer coming soon!")}
  >
    <span className="action-icon green">⑂</span>
    <span>
      <strong>Analyze a Pull Request</strong>
      <small>Review code changes with AI</small>
    </span>
    <span className="action-arrow">→</span>
  </button>

  <button
    className="action-card"
    onClick={() => alert("Repository connection coming soon!")}
  >
    <span className="action-icon orange">+</span>
    <span>
      <strong>Import a repository</strong>
      <small>Connect a GitHub project</small>
    </span>
    <span className="action-arrow">→</span>
  </button>
</div>


            <div className="banner-art">⌘<span>✧</span></div>
          </section>

          <footer>© 2026 CodeSense. Built for developers.</footer>
        </div>
      </section>
    </main>
  );
}
