# CampusPulse Status Portal v2
Test
CYSE 411, Secure Software Engineering, Assignment 3: DevSecOps Lab.

CampusPulse is launching Status Portal v2 at three universities. Dana, the founder, added a DevSecOps pipeline to the repository. Your job is to read what the pipeline found, decide what is real, and fix it before launch.

The assignment instructions and the quiz are in Canvas. This README only explains the system and the pipeline.

## The system

| Piece | Where |
|---|---|
| Browser code, HTML and JavaScript | `public/` |
| Express API on Node.js | `server.js`, `routes/` |
| Authenticate | `routes/auth.js` |
| Manage Posts | `routes/posts.js` |
| Moderate Posts, audit log, health check | `routes/moderation.js` |
| Email service client, third party | `services/email.js` |
| Database, SQLite: users, posts, log | `db.js` |
| Configuration | `config.js` |

Every file in `routes/` is loaded automatically. You do not need to edit `server.js`.

## The pipeline

The workflow is in `.github/workflows/devsecops.yml`. It runs on every push and has three stages:

| Stage | Tool | What it looks for |
|---|---|---|
| 1. Secret scanning | gitleaks | Passwords, API keys and tokens written in the code |
| 2. Static analysis, SAST | Semgrep | Dangerous code patterns, using the rules in `.semgrep/rules.yml` |
| 3. Dependency scanning, SCA | npm audit | Libraries in `package.json` with known vulnerabilities |

Each stage passes or fails on its own. A red stage blocks the release.

## How to see the results

1. Open the **Actions** tab of your fork.
2. Click the latest run of **DevSecOps Pipeline**.
3. The **Summary** page shows a table of findings for each stage.
4. Click a stage to see its full log.

To run the pipeline again without changing code, open the Actions tab, select **DevSecOps Pipeline**, and click **Run workflow**.

## Rules

- Do not edit anything inside `.github/` or `.semgrep/`. Changing the pipeline or the rules to make a stage pass is treated as an academic integrity violation.
- To mark a Semgrep finding as a false positive, add a comment on the line above the code: `// nosemgrep: <rule-id>`, with a second comment that explains why it is safe.

## Running the app locally, optional

You do not need to run the app for the assignment. If you want to:

```bash
npm install
npm start
```

Open http://localhost:3000. Demo users: `mary` / `spring2026` and `john` / `patriots!` are students. `dana` / `Founder#1` is a moderator.

This application is intentionally vulnerable. Run it only on your own machine.
