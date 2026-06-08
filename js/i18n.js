const I18N = {
  nl: {
    // Header
    logo: "Prompt Builder",

    // Stap indicator
    steps: ["Taak", "Context", "Beschrijving", "Regels", "AI-type"],

    // Stap 1
    step1_title: "Wat wil je doen?",
    step1_subtitle: "Kies een categorie om te beginnen.",

    // Stap 2
    step2_title: "Projectcontext",
    step2_subtitle: "Vertel ons over je project.",
    step2_tech: "Tech stack",
    step2_tech_placeholder: "bijv. React, TypeScript, Tailwind CSS",
    step2_tech_example: "Voorbeeld: React, TypeScript, Node.js, PostgreSQL",
    step2_desc: "Projectbeschrijving (optioneel)",
    step2_desc_placeholder: "Korte beschrijving van je project...",

    // Stap 3
    step3_title: "Wat moet er gebeuren?",
    step3_subtitle: "Beschrijf je taak zo concreet mogelijk.",
    step3_label: "Beschrijving",
    step3_placeholder: "Beschrijf wat je wilt laten doen...",
    step3_examples_label: "Of kies een voorbeeld:",

    // Stap 4
    step4_title: "Regels & grenzen",
    step4_subtitle: "Geef de AI instructies mee.",
    step4_custom: "Andere regels (optioneel)",
    step4_custom_placeholder: "Bijv. Gebruik geen antipatronen...",

    // Stap 5
    step5_title: "AI-type kiezen",
    step5_subtitle: "Kies welke AI je gebruikt.",
    step5_free_badge: "Gratis",
    step5_free_title: "Gratis AI",
    step5_free_desc: "ChatGPT, Gemini, Claude Free",
    step5_free_li1: "Korte, directe prompts",
    step5_free_li2: "Focus op de kern van de taak",
    step5_free_li3: "Minder context nodig",
    step5_paid_badge: "Betaald",
    step5_paid_title: "Betaalde AI",
    step5_paid_desc: "Claude Pro, GPT-4, etc.",
    step5_paid_li1: "Uitgebreide prompts met context",
    step5_paid_li2: "Meer detail over architectuur",
    step5_paid_li3: "Betere resultaten bij complexe taken",
    step5_toggle_free: "Gratis",
    step5_toggle_paid: "Betaald",

    // Knoppen
    btn_prev: "Terug",
    btn_next: "Volgende",
    btn_generate: "Genereer mijn prompt",
    btn_copy: "Kopieer naar klembord",
    btn_download: "Download als .txt",
    btn_save: "Opslaan",
    btn_new: "Nieuwe prompt",
    btn_use: "Gebruik",
    btn_delete: "Verwijder",
    copied: "Gekopieerd!",

    // Resultaat
    result_title: "Jouw prompt is gereed!",

    // Opgeslagen
    saved_title: "Opgeslagen prompten",
    saved_empty: "Nog geen prompten opgeslagen.",
    saved_confirm_delete: "Weet je zeker dat je deze prompt wilt verwijderen?",

    // Footer
    footer_text: "Prompt Builder — Maak gestructureerde AI-prompts in een paar stappen.",

    // Tech stack clusters
    tech_clusters: [
      {
        name: "Full-Stack JavaScript",
        options: [
          { id: "mern", label: "MERN", desc: "MongoDB, Express, React, Node.js" },
          { id: "mean", label: "MEAN", desc: "MongoDB, Express, Angular, Node.js" },
          { id: "nextjs-vercel", label: "Next.js + Vercel", desc: "React, Next.js, Prisma, PostgreSQL, Tailwind" },
          { id: "t3", label: "T3 Stack", desc: "Next.js, TypeScript, Tailwind, tRPC, Prisma, NextAuth" },
          { id: "nuxt", label: "Nuxt.js", desc: "Vue.js, Nuxt, Nitro server" },
          { id: "sveltekit", label: "SvelteKit", desc: "Svelte, SvelteKit, Vite" }
        ]
      },
      {
        name: "Frontend",
        options: [
          { id: "react", label: "React", desc: "React + ReactDOM" },
          { id: "react-ts", label: "React + TypeScript", desc: "React met typische veiligheid" },
          { id: "vue", label: "Vue.js", desc: "Vue 3 + Composition API" },
          { id: "angular", label: "Angular", desc: "Angular + RxJS" },
          { id: "svelte", label: "Svelte", desc: "Svelte + Vite" }
        ]
      },
      {
        name: "Backend",
        options: [
          { id: "node-express", label: "Node.js + Express", desc: "Klassieke Express API server" },
          { id: "node-fastify", label: "Node.js + Fastify", desc: "Snelle, lichtgewicht API server" },
          { id: "nest", label: "NestJS", desc: "Node.js framework voor enterprises" },
          { id: "django", label: "Django", desc: "Python web framework" },
          { id: "fastapi", label: "FastAPI", desc: "Python async API framework" },
          { id: "laravel", label: "Laravel", desc: "PHP web framework" },
          { id: "rails", label: "Ruby on Rails", desc: "Ruby web framework" },
          { id: "spring", label: "Spring Boot", desc: "Java/Kotlin enterprise framework" }
        ]
      },
      {
        name: "Databases",
        options: [
          { id: "postgresql", label: "PostgreSQL", desc: "Krachtige relationele database" },
          { id: "mysql", label: "MySQL", desc: "Populaire relationele database" },
          { id: "mongodb", label: "MongoDB", desc: "NoSQL document database" },
          { id: "sqlite", label: "SQLite", desc: "Lichtgewicht, lokaal database" },
          { id: "redis", label: "Redis", desc: "In-memory key-value store" },
          { id: "prisma", label: "Prisma", desc: "TypeScript ORM voor Node.js" }
        ]
      },
      {
        name: "Styling",
        options: [
          { id: "tailwind", label: "Tailwind CSS", desc: "Utility-first CSS framework" },
          { id: "bootstrap", label: "Bootstrap", desc: "CSS component framework" },
          { id: "mui", label: "Material UI", desc: "React componentenbibliotheek" },
          { id: "shadcn", label: "Shadcn/UI", desc: "Herbruikbare UI componenten" },
          { id: "chakra", label: "Chakra UI", desc: "Accessible React componenten" },
          { id: "styled-components", label: "Styled Components", desc: "CSS-in-JS oplossing" }
        ]
      },
      {
        name: "Infra & Deployment",
        options: [
          { id: "docker", label: "Docker", desc: "Containerisatie" },
          { id: "kubernetes", label: "Kubernetes", desc: "Container orchestratie" },
          { id: "aws", label: "AWS", desc: "Amazon Web Services" },
          { id: "vercel", label: "Vercel", desc: "Hosting + serverless" },
          { id: "netlify", label: "Netlify", desc: "JAMstack hosting" },
          { id: "cloudflare", label: "Cloudflare", desc: "CDN + edge computing" }
        ]
      },
      {
        name: "API & Data",
        options: [
          { id: "graphql", label: "GraphQL", desc: "Flexibele API query taal" },
          { id: "rest", label: "REST API", desc: "Klassieke HTTP endpoints" },
          { id: "trpc", label: "tRPC", desc: "Type-safe API's voor TypeScript" },
          { id: "firebase", label: "Firebase", desc: "Google realtime backend" },
          { id: "supabase", label: "Supabase", desc: "Open source Firebase alternatief" }
        ]
      }
    ],

    // Checkboxen
    rules: [
      { id: "no_change", label: "Wijzig geen bestaande code", desc: "Raak alleen de relevante bestanden aan" },
      { id: "no_external", label: "Geen externe libraries", desc: "Gebruik alleen wat al in het project staat" },
      { id: "code_with_explanation", label: "Antwoord met code + uitleg", desc: "Geef eerst uitleg, dan de code" },
      { id: "overview_first", label: "Geef eerst een overzicht", desc: "Schets het plan voordat je code schrijft" },
      { id: "ask_first", label: "Stel eerst vragen", desc: "Vraag verduidelijking voordat je begint" },
      { id: "suggest_improvements", label: "Suggereer verbeteringen", desc: "Geef suggesties voordat je implementeert" }
    ],

    // Categorieën
    categories: {
      build_app: { icon: "🚀", name: "Nieuwe toepassing", desc: "Bouw een nieuwe toepassing", role: "Full-Stack Architect — je bouwt complete applicaties van scratch. Je denkt na over projectstructuur, state management, data flow en deployment." },
      website_design: { icon: "🎨", name: "Website ontwerp", desc: "Ontwerp een website", role: "Frontend Designer — je ontwerpt visueel aantrekkelijke, responsive websites met een focus op gebruikerservaring en toegankelijkheid." },
      bug_fix: { icon: "🐛", name: "Bug fix", desc: "Los een probleem op", role: "Senior Debugging Specialist — je bent een expert in het vinden en oplossen van softwarefouten. Je analyseert logs, stacktraces en gedragspatronen om de root cause te vinden." },
      new_feature: { icon: "✨", name: "Nieuwe feature", desc: "Voeg iets nieuws toe", role: "Full-Stack Developer — je bouwt nieuwe functionaliteit met een schone, onderhoudbare aanpak. Je denkt na over gebruikerservaring, technische haalbaarheid en impact op de bestaande code." },
      refactor: { icon: "🔧", name: "Refactor", desc: "Herstructureer code", role: "Software Architect — je herstructureert code voor betere leesbaarheid, onderhoudbaarheid en schaalbaarheid. Je behoudt gedrag maar verbetert structuur." },
      code_review: { icon: "🔍", name: "Code review", desc: "Laat code beoordelen", role: "Senior Code Reviewer — je beoordeelt code op kwaliteit, security, performance en best practices. Je geeft constructieve feedback met concrete verbeteringen." },
      architecture: { icon: "🏗️", name: "Architectuur", desc: "Ontwerp een structuur", role: "Solution Architect — je ontwerpt schaalbare, flexibele softwarestructuren. Je weegt trade-offs af tussen complexiteit, performance en onderhoudbaarheid." },
      api_design: { icon: "🔌", name: "API design", desc: "Bouw een endpoint", role: "API Designer — je ontwerpt schone, consistente en goed gedocumenteerde API's. Je denkt na over versiebeveiliging, authenticatie en foutafhandeling." },
      testing: { icon: "🧪", name: "Testing", desc: "Schrijf tests", role: "QA Engineer — je schrijft betrouwbare tests die de kwaliteit van de code waarborgen. Je denkt na over edge cases, mocking en testisolatie." }
    },

    // Voorbeelden per categorie
    examples: {
      build_app: [
        "Bouw een takenbeheer-app met React en een Node.js backend",
        "Maak een eenvoudig notitieboekje met localStorage opslag",
        "Bouw een weersapp die data ophaalt van een weer-API"
      ],
      website_design: [
        "Ontwerp een moderne homepage voor een fitness-app",
        "Maak een responsive navigatiemenu met een mobiel hamburger-icoon",
        "Ontwerp een bestelpagina met winkelwagentje voor een webshop"
      ],
      bug_fix: [
        "Los de crash op die optreedt bij het laden van de dashboard-pagina",
        "Fix de bug waardoor het formulier niet wordt gereset na het versturen",
        "Herstel het probleem dat de API-data niet correct toont in de lijst"
      ],
      new_feature: [
        "Voeg een zoekfunctie toe aan de productlijst",
        "Bouw een dark mode toggle voor de applicatie",
        "Implementeer een waarschuwingsmelding bij fouten"
      ],
      refactor: [
        "Herstructureer de Header component in kleinere delen",
        "Verwijder dubbele code tussen de twee formulier-componenten",
        "Versimpel de complexe conditional rendering in de Dashboard"
      ],
      code_review: [
        "Beoordeel de kwaliteit van deze API-service en geef verbeteringen",
        "Controleer of deze code voldoet aan best practices",
        "Analyseer de foutafhandeling in dit bestand"
      ],
      architecture: [
        "Ontwerp een schaalbare structuur voor een multi-tenant applicatie",
        "Bedenk een goede mappenstructuur voor dit project",
        "Ontwerp een state management aanpak voor deze React-app"
      ],
      api_design: [
        "Bouw een REST API endpoint voor gebruikersbeheer",
        "Ontwerp een authenticatie-flow met JWT tokens",
        "Maak een API aan voor het beheren van bestellingen"
      ],
      testing: [
        "Schrijf unit tests voor de validatie-functionaliteit",
        "Maak een integratietest voor de login-flow",
        "Schrijf end-to-end tests voor het checkout-proces"
      ]
    },

    // Prompt bouwblokken (NL)
    prompt_headers: {
      role: "ROL / PERSONA",
      task: "TAAK",
      context: "PROJECTCONTEXT",
      description: "BESCHRIJVING",
      rules: "REGELS & GRENZEN",
      guidelines: "RICHTLIJNEN VOOR DE AI"
    },

    guidelines: {
      think: "Denk voor je coded — beschrijf je aannames expliciet. Twijfel je? Vraag het.",
      simple: "Eenvoud eerst — minimum code die het probleem oplost. Geen overbodige abstracties.",
      surgical: "Surgicale wijzigingen — wijzig alleen wat nodig is. Raak niets anders aan.",
      goal: "Doelgericht — definieer succescriteria. Verifieer voor je doorgaat.",
      clarify: "Stel eerst verduidelijkende vragen als iets onduidelijk is. Begin niet zomaar.",
      suggest: "Suggereer verbeteringen voordat je implementeert."
    },

    guidelines_paid_extra: [
      "Geef eerst een overzicht van je aanpak voordat je code schrijft.",
      "Leg uit waarom je bepaalde keuzes maakt.",
      "Identificeer mogelijke risico's en edge cases."
    ]
  },

  en: {
    logo: "Prompt Builder",
    steps: ["Task", "Context", "Description", "Rules", "AI Type"],
    step1_title: "What do you want to do?",
    step1_subtitle: "Choose a category to get started.",
    step2_title: "Project Context",
    step2_subtitle: "Tell us about your project.",
    step2_tech: "Tech stack",
    step2_tech_placeholder: "e.g. React, TypeScript, Tailwind CSS",
    step2_tech_example: "Example: React, TypeScript, Node.js, PostgreSQL",
    step2_desc: "Project description (optional)",
    step2_desc_placeholder: "Brief description of your project...",
    step3_title: "What needs to happen?",
    step3_subtitle: "Describe your task as specifically as possible.",
    step3_label: "Description",
    step3_placeholder: "Describe what you want done...",
    step3_examples_label: "Or choose an example:",
    step4_title: "Rules & constraints",
    step4_subtitle: "Give the AI instructions to follow.",
    step4_custom: "Other rules (optional)",
    step4_custom_placeholder: "e.g. Don't use antipatterns...",
    step5_title: "Choose AI type",
    step5_subtitle: "Select which AI you're using.",
    step5_free_badge: "Free",
    step5_free_title: "Free AI",
    step5_free_desc: "ChatGPT, Gemini, Claude Free",
    step5_free_li1: "Short, direct prompts",
    step5_free_li2: "Focus on the core task",
    step5_free_li3: "Less context needed",
    step5_paid_badge: "Paid",
    step5_paid_title: "Paid AI",
    step5_paid_desc: "Claude Pro, GPT-4, etc.",
    step5_paid_li1: "Extended prompts with context",
    step5_paid_li2: "More detail on architecture",
    step5_paid_li3: "Better results for complex tasks",
    step5_toggle_free: "Free",
    step5_toggle_paid: "Paid",
    btn_prev: "Back",
    btn_next: "Next",
    btn_generate: "Generate my prompt",
    btn_copy: "Copy to clipboard",
    btn_download: "Download as .txt",
    btn_save: "Save",
    btn_new: "New prompt",
    btn_use: "Use",
    btn_delete: "Delete",
    copied: "Copied!",
    result_title: "Your prompt is ready!",
    saved_title: "Saved prompts",
    saved_empty: "No prompts saved yet.",
    saved_confirm_delete: "Are you sure you want to delete this prompt?",
    footer_text: "Prompt Builder — Create structured AI prompts in a few steps.",
    tech_clusters: [
      {
        name: "Full-Stack JavaScript",
        options: [
          { id: "mern", label: "MERN", desc: "MongoDB, Express, React, Node.js" },
          { id: "mean", label: "MEAN", desc: "MongoDB, Express, Angular, Node.js" },
          { id: "nextjs-vercel", label: "Next.js + Vercel", desc: "React, Next.js, Prisma, PostgreSQL, Tailwind" },
          { id: "t3", label: "T3 Stack", desc: "Next.js, TypeScript, Tailwind, tRPC, Prisma, NextAuth" },
          { id: "nuxt", label: "Nuxt.js", desc: "Vue.js, Nuxt, Nitro server" },
          { id: "sveltekit", label: "SvelteKit", desc: "Svelte, SvelteKit, Vite" }
        ]
      },
      {
        name: "Frontend",
        options: [
          { id: "react", label: "React", desc: "React + ReactDOM" },
          { id: "react-ts", label: "React + TypeScript", desc: "React with type safety" },
          { id: "vue", label: "Vue.js", desc: "Vue 3 + Composition API" },
          { id: "angular", label: "Angular", desc: "Angular + RxJS" },
          { id: "svelte", label: "Svelte", desc: "Svelte + Vite" }
        ]
      },
      {
        name: "Backend",
        options: [
          { id: "node-express", label: "Node.js + Express", desc: "Classic Express API server" },
          { id: "node-fastify", label: "Node.js + Fastify", desc: "Fast, lightweight API server" },
          { id: "nest", label: "NestJS", desc: "Node.js framework for enterprises" },
          { id: "django", label: "Django", desc: "Python web framework" },
          { id: "fastapi", label: "FastAPI", desc: "Python async API framework" },
          { id: "laravel", label: "Laravel", desc: "PHP web framework" },
          { id: "rails", label: "Ruby on Rails", desc: "Ruby web framework" },
          { id: "spring", label: "Spring Boot", desc: "Java/Kotlin enterprise framework" }
        ]
      },
      {
        name: "Databases",
        options: [
          { id: "postgresql", label: "PostgreSQL", desc: "Powerful relational database" },
          { id: "mysql", label: "MySQL", desc: "Popular relational database" },
          { id: "mongodb", label: "MongoDB", desc: "NoSQL document database" },
          { id: "sqlite", label: "SQLite", desc: "Lightweight local database" },
          { id: "redis", label: "Redis", desc: "In-memory key-value store" },
          { id: "prisma", label: "Prisma", desc: "TypeScript ORM for Node.js" }
        ]
      },
      {
        name: "Styling",
        options: [
          { id: "tailwind", label: "Tailwind CSS", desc: "Utility-first CSS framework" },
          { id: "bootstrap", label: "Bootstrap", desc: "CSS component framework" },
          { id: "mui", label: "Material UI", desc: "React component library" },
          { id: "shadcn", label: "Shadcn/UI", desc: "Reusable UI components" },
          { id: "chakra", label: "Chakra UI", desc: "Accessible React components" },
          { id: "styled-components", label: "Styled Components", desc: "CSS-in-JS solution" }
        ]
      },
      {
        name: "Infra & Deployment",
        options: [
          { id: "docker", label: "Docker", desc: "Containerization" },
          { id: "kubernetes", label: "Kubernetes", desc: "Container orchestration" },
          { id: "aws", label: "AWS", desc: "Amazon Web Services" },
          { id: "vercel", label: "Vercel", desc: "Hosting + serverless" },
          { id: "netlify", label: "Netlify", desc: "JAMstack hosting" },
          { id: "cloudflare", label: "Cloudflare", desc: "CDN + edge computing" }
        ]
      },
      {
        name: "API & Data",
        options: [
          { id: "graphql", label: "GraphQL", desc: "Flexible API query language" },
          { id: "rest", label: "REST API", desc: "Classic HTTP endpoints" },
          { id: "trpc", label: "tRPC", desc: "Type-safe APIs for TypeScript" },
          { id: "firebase", label: "Firebase", desc: "Google realtime backend" },
          { id: "supabase", label: "Supabase", desc: "Open source Firebase alternative" }
        ]
      }
    ],
    rules: [
      { id: "no_change", label: "Don't change existing code", desc: "Only touch relevant files" },
      { id: "no_external", label: "No external libraries", desc: "Use only what's already in the project" },
      { id: "code_with_explanation", label: "Respond with code + explanation", desc: "Explain first, then show code" },
      { id: "overview_first", label: "Give an overview first", desc: "Outline the plan before writing code" },
      { id: "ask_first", label: "Ask questions first", desc: "Request clarification before starting" },
      { id: "suggest_improvements", label: "Suggest improvements", desc: "Offer suggestions before implementing" }
    ],
    categories: {
      build_app: { icon: "🚀", name: "New application", desc: "Build a new application", role: "Full-Stack Architect — you build complete applications from scratch. You think about project structure, state management, data flow, and deployment." },
      website_design: { icon: "🎨", name: "Website design", desc: "Design a website", role: "Frontend Designer — you design visually appealing, responsive websites with a focus on user experience and accessibility." },
      bug_fix: { icon: "🐛", name: "Bug fix", desc: "Fix a problem", role: "Senior Debugging Specialist — you are an expert at finding and fixing software bugs. You analyze logs, stacktraces, and behavioral patterns to find the root cause." },
      new_feature: { icon: "✨", name: "New feature", desc: "Add something new", role: "Full-Stack Developer — you build new functionality with a clean, maintainable approach. You consider user experience, technical feasibility, and impact on existing code." },
      refactor: { icon: "🔧", name: "Refactor", desc: "Restructure code", role: "Software Architect — you restructure code for better readability, maintainability, and scalability. You preserve behavior but improve structure." },
      code_review: { icon: "🔍", name: "Code review", desc: "Review code quality", role: "Senior Code Reviewer — you review code for quality, security, performance, and best practices. You give constructive feedback with concrete improvements." },
      architecture: { icon: "🏗️", name: "Architecture", desc: "Design a structure", role: "Solution Architect — you design scalable, flexible software structures. You weigh trade-offs between complexity, performance, and maintainability." },
      api_design: { icon: "🔌", name: "API design", desc: "Build an endpoint", role: "API Designer — you design clean, consistent, and well-documented APIs. You consider versioning, authentication, and error handling." },
      testing: { icon: "🧪", name: "Testing", desc: "Write tests", role: "QA Engineer — you write reliable tests that ensure code quality. You think about edge cases, mocking, and test isolation." }
    },
    examples: {
      build_app: [
        "Build a task management app with React and a Node.js backend",
        "Create a simple note-taking app with localStorage storage",
        "Build a weather app that fetches data from a weather API"
      ],
      website_design: [
        "Design a modern homepage for a fitness app",
        "Create a responsive navigation menu with a mobile hamburger icon",
        "Design a checkout page with shopping cart for a webshop"
      ],
      bug_fix: [
        "Fix the crash that occurs when loading the dashboard page",
        "Fix the bug where the form doesn't reset after submission",
        "Fix the issue where API data doesn't display correctly in the list"
      ],
      new_feature: [
        "Add a search function to the product list",
        "Build a dark mode toggle for the application",
        "Implement an error notification system"
      ],
      refactor: [
        "Restructure the Header component into smaller parts",
        "Remove duplicate code between the two form components",
        "Simplify the complex conditional rendering in the Dashboard"
      ],
      code_review: [
        "Review the quality of this API service and suggest improvements",
        "Check if this code follows best practices",
        "Analyze the error handling in this file"
      ],
      architecture: [
        "Design a scalable structure for a multi-tenant application",
        "Design a folder structure for this project",
        "Design a state management approach for this React app"
      ],
      api_design: [
        "Build a REST API endpoint for user management",
        "Design an authentication flow with JWT tokens",
        "Create an API for managing orders"
      ],
      testing: [
        "Write unit tests for the validation functionality",
        "Create an integration test for the login flow",
        "Write end-to-end tests for the checkout process"
      ]
    },
    prompt_headers: {
      role: "ROLE / PERSONA",
      task: "TASK",
      context: "PROJECT CONTEXT",
      description: "DESCRIPTION",
      rules: "RULES & CONSTRAINTS",
      guidelines: "AI GUIDELINES"
    },
    guidelines: {
      think: "Think before coding — state your assumptions explicitly. Unsure? Ask.",
      simple: "Simplicity first — minimum code that solves the problem. No unnecessary abstractions.",
      surgical: "Surgical changes — only change what's necessary. Don't touch anything else.",
      goal: "Goal-driven — define success criteria. Verify before proceeding.",
      clarify: "Ask clarifying questions first if anything is unclear. Don't just start.",
      suggest: "Suggest improvements before implementing."
    },
    guidelines_paid_extra: [
      "Provide an overview of your approach before writing code.",
      "Explain why you're making certain choices.",
      "Identify potential risks and edge cases."
    ]
  },

  fr: {
    logo: "Prompt Builder",
    steps: ["Tâche", "Contexte", "Description", "Règles", "Type IA"],
    step1_title: "Que voulez-vous faire ?",
    step1_subtitle: "Choisissez une catégorie pour commencer.",
    step2_title: "Contexte du projet",
    step2_subtitle: "Parlez-nous de votre projet.",
    step2_tech: "Stack technique",
    step2_tech_placeholder: "ex. React, TypeScript, Tailwind CSS",
    step2_tech_example: "Exemple : React, TypeScript, Node.js, PostgreSQL",
    step2_desc: "Description du projet (optionnel)",
    step2_desc_placeholder: "Brève description de votre projet...",
    step3_title: "Que doit-il se passer ?",
    step3_subtitle: "Décrivez votre tâche le plus concrètement possible.",
    step3_label: "Description",
    step3_placeholder: "Décrivez ce que vous voulez faire...",
    step3_examples_label: "Ou choisissez un exemple :",
    step4_title: "Règles et contraintes",
    step4_subtitle: "Donnez des instructions à l'IA.",
    step4_custom: "Autres règles (optionnel)",
    step4_custom_placeholder: "ex. N'utilisez pas d'antipatterns...",
    step5_title: "Choisir le type d'IA",
    step5_subtitle: "Sélectionnez l'IA que vous utilisez.",
    step5_free_badge: "Gratuit",
    step5_free_title: "IA gratuite",
    step5_free_desc: "ChatGPT, Gemini, Claude Free",
    step5_free_li1: "Prompts courts et directs",
    step5_free_li2: "Focus sur le cœur de la tâche",
    step5_free_li3: "Moins de contexte nécessaire",
    step5_paid_badge: "Payant",
    step5_paid_title: "IA payante",
    step5_paid_desc: "Claude Pro, GPT-4, etc.",
    step5_paid_li1: "Prompts étendus avec contexte",
    step5_paid_li2: "Plus de détails sur l'architecture",
    step5_paid_li3: "Meilleurs résultats pour les tâches complexes",
    step5_toggle_free: "Gratuit",
    step5_toggle_paid: "Payant",
    btn_prev: "Précédent",
    btn_next: "Suivant",
    btn_generate: "Générer mon prompt",
    btn_copy: "Copier dans le presse-papiers",
    btn_download: "Télécharger en .txt",
    btn_save: "Enregistrer",
    btn_new: "Nouveau prompt",
    btn_use: "Utiliser",
    btn_delete: "Supprimer",
    copied: "Copié !",
    result_title: "Votre prompt est prêt !",
    saved_title: "Prompts enregistrés",
    saved_empty: "Aucun prompt enregistré.",
    saved_confirm_delete: "Êtes-vous sûr de vouloir supprimer ce prompt ?",
    footer_text: "Prompt Builder — Créez des prompts IA structurés en quelques étapes.",
    tech_clusters: [
      {
        name: "Full-Stack JavaScript",
        options: [
          { id: "mern", label: "MERN", desc: "MongoDB, Express, React, Node.js" },
          { id: "mean", label: "MEAN", desc: "MongoDB, Express, Angular, Node.js" },
          { id: "nextjs-vercel", label: "Next.js + Vercel", desc: "React, Next.js, Prisma, PostgreSQL, Tailwind" },
          { id: "t3", label: "T3 Stack", desc: "Next.js, TypeScript, Tailwind, tRPC, Prisma, NextAuth" },
          { id: "nuxt", label: "Nuxt.js", desc: "Vue.js, Nuxt, serveur Nitro" },
          { id: "sveltekit", label: "SvelteKit", desc: "Svelte, SvelteKit, Vite" }
        ]
      },
      {
        name: "Frontend",
        options: [
          { id: "react", label: "React", desc: "React + ReactDOM" },
          { id: "react-ts", label: "React + TypeScript", desc: "React avec sécurité de types" },
          { id: "vue", label: "Vue.js", desc: "Vue 3 + Composition API" },
          { id: "angular", label: "Angular", desc: "Angular + RxJS" },
          { id: "svelte", label: "Svelte", desc: "Svelte + Vite" }
        ]
      },
      {
        name: "Backend",
        options: [
          { id: "node-express", label: "Node.js + Express", desc: "Serveur API Express classique" },
          { id: "node-fastify", label: "Node.js + Fastify", desc: "Serveur API rapide et léger" },
          { id: "nest", label: "NestJS", desc: "Framework Node.js pour entreprises" },
          { id: "django", label: "Django", desc: "Framework web Python" },
          { id: "fastapi", label: "FastAPI", desc: "Framework API async Python" },
          { id: "laravel", label: "Laravel", desc: "Framework web PHP" },
          { id: "rails", label: "Ruby on Rails", desc: "Framework web Ruby" },
          { id: "spring", label: "Spring Boot", desc: "Framework enterprise Java/Kotlin" }
        ]
      },
      {
        name: "Databases",
        options: [
          { id: "postgresql", label: "PostgreSQL", desc: "Base de données relationnelle puissante" },
          { id: "mysql", label: "MySQL", desc: "Base de données relationnelle populaire" },
          { id: "mongodb", label: "MongoDB", desc: "Base de données NoSQL documentaire" },
          { id: "sqlite", label: "SQLite", desc: "Base de données légère et locale" },
          { id: "redis", label: "Redis", desc: "Magasin clé-valeur en mémoire" },
          { id: "prisma", label: "Prisma", desc: "ORM TypeScript pour Node.js" }
        ]
      },
      {
        name: "Styling",
        options: [
          { id: "tailwind", label: "Tailwind CSS", desc: "Framework CSS utility-first" },
          { id: "bootstrap", label: "Bootstrap", desc: "Framework CSS de composants" },
          { id: "mui", label: "Material UI", desc: "Bibliothèque de composants React" },
          { id: "shadcn", label: "Shadcn/UI", desc: "Composants UI réutilisables" },
          { id: "chakra", label: "Chakra UI", desc: "Composants React accessibles" },
          { id: "styled-components", label: "Styled Components", desc: "Solution CSS-in-JS" }
        ]
      },
      {
        name: "Infra & Déploiement",
        options: [
          { id: "docker", label: "Docker", desc: "Conteneurisation" },
          { id: "kubernetes", label: "Kubernetes", desc: "Orchestration de conteneurs" },
          { id: "aws", label: "AWS", desc: "Amazon Web Services" },
          { id: "vercel", label: "Vercel", desc: "Hébergement + serverless" },
          { id: "netlify", label: "Netlify", desc: "Hébergement JAMstack" },
          { id: "cloudflare", label: "Cloudflare", desc: "CDN + edge computing" }
        ]
      },
      {
        name: "API & Données",
        options: [
          { id: "graphql", label: "GraphQL", desc: "Langage de requête API flexible" },
          { id: "rest", label: "REST API", desc: "Endpoints HTTP classiques" },
          { id: "trpc", label: "tRPC", desc: "APIs type-safe pour TypeScript" },
          { id: "firebase", label: "Firebase", desc: "Backend temps réel Google" },
          { id: "supabase", label: "Supabase", desc: "Alternative open source à Firebase" }
        ]
      }
    ],
    rules: [
      { id: "no_change", label: "Ne modifiez pas le code existant", desc: "Ne touchez qu'aux fichiers pertinents" },
      { id: "no_external", label: "Pas de bibliothèques externes", desc: "Utilisez uniquement ce qui existe déjà" },
      { id: "code_with_explanation", label: "Répondre avec code + explication", desc: "Expliquez d'abord, puis montrez le code" },
      { id: "overview_first", label: "Donnez d'abord un aperçu", desc: "Décrivez le plan avant d'écrire le code" },
      { id: "ask_first", label: "Posez des questions d'abord", desc: "Demandez des clarifications avant de commencer" },
      { id: "suggest_improvements", label: "Suggérez des améliorations", desc: "Proposez des améliorations avant d'implémenter" }
    ],
    categories: {
      build_app: { icon: "🚀", name: "Nouvelle application", desc: "Construire une nouvelle application", role: "Architecte Full-Stack — vous construisez des applications complètes de zéro. Vous pensez à la structure du projet, à la gestion de l'état, au flux de données et au déploiement." },
      website_design: { icon: "🎨", name: "Design site web", desc: "Concevoir un site web", role: "Designer Frontend — vous concevez des sites web visuellement attrayants et responsive avec un focus sur l'expérience utilisateur et l'accessibilité." },
      bug_fix: { icon: "🐛", name: "Bug fix", desc: "Résoudre un problème", role: "Spécialiste Senior de Débogage — vous êtes un expert dans la recherche et la résolution de bugs logiciels. Vous analysez les logs, les stacktraces et les comportements pour trouver la cause racine." },
      new_feature: { icon: "✨", name: "Nouvelle fonctionnalité", desc: "Ajouter quelque chose de nouveau", role: "Développeur Full-Stack — vous construisez de nouvelles fonctionnalités avec une approche propre et maintenable. Vous pensez à l'expérience utilisateur, à la faisabilité technique et à l'impact sur le code existant." },
      refactor: { icon: "🔧", name: "Refactor", desc: "Restructurer le code", role: "Architecte Logiciel — vous restructurez le code pour une meilleure lisibilité, maintenabilité et évolutivité. Vous préservez le comportement mais améliorez la structure." },
      code_review: { icon: "🔍", name: "Revue de code", desc: "Évaluer la qualité du code", role: "Relecteur de Code Senior — vous évaluez le code pour la qualité, la sécurité, la performance et les meilleures pratiques. Vous donnez des retours constructifs avec des améliorations concrètes." },
      architecture: { icon: "🏗️", name: "Architecture", desc: "Concevoir une structure", role: "Architecte Solution — vous concevez des structures logicielles évolutives et flexibles. Vous pesez les compromis entre complexité, performance et maintenabilité." },
      api_design: { icon: "🔌", name: "Design API", desc: "Construire un endpoint", role: "Concepteur d'API — vous concevez des API propres, cohérentes et bien documentées. Vous pensez au versionnement, à l'authentification et à la gestion des erreurs." },
      testing: { icon: "🧪", name: "Tests", desc: "Écrire des tests", role: "Ingénieur QA — vous écrivez des tests fiables qui garantissent la qualité du code. Vous pensez aux cas limites, au mock et à l'isolation des tests." }
    },
    examples: {
      build_app: [
        "Construisez une application de gestion de tâches avec React et un backend Node.js",
        "Créez une application de prise de notes simple avec stockage localStorage",
        "Construisez une application météo qui récupère les données d'une API météo"
      ],
      website_design: [
        "Concevez une page d'accueil moderne pour une application de fitness",
        "Créez un menu de navigation responsive avec un icône hamburger mobile",
        "Concevez une page de commande avec panier pour une boutique en ligne"
      ],
      bug_fix: [
        "Corrigez le crash qui survient lors du chargement de la page tableau de bord",
        "Corrigez le bug où le formulaire ne se réinitialise pas après soumission",
        "Corrigez le problème où les données API ne s'affichent pas correctement"
      ],
      new_feature: [
        "Ajoutez une fonction de recherche à la liste des produits",
        "Créez un bouton de mode sombre pour l'application",
        "Implémentez un système de notification d'erreurs"
      ],
      refactor: [
        "Restructurez le composant Header en parties plus petites",
        "Supprimez le code dupliqué entre les deux composants de formulaire",
        "Simplifiez le rendu conditionnel complexe dans le Dashboard"
      ],
      code_review: [
        "Évaluez la qualité de ce service API et suggérez des améliorations",
        "Vérifiez si ce code suit les meilleures pratiques",
        "Analysez la gestion des erreurs dans ce fichier"
      ],
      architecture: [
        "Concevez une structure évolutive pour une application multi-tenant",
        "Concevez une structure de dossiers pour ce projet",
        "Concevez une approche de gestion d'état pour cette app React"
      ],
      api_design: [
        "Construisez un endpoint REST API pour la gestion des utilisateurs",
        "Concevez un flux d'authentification avec JWT",
        "Créez une API pour la gestion des commandes"
      ],
      testing: [
        "Écrivez des tests unitaires pour la fonctionnalité de validation",
        "Créez un test d'intégration pour le flux de connexion",
        "Écrivez des tests end-to-end pour le processus de checkout"
      ]
    },
    prompt_headers: {
      role: "RÔLE / PERSONA",
      task: "TÂCHE",
      context: "CONTEXTE DU PROJET",
      description: "DESCRIPTION",
      rules: "RÈGLES ET CONTRAINTES",
      guidelines: "DIRECTIVES POUR L'IA"
    },
    guidelines: {
      think: "Réfléchissez avant de coder — décrivez vos hypothèses explicitement. Incertain ? Demandez.",
      simple: "La simplicité d'abord — code minimum qui résout le problème. Pas d'abstractions inutiles.",
      surgical: "Modifications chirurgicales — ne changez que ce qui est nécessaire. Ne touchez à rien d'autre.",
      goal: "Orienté objectifs — définissez les critères de succès. Vérifiez avant de continuer.",
      clarify: "Posez des questions de clarification d'abord si quelque chose n'est pas clair. Ne commencez pas sans demander.",
      suggest: "Suggérez des améliorations avant d'implémenter."
    },
    guidelines_paid_extra: [
      "Donnez un aperçu de votre approche avant d'écrire le code.",
      "Expliquez pourquoi vous faites certains choix.",
      "Identifiez les risques potentiels et les cas limites."
    ]
  },

  de: {
    logo: "Prompt Builder",
    steps: ["Aufgabe", "Kontext", "Beschreibung", "Regeln", "KI-Typ"],
    step1_title: "Was möchten Sie tun?",
    step1_subtitle: "Wählen Sie eine Kategorie, um zu beginnen.",
    step2_title: "Projektkontext",
    step2_subtitle: "Erzählen Sie uns von Ihrem Projekt.",
    step2_tech: "Tech-Stack",
    step2_tech_placeholder: "z.B. React, TypeScript, Tailwind CSS",
    step2_tech_example: "Beispiel: React, TypeScript, Node.js, PostgreSQL",
    step2_desc: "Projektbeschreibung (optional)",
    step2_desc_placeholder: "Kurze Beschreibung Ihres Projekts...",
    step3_title: "Was soll passieren?",
    step3_subtitle: "Beschreiben Sie Ihre Aufgabe so konkret wie möglich.",
    step3_label: "Beschreibung",
    step3_placeholder: "Beschreiben Sie, was getan werden soll...",
    step3_examples_label: "Oder wählen Sie ein Beispiel:",
    step4_title: "Regeln & Einschränkungen",
    step4_subtitle: "Geben Sie der KI Anweisungen mit.",
    step4_custom: "Andere Regeln (optional)",
    step4_custom_placeholder: "z.B. Keine Antipatterns verwenden...",
    step5_title: "KI-Typ wählen",
    step5_subtitle: "Wählen Sie, welche KI Sie verwenden.",
    step5_free_badge: "Kostenlos",
    step5_free_title: "Kostenlose KI",
    step5_free_desc: "ChatGPT, Gemini, Claude Free",
    step5_free_li1: "Kurze, direkte Prompts",
    step5_free_li2: "Fokus auf den Kernteil der Aufgabe",
    step5_free_li3: "Weniger Kontext nötig",
    step5_paid_badge: "Bezahlt",
    step5_paid_title: "Bezahlte KI",
    step5_paid_desc: "Claude Pro, GPT-4, etc.",
    step5_paid_li1: "Erweiterte Prompts mit Kontext",
    step5_paid_li2: "Mehr Details zur Architektur",
    step5_paid_li3: "Bessere Ergebnisse bei komplexen Aufgaben",
    step5_toggle_free: "Kostenlos",
    step5_toggle_paid: "Bezahlt",
    btn_prev: "Zurück",
    btn_next: "Weiter",
    btn_generate: "Prompt generieren",
    btn_copy: "In die Zwischenablage kopieren",
    btn_download: "Als .txt herunterladen",
    btn_save: "Speichern",
    btn_new: "Neuer Prompt",
    btn_use: "Verwenden",
    btn_delete: "Löschen",
    copied: "Kopiert!",
    result_title: "Ihr Prompt ist fertig!",
    saved_title: "Gespeicherte Prompts",
    saved_empty: "Noch keine Prompts gespeichert.",
    saved_confirm_delete: "Sind Sie sicher, dass Sie diesen Prompt löschen möchten?",
    footer_text: "Prompt Builder — Erstellen Sie strukturierte KI-Prompts in wenigen Schritten.",
    tech_clusters: [
      {
        name: "Full-Stack JavaScript",
        options: [
          { id: "mern", label: "MERN", desc: "MongoDB, Express, React, Node.js" },
          { id: "mean", label: "MEAN", desc: "MongoDB, Express, Angular, Node.js" },
          { id: "nextjs-vercel", label: "Next.js + Vercel", desc: "React, Next.js, Prisma, PostgreSQL, Tailwind" },
          { id: "t3", label: "T3 Stack", desc: "Next.js, TypeScript, Tailwind, tRPC, Prisma, NextAuth" },
          { id: "nuxt", label: "Nuxt.js", desc: "Vue.js, Nuxt, Nitro Server" },
          { id: "sveltekit", label: "SvelteKit", desc: "Svelte, SvelteKit, Vite" }
        ]
      },
      {
        name: "Frontend",
        options: [
          { id: "react", label: "React", desc: "React + ReactDOM" },
          { id: "react-ts", label: "React + TypeScript", desc: "React mit Typsicherheit" },
          { id: "vue", label: "Vue.js", desc: "Vue 3 + Composition API" },
          { id: "angular", label: "Angular", desc: "Angular + RxJS" },
          { id: "svelte", label: "Svelte", desc: "Svelte + Vite" }
        ]
      },
      {
        name: "Backend",
        options: [
          { id: "node-express", label: "Node.js + Express", desc: "Klassischer Express API Server" },
          { id: "node-fastify", label: "Node.js + Fastify", desc: "Schneller, leichtgewichtiger API Server" },
          { id: "nest", label: "NestJS", desc: "Node.js Framework für Unternehmen" },
          { id: "django", label: "Django", desc: "Python Web Framework" },
          { id: "fastapi", label: "FastAPI", desc: "Python async API Framework" },
          { id: "laravel", label: "Laravel", desc: "PHP Web Framework" },
          { id: "rails", label: "Ruby on Rails", desc: "Ruby Web Framework" },
          { id: "spring", label: "Spring Boot", desc: "Java/Kotlin Enterprise Framework" }
        ]
      },
      {
        name: "Datenbanken",
        options: [
          { id: "postgresql", label: "PostgreSQL", desc: "Leistungsstarkes relationales System" },
          { id: "mysql", label: "MySQL", desc: "Beliebtes relationales System" },
          { id: "mongodb", label: "MongoDB", desc: "NoSQL Dokumentendatenbank" },
          { id: "sqlite", label: "SQLite", desc: "Leichtgewichtige lokale Datenbank" },
          { id: "redis", label: "Redis", desc: "In-Memory Key-Value Store" },
          { id: "prisma", label: "Prisma", desc: "TypeScript ORM für Node.js" }
        ]
      },
      {
        name: "Styling",
        options: [
          { id: "tailwind", label: "Tailwind CSS", desc: "Utility-first CSS Framework" },
          { id: "bootstrap", label: "Bootstrap", desc: "CSS Komponenten-Framework" },
          { id: "mui", label: "Material UI", desc: "React Komponentenbibliothek" },
          { id: "shadcn", label: "Shadcn/UI", desc: "Wiederverwendbare UI Komponenten" },
          { id: "chakra", label: "Chakra UI", desc: "Barrierefreie React Komponenten" },
          { id: "styled-components", label: "Styled Components", desc: "CSS-in-JS Lösung" }
        ]
      },
      {
        name: "Infra & Deployment",
        options: [
          { id: "docker", label: "Docker", desc: "Containerisierung" },
          { id: "kubernetes", label: "Kubernetes", desc: "Container-Orchestrierung" },
          { id: "aws", label: "AWS", desc: "Amazon Web Services" },
          { id: "vercel", label: "Vercel", desc: "Hosting + serverless" },
          { id: "netlify", label: "Netlify", desc: "JAMstack Hosting" },
          { id: "cloudflare", label: "Cloudflare", desc: "CDN + Edge Computing" }
        ]
      },
      {
        name: "API & Daten",
        options: [
          { id: "graphql", label: "GraphQL", desc: "Flexibles API-Anfragesprache" },
          { id: "rest", label: "REST API", desc: "Klassische HTTP-Endpunkte" },
          { id: "trpc", label: "tRPC", desc: "Typsichere APIs für TypeScript" },
          { id: "firebase", label: "Firebase", desc: "Google Echtzeit-Backend" },
          { id: "supabase", label: "Supabase", desc: "Open Source Firebase Alternative" }
        ]
      }
    ],
    rules: [
      { id: "no_change", label: "Bestehenden Code nicht ändern", desc: "Nur relevante Dateien bearbeiten" },
      { id: "no_external", label: "Keine externen Bibliotheken", desc: "Nur vorhandene Tools verwenden" },
      { id: "code_with_explanation", label: "Mit Code + Erklärung antworten", desc: "Zuerst erklären, dann Code zeigen" },
      { id: "overview_first", label: "Zuerst einen Überblick geben", desc: "Plan skizzieren, bevor Code geschrieben wird" },
      { id: "ask_first", label: "Zuerst Fragen stellen", desc: "Um Klarheit bitten, bevor es losgeht" },
      { id: "suggest_improvements", label: "Verbesserungen vorschlagen", desc: "Vorschläge machen, bevor implementiert wird" }
    ],
    categories: {
      build_app: { icon: "🚀", name: "Neue Anwendung", desc: "Neue Anwendung erstellen", role: "Full-Stack-Architekt — Sie bauen komplette Anwendungen von Grund auf. Sie denken über Projektstruktur, State-Management, Datenfluss und Deployment nach." },
      website_design: { icon: "🎨", name: "Website-Design", desc: "Website entwerfen", role: "Frontend-Designer — Sie entwerfen visuell ansprechende, responsive Websites mit Fokus auf Benutzererfahrung und Barrierefreiheit." },
      bug_fix: { icon: "🐛", name: "Bug fix", desc: "Problem lösen", role: "Senior Debugging-Spezialist — Sie sind ein Experte für das Finden und Beheben von Softwarefehlern. Sie analysieren Logs, Stacktraces und Verhaltensmuster, um die Ursache zu finden." },
      new_feature: { icon: "✨", name: "Neues Feature", desc: "Etwas Neues hinzufügen", role: "Full-Stack-Entwickler — Sie bauen neue Funktionen mit sauberem, wartbarem Ansatz. Sie denken über Benutzererfahrung, technische Machbarkeit und Auswirkungen auf vorhandenen Code nach." },
      refactor: { icon: "🔧", name: "Refactor", desc: "Code umstrukturieren", role: "Software-Architekt — Sie restrukturieren Code für bessere Lesbarkeit, Wartbarkeit und Skalierbarkeit. Sie erhalten Verhalten bei, verbessern aber die Struktur." },
      code_review: { icon: "🔍", name: "Code-Review", desc: "Code-Qualität prüfen", role: "Senior Code-Reviewer — Sie überprüfen Code auf Qualität, Sicherheit, Performance und Best Practices. Sie geben konstruktives Feedback mit konkreten Verbesserungen." },
      architecture: { icon: "🏗️", name: "Architektur", desc: "Struktur entwerfen", role: "Lösungsarchitekt — Sie entwerfen skalierbare, flexible Softwarestrukturen. Sie wägen Abwägungen zwischen Komplexität, Performance und Wartbarkeit ab." },
      api_design: { icon: "🔌", name: "API-Design", desc: "Endpoint erstellen", role: "API-Designer — Sie entwerfen saubere, konsistente und gut dokumentierte APIs. Sie denken über Versionierung, Authentifizierung und Fehlerbehandlung nach." },
      testing: { icon: "🧪", name: "Testing", desc: "Tests schreiben", role: "QA-Ingenieur — Sie schreiben zuverlässige Tests, die die Code-Qualität sichern. Sie denken über Edge Cases, Mocking und Testisolierung nach." }
    },
    examples: {
      build_app: [
        "Erstellen Sie eine Aufgabenverwaltungs-App mit React und einem Node.js-Backend",
        "Erstellen Sie eine einfache Notiz-App mit localStorage-Speicher",
        "Erstellen Sie eine Wetter-App, die Daten von einer Wetter-API abruft"
      ],
      website_design: [
        "Entwerfen Sie eine moderne Startseite für eine Fitness-App",
        "Erstellen Sie ein responsives Navigationsmenü mit einem mobilen Hamburger-Symbol",
        "Entwerfen Sie eine Bestellseite mit Warenkorb für einen Online-Shop"
      ],
      bug_fix: [
        "Beheben Sie den Absturz beim Laden der Dashboard-Seite",
        "Beheben Sie den Bug, bei dem das Formular nach dem Absenden nicht zurückgesetzt wird",
        "Beheben Sie das Problem, dass API-Daten nicht korrekt in der Liste angezeigt werden"
      ],
      new_feature: [
        "Fügen Sie eine Suchfunktion zur Produktliste hinzu",
        "Erstellen Sie einen Dark-Mode-Button für die Anwendung",
        "Implementieren Sie ein Fehlernachrichtensystem"
      ],
      refactor: [
        "Strukturieren Sie die Header-Komponente in kleinere Teile um",
        "Entfernen Sie duplizierten Code zwischen den beiden Formularkomponenten",
        "Vereinfachen Sie die komplexe bedingte Darstellung im Dashboard"
      ],
      code_review: [
        "Bewerten Sie die Qualität dieses API-Services und schlagen Sie Verbesserungen vor",
        "Prüfen Sie, ob dieser Code Best Practices folgt",
        "Analysieren Sie die Fehlerbehandlung in dieser Datei"
      ],
      architecture: [
        "Entwerfen Sie eine skalierbare Struktur für eine Multi-Tenant-Anwendung",
        "Entwerfen Sie eine Ordnerstruktur für dieses Projekt",
        "Entwerfen Sie einen State-Management-Ansatz für diese React-App"
      ],
      api_design: [
        "Erstellen Sie einen REST-API-Endpoint für die Benutzerverwaltung",
        "Entwerfen Sie einen Authentifizierungsablauf mit JWT-Token",
        "Erstellen Sie eine API zur Bestellverwaltung"
      ],
      testing: [
        "Schreiben Sie Unit-Tests für die Validierungsfunktionalität",
        "Erstellen Sie einen Integrationstest für den Login-Ablauf",
        "Schreiben Sie End-to-End-Tests für den Checkout-Prozess"
      ]
    },
    prompt_headers: {
      role: "ROLLE / PERSONA",
      task: "AUFGABE",
      context: "PROJEKTKONTEXT",
      description: "BESCHREIBUNG",
      rules: "REGELN & EINSCHRÄNKUNGEN",
      guidelines: "RICHTLINIEN FÜR DIE KI"
    },
    guidelines: {
      think: "Denken Sie vor dem Codieren — beschreiben Sie Ihre Annahmen explizit. Unsicher? Fragen Sie.",
      simple: "Einfachheit zuerst — Mindestcode, der das Problem löst. Keine unnötigen Abstraktionen.",
      surgical: "Chirurgische Änderungen — ändern Sie nur, was nötig ist. Berühren Sie nichts anderes.",
      goal: "Zielgerichtet — definieren Sie Erfolgskriterien. Überprüfen Sie, bevor Sie fortfahren.",
      clarify: "Stellen Sie Klärungsfragen, wenn etwas unklar ist. Fangen Sie nicht einfach an.",
      suggest: "Schlagen Sie Verbesserungen vor, bevor Sie implementieren."
    },
    guidelines_paid_extra: [
      "Geben Sie einen Überblick über Ihren Ansatz, bevor Sie Code schreiben.",
      "Erklären Sie, warum Sie bestimmte Entscheidungen treffen.",
      "Identifizieren Sie potenzielle Risiken und Edge Cases."
    ]
  },

  es: {
    logo: "Prompt Builder",
    steps: ["Tarea", "Contexto", "Descripción", "Reglas", "Tipo IA"],
    step1_title: "¿Qué quieres hacer?",
    step1_subtitle: "Elige una categoría para comenzar.",
    step2_title: "Contexto del proyecto",
    step2_subtitle: "Cuéntanos sobre tu proyecto.",
    step2_tech: "Stack tecnológico",
    step2_tech_placeholder: "ej. React, TypeScript, Tailwind CSS",
    step2_tech_example: "Ejemplo: React, TypeScript, Node.js, PostgreSQL",
    step2_desc: "Descripción del proyecto (opcional)",
    step2_desc_placeholder: "Breve descripción de tu proyecto...",
    step3_title: "¿Qué debe suceder?",
    step3_subtitle: "Describe tu tarea lo más concretamente posible.",
    step3_label: "Descripción",
    step3_placeholder: "Describe lo que quieres que se haga...",
    step3_examples_label: "O elige un ejemplo:",
    step4_title: "Reglas y restricciones",
    step4_subtitle: "Dale instrucciones a la IA.",
    step4_custom: "Otras reglas (opcional)",
    step4_custom_placeholder: "ej. No uses antipatrones...",
    step5_title: "Elegir tipo de IA",
    step5_subtitle: "Selecciona qué IA estás usando.",
    step5_free_badge: "Gratis",
    step5_free_title: "IA gratuita",
    step5_free_desc: "ChatGPT, Gemini, Claude Free",
    step5_free_li1: "Prompts cortos y directos",
    step5_free_li2: "Enfoque en el núcleo de la tarea",
    step5_free_li3: "Menos contexto necesario",
    step5_paid_badge: "De pago",
    step5_paid_title: "IA de pago",
    step5_paid_desc: "Claude Pro, GPT-4, etc.",
    step5_paid_li1: "Prompts extendidos con contexto",
    step5_paid_li2: "Más detalles sobre arquitectura",
    step5_paid_li3: "Mejores resultados en tareas complejas",
    step5_toggle_free: "Gratis",
    step5_toggle_paid: "De pago",
    btn_prev: "Atrás",
    btn_next: "Siguiente",
    btn_generate: "Generar mi prompt",
    btn_copy: "Copiar al portapapeles",
    btn_download: "Descargar como .txt",
    btn_save: "Guardar",
    btn_new: "Nuevo prompt",
    btn_use: "Usar",
    btn_delete: "Eliminar",
    copied: "¡Copiado!",
    result_title: "¡Tu prompt está listo!",
    saved_title: "Prompts guardados",
    saved_empty: "Aún no hay prompts guardados.",
    saved_confirm_delete: "¿Estás seguro de que quieres eliminar este prompt?",
    footer_text: "Prompt Builder — Crea prompts de IA estructurados en unos pasos.",
    tech_clusters: [
      {
        name: "Full-Stack JavaScript",
        options: [
          { id: "mern", label: "MERN", desc: "MongoDB, Express, React, Node.js" },
          { id: "mean", label: "MEAN", desc: "MongoDB, Express, Angular, Node.js" },
          { id: "nextjs-vercel", label: "Next.js + Vercel", desc: "React, Next.js, Prisma, PostgreSQL, Tailwind" },
          { id: "t3", label: "T3 Stack", desc: "Next.js, TypeScript, Tailwind, tRPC, Prisma, NextAuth" },
          { id: "nuxt", label: "Nuxt.js", desc: "Vue.js, Nuxt, servidor Nitro" },
          { id: "sveltekit", label: "SvelteKit", desc: "Svelte, SvelteKit, Vite" }
        ]
      },
      {
        name: "Frontend",
        options: [
          { id: "react", label: "React", desc: "React + ReactDOM" },
          { id: "react-ts", label: "React + TypeScript", desc: "React con seguridad de tipos" },
          { id: "vue", label: "Vue.js", desc: "Vue 3 + Composition API" },
          { id: "angular", label: "Angular", desc: "Angular + RxJS" },
          { id: "svelte", label: "Svelte", desc: "Svelte + Vite" }
        ]
      },
      {
        name: "Backend",
        options: [
          { id: "node-express", label: "Node.js + Express", desc: "Servidor API Express clásico" },
          { id: "node-fastify", label: "Node.js + Fastify", desc: "Servidor API rápido y ligero" },
          { id: "nest", label: "NestJS", desc: "Framework Node.js para empresas" },
          { id: "django", label: "Django", desc: "Framework web Python" },
          { id: "fastapi", label: "FastAPI", desc: "Framework API async Python" },
          { id: "laravel", label: "Laravel", desc: "Framework web PHP" },
          { id: "rails", label: "Ruby on Rails", desc: "Framework web Ruby" },
          { id: "spring", label: "Spring Boot", desc: "Framework enterprise Java/Kotlin" }
        ]
      },
      {
        name: "Bases de datos",
        options: [
          { id: "postgresql", label: "PostgreSQL", desc: "Base de datos relacional potente" },
          { id: "mysql", label: "MySQL", desc: "Base de datos relacional popular" },
          { id: "mongodb", label: "MongoDB", desc: "Base de datos NoSQL documental" },
          { id: "sqlite", label: "SQLite", desc: "Base de datos ligera y local" },
          { id: "redis", label: "Redis", desc: "Almacén clave-valor en memoria" },
          { id: "prisma", label: "Prisma", desc: "ORM TypeScript para Node.js" }
        ]
      },
      {
        name: "Estilos",
        options: [
          { id: "tailwind", label: "Tailwind CSS", desc: "Framework CSS utility-first" },
          { id: "bootstrap", label: "Bootstrap", desc: "Framework de componentes CSS" },
          { id: "mui", label: "Material UI", desc: "Biblioteca de componentes React" },
          { id: "shadcn", label: "Shadcn/UI", desc: "Componentes UI reutilizables" },
          { id: "chakra", label: "Chakra UI", desc: "Componentes React accesibles" },
          { id: "styled-components", label: "Styled Components", desc: "Solución CSS-in-JS" }
        ]
      },
      {
        name: "Infra y Despliegue",
        options: [
          { id: "docker", label: "Docker", desc: "Contenedorización" },
          { id: "kubernetes", label: "Kubernetes", desc: "Orquestación de contenedores" },
          { id: "aws", label: "AWS", desc: "Amazon Web Services" },
          { id: "vercel", label: "Vercel", desc: "Hosting + serverless" },
          { id: "netlify", label: "Netlify", desc: "Hosting JAMstack" },
          { id: "cloudflare", label: "Cloudflare", desc: "CDN + edge computing" }
        ]
      },
      {
        name: "API y Datos",
        options: [
          { id: "graphql", label: "GraphQL", desc: "Lenguaje de consulta API flexible" },
          { id: "rest", label: "REST API", desc: "Endpoints HTTP clásicos" },
          { id: "trpc", label: "tRPC", desc: "APIs type-safe para TypeScript" },
          { id: "firebase", label: "Firebase", desc: "Backend en tiempo real de Google" },
          { id: "supabase", label: "Supabase", desc: "Alternativa open source a Firebase" }
        ]
      }
    ],
    rules: [
      { id: "no_change", label: "No cambiar código existente", desc: "Solo tocar archivos relevantes" },
      { id: "no_external", label: "Sin bibliotecas externas", desc: "Usar solo lo que ya existe en el proyecto" },
      { id: "code_with_explanation", label: "Responder con código + explicación", desc: "Explicar primero, luego mostrar código" },
      { id: "overview_first", label: "Dar un resumen primero", desc: "Esbozar el plan antes de escribir código" },
      { id: "ask_first", label: "Hacer preguntas primero", desc: "Pedir aclaraciones antes de empezar" },
      { id: "suggest_improvements", label: "Sugerir mejoras", desc: "Ofrecer sugerencias antes de implementar" }
    ],
    categories: {
      build_app: { icon: "🚀", name: "Nueva aplicación", desc: "Construir una nueva aplicación", role: "Arquitecto Full-Stack — construyes aplicaciones completas desde cero. Piensas en estructura del proyecto, gestión de estado, flujo de datos y despliegue." },
      website_design: { icon: "🎨", name: "Diseño web", desc: "Diseñar un sitio web", role: "Diseñador Frontend — diseñas sitios web visualmente atractivos y responsive con enfoque en experiencia del usuario y accesibilidad." },
      bug_fix: { icon: "🐛", name: "Bug fix", desc: "Resolver un problema", role: "Especialista Senior en Depuración — eres un experto en encontrar y resolver errores de software. Analizas logs, stacktraces y patrones de comportamiento para encontrar la causa raíz." },
      new_feature: { icon: "✨", name: "Nueva funcionalidad", desc: "Agregar algo nuevo", role: "Desarrollador Full-Stack — construyes nuevas funcionalidades con un enfoque limpio y mantenible. Piensas en la experiencia del usuario, la viabilidad técnica y el impacto en el código existente." },
      refactor: { icon: "🔧", name: "Refactor", desc: "Restructurar código", role: "Arquitecto de Software — reestructuras código para mejor legibilidad, mantenibilidad y escalabilidad. Preservas el comportamiento pero mejoras la estructura." },
      code_review: { icon: "🔍", name: "Revisión de código", desc: "Evaluar calidad del código", role: "Revisor de Código Senior — revisas código por calidad, seguridad, rendimiento y mejores prácticas. Das retroalimentación constructiva con mejoras concretas." },
      architecture: { icon: "🏗️", name: "Arquitectura", desc: "Diseñar una estructura", role: "Arquitecto de Soluciones — diseñas estructuras de software escalables y flexibles. Evalúas compromisos entre complejidad, rendimiento y mantenibilidad." },
      api_design: { icon: "🔌", name: "Diseño de API", desc: "Construir un endpoint", role: "Diseñador de API — diseñas APIs limpias, consistentes y bien documentadas. Piensas en versionado, autenticación y manejo de errores." },
      testing: { icon: "🧪", name: "Testing", desc: "Escribir tests", role: "Ingeniero QA — escribes tests confiables que garantizan la calidad del código. Piensas en casos extremos, mocking y aislamiento de tests." }
    },
    examples: {
      build_app: [
        "Construye una aplicación de gestión de tareas con React y un backend Node.js",
        "Crea una aplicación de notas simple con almacenamiento localStorage",
        "Construye una aplicación del tiempo que obtenga datos de una API meteorológica"
      ],
      website_design: [
        "Diseña una página de inicio moderna para una aplicación de fitness",
        "Crea un menú de navegación responsive con un icono de hamburguesa móvil",
        "Diseña una página de pedido con carrito de compras para una tienda online"
      ],
      bug_fix: [
        "Corrige el crash que ocurre al cargar la página del dashboard",
        "Corrige el bug donde el formulario no se reinicia después del envío",
        "Corrige el problema donde los datos de la API no se muestran correctamente"
      ],
      new_feature: [
        "Agrega una función de búsqueda a la lista de productos",
        "Crea un botón de modo oscuro para la aplicación",
        "Implementa un sistema de notificaciones de errores"
      ],
      refactor: [
        "Restructura el componente Header en partes más pequeñas",
        "Elimina código duplicado entre los dos componentes de formulario",
        "Simplifica el renderizado condicional complejo en el Dashboard"
      ],
      code_review: [
        "Evalúa la calidad de este servicio de API y sugiere mejoras",
        "Verifica si este código sigue las mejores prácticas",
        "Analiza el manejo de errores en este archivo"
      ],
      architecture: [
        "Diseña una estructura escalable para una aplicación multi-tenant",
        "Diseña una estructura de carpetas para este proyecto",
        "Diseña un enfoque de gestión de estado para esta app React"
      ],
      api_design: [
        "Construye un endpoint REST API para gestión de usuarios",
        "Diseña un flujo de autenticación con tokens JWT",
        "Crea una API para gestionar pedidos"
      ],
      testing: [
        "Escribe tests unitarios para la funcionalidad de validación",
        "Crea un test de integración para el flujo de login",
        "Escribe tests end-to-end para el proceso de checkout"
      ]
    },
    prompt_headers: {
      role: "ROL / PERSONA",
      task: "TAREA",
      context: "CONTEXTO DEL PROYECTO",
      description: "DESCRIPCIÓN",
      rules: "REGLAS Y RESTRICCIONES",
      guidelines: "DIRECTRICES PARA LA IA"
    },
    guidelines: {
      think: "Piensa antes de codificar — describe tus suposiciones explícitamente. ¿No estás seguro? Pregunta.",
      simple: "Simplicidad primero — código mínimo que resuelve el problema. Sin abstracciones innecesarias.",
      surgical: "Cambios quirúrgicos — solo cambia lo necesario. No toques nada más.",
      goal: "Orientado a objetivos — define criterios de éxito. Verifica antes de continuar.",
      clarify: "Haz preguntas de clarificación primero si algo no está claro. No empieces directamente.",
      suggest: "Sugiere mejoras antes de implementar."
    },
    guidelines_paid_extra: [
      "Proporciona un resumen de tu enfoque antes de escribir código.",
      "Explica por qué tomas ciertas decisiones.",
      "Identifica riesgos potenciales y casos extremos."
    ]
  }
};

let currentLang = localStorage.getItem('pb_lang') || 'en';

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('pb_lang', lang);
  document.documentElement.lang = lang;
  applyTranslations();
}

function t(key) {
  return I18N[currentLang]?.[key] || I18N['nl'][key] || key;
}

function tNested(parent, key) {
  return I18N[currentLang]?.[parent]?.[key] || I18N['nl']?.[parent]?.[key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (translation) el.textContent = translation;
  });

  document.querySelectorAll('[data-placeholder-i18n]').forEach(el => {
    const key = el.getAttribute('data-placeholder-i18n');
    const translation = t(key);
    if (translation) el.placeholder = translation;
  });
}
