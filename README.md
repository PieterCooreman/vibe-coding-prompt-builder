# Prompt Builder

A minimalist web app that helps you create structured, AI-friendly prompts for modern web development tasks — in a few simple steps.

No server required. Just open `index.html` in your browser.

## What it does

Prompt Builder walks you through a 5-step wizard to generate clear, well-structured prompts that any AI (ChatGPT, Claude, Gemini, etc.) can work with effectively.

| Step | What you do |
|------|-------------|
| **1. Choose a task** | Pick from 9 categories: build an app, design a website, bug fix, new feature, refactor, code review, architecture, API design, testing |
| **2. Project context** | Select your tech stack from clustered presets (MERN, T3 Stack, Next.js, etc.) and describe your project |
| **3. Describe the task** | Write what you need — or pick from built-in examples |
| **4. Set rules** | Choose constraints like "don't change existing code", "no external libraries", "ask questions first" |
| **5. Pick AI type** | Toggle between Free AI (short, direct prompts) and Paid AI (extended, detailed prompts) |

## Key features

### AI Role / Persona
Each category assigns a specific expert role to the AI (e.g., "Senior Debugging Specialist" for bug fixes, "Full-Stack Architect" for building apps). This makes the AI respond with domain-appropriate thinking.

### CLAUDE.md principles built in
Every generated prompt automatically includes proven coding guidelines:
- Think before coding — state assumptions, ask if unclear
- Simplicity first — minimum code, no unnecessary abstractions
- Surgical changes — only touch what's necessary
- Goal-driven — define success criteria, verify before proceeding

### Clustered tech stack
Instead of a flat list, technologies are grouped by ecosystem:
- **Full-Stack JS:** MERN, MEAN, Next.js + Vercel, T3 Stack, Nuxt.js, SvelteKit
- **Frontend:** React, Vue.js, Angular, Svelte
- **Backend:** Node.js + Express, Fastify, NestJS, Django, FastAPI, Laravel, Rails, Spring Boot
- **Databases:** PostgreSQL, MySQL, MongoDB, SQLite, Redis, Prisma
- **Styling:** Tailwind CSS, Bootstrap, Material UI, Shadcn/UI, Chakra UI
- **Infra:** Docker, Kubernetes, AWS, Vercel, Netlify, Cloudflare
- **API:** GraphQL, REST, tRPC, Firebase, Supabase

### Free vs. Paid AI
- **Free AI** (ChatGPT, Gemini, Claude Free): shorter, focused prompts
- **Paid AI** (Claude Pro, GPT-4): extended prompts with architecture context, risk analysis, and more detailed guidelines

### 5 languages
Full UI and prompt generation in English, Dutch, French, German, and Spanish.

### Save & export
- Copy prompt to clipboard
- Download as `.txt` file
- Save to browser (localStorage) for later use

### Clean design
- Minimalist white UI with lots of breathing room
- Dark mode toggle
- Responsive — works on desktop and mobile
- Beginner-friendly: every step has examples you can click to use

## How to use

1. Open `index.html` in any modern browser
2. Follow the 5 steps
3. Click **Generate my prompt**
4. Copy, download, or save the result

## Hosting on GitHub Pages

1. Push this folder to a GitHub repository
2. Go to **Settings → Pages**
3. Select the branch (e.g., `main`) and folder (`/prompt-builder`)
4. Your app is live at `https://<username>.github.io/<repo>/prompt-builder/`

## File structure

```
prompt-builder/
├── index.html              # Main page with wizard
├── css/
│   └── style.css           # Clean & white design, dark mode, responsive
├── js/
│   ├── app.js              # Wizard logic, navigation, events
│   ├── i18n.js             # Translations (EN, NL, FR, DE, ES)
│   ├── templates.js        # Category rendering, examples, UI components
│   ├── prompt-engine.js    # Prompt generation (free/paid differentiation)
│   └── storage.js          # localStorage persistence
└── README.md
```

## Example output

When you select **New application** + **MERN stack** + **Free AI**, you get a prompt like:

```
## ROLE / PERSONA

Full-Stack Architect — you build complete applications from scratch. You think about project structure, state management, data flow, and deployment.

## TASK

🚀 New application

## PROJECT CONTEXT

Tech stack: MongoDB, Express, React, Node.js

## DESCRIPTION

Build a task management app with React and a Node.js backend

## RULES & CONSTRAINTS

- Don't change existing code
- Respond with code + explanation

## AI GUIDELINES

1. Think before coding — state your assumptions explicitly. Unsure? Ask.
2. Simplicity first — minimum code that solves the problem. No unnecessary abstractions.
3. Surgical changes — only change what's necessary. Don't touch anything else.
4. Goal-driven — define success criteria. Verify before proceeding.
```

## License

Free to use and modify.
