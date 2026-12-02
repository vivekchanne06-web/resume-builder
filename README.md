# ResumeAI

ResumeAI is a full-stack resume builder with a guided editor, AI writing assistance, and an estimated Applicant Tracking System (ATS) score. Create a resume, preview it in one of three templates, and save it as a PDF.

**[Try the live app](https://resume-builder-swart-phi.vercel.app)**

## Features

- Create and manage multiple resumes from a personal dashboard.
- Fill in contact details, summary, experience, education, skills, projects, and achievements in a guided editor.
- Use Groq to draft summaries, suggest skills, generate experience and project descriptions, and revise existing content.
- Review AI-generated ATS feedback on keywords, formatting, impact, readability, and completeness. The estimate is based on resume text and may differ from employer screening results.
- Preview your resume in **ATS Classic**, **Mint Signal**, or **Executive Split**, then export it through your browser’s **Save as PDF** option.

## Tech stack

- **App and API** — Next.js App Router, React, TypeScript, and Tailwind CSS
- **Database** — MongoDB with Mongoose
- **Authentication** — JWT in an HTTP-only cookie and bcrypt password hashing
- **AI** — Groq SDK with `openai/gpt-oss-120b`
- **Hosting** — Vercel

## Run locally

You’ll need Node.js 20.9 or newer, npm, a MongoDB connection URI, and a Groq API key.

```bash
git clone https://github.com/vivekchanne06-web/resume-builder.git
cd resume-builder
npm ci
```

Create a `.env.local` file in the repository root with these variables.

```dotenv
MONGO_URI=
JWT_SECRET=
GROQ_API_KEY=
```

Set `MONGO_URI` to your MongoDB connection URI and `GROQ_API_KEY` to your Groq key. To generate a random value for `JWT_SECRET`, run the following command and paste its output into `.env.local`. Keep that file out of version control.

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To test a local production build, run `npm run build` followed by `npm start`.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/app` | Landing page, authentication, dashboard, and resume editor |
| `src/app/api` | Authentication, resume CRUD, and AI route handlers |
| `src/components/resume-templates` | Resume layouts for preview and print |
| `src/lib` | MongoDB, JWT, Groq, and shared utilities |
| `src/models` | User and resume schemas |

## Deploy on Vercel

Import the repository as a Next.js project and keep the root directory set to `./`. Add `MONGO_URI`, `JWT_SECRET`, and `GROQ_API_KEY` as Production environment variables, then deploy from `master`.
