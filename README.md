# Azizul Hakim Omor — Research & Software Portfolio

A responsive research, software and cybersecurity portfolio built with Spring Boot 4.1, Java 17, Thymeleaf, HTML, CSS and JavaScript. Spring Boot and Vercel serve the same homepage source, preventing deployment copies from drifting apart.

## Current design direction

The homepage uses the cleaner pre-V3 visual system:

- Cinematic but restrained hero entrance
- Animated network canvas and typing roles
- Spacious project, research and certificate sections
- Subtle pointer spotlights and scroll reveals
- Screenshot galleries and quick views for featured projects
- Quick-view project dialogs
- Responsive navigation and reduced-motion accessibility

The dashboard-style terminal, statistics blocks, capability map, live repository dashboard, advanced search panel and research progress dashboard are intentionally not loaded on the homepage.

## Featured and upcoming projects
- **BusBD Intelligence** — trip planning, booking, signed tickets, and tracking
- **Food Mobo Chain** — Spring Boot and MongoDB food ordering
- **JerseySee** — football merchandise and inventory workflows
- **Assignment Writer Hire** — JavaFX and MySQL student and administrator workflows
- **Real Madrid Club Management** — JavaFX club operations and team management
- **CreatorOS Studio** — content planning, editing, publishing, and analytics
- **Ase Naki?** — community utility status reporting

The homepage also includes more projects behind an expandable gallery. Upcoming and active-development projects include AquaMapper, Bangla Voice Bookkeeper, Bangla Handwritten Answer Assessment Assistant, PresenceIQ, CareerPilot AI and CivicLens AI. AgenticSL appears in Learning Modules & Exploration. The research section lists six accepted and three pending conference papers and showcases the IEEE Access-targeted manuscript using its exact draft title, alongside the restored BPSO antenna and DhakaStreetPlastic dataset research. Newly added project cards and MORI use clearly labeled photographic-style AI concept illustrations.

## Dedicated project case studies

- `/projects/taskflow`
- `/projects/busbd-intelligence`
- `/projects/neon-bay`
- `/projects/assignment-writer-hire`
- `/projects/real-madrid-management`
- `/projects/jersey-see`
- `/projects/food-mobo-chain`
- `/projects/dvwa-security-casebook`

Each case study includes architecture, screenshots, challenges, results and planned improvements.

## Preserved engineering upgrades

- Spring mail contact endpoint with validation, honeypot protection and rate limiting
- FormSubmit support for the static Vercel deployment
- Canonical metadata, structured Person data, sitemap, robots file and web manifest
- GitHub Actions checks for JavaScript syntax, Spring tests and Lighthouse quality thresholds
- One shared homepage source for Spring Boot and Vercel

The portfolio avoids unsupported employment and professional-experience claims. The homepage includes the supplied undergraduate semester and CGPA; research metrics are scoped to their experimental settings.

## Run locally

Requirements: Java 17 or newer.

```bash
./gradlew bootRun
```

On Windows:

```powershell
.\gradlew.bat bootRun
```

Open `http://localhost:8080`.

## Build the production JAR

```bash
./gradlew clean test bootJar
java -jar build/libs/azizul-hakim-omor-portfolio-1.0.0.jar
```

## Contact email configuration

The Spring application can send email through SMTP. Keep credentials in hosting environment variables, never in GitHub.

```text
PORTFOLIO_CONTACT_ENABLED=true
PORTFOLIO_CONTACT_RECIPIENT=azizulhakimomor@gmail.com
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USERNAME=your-smtp-user
SMTP_PASSWORD=your-smtp-password
SMTP_AUTH=true
SMTP_STARTTLS=true
```

When the Spring endpoint is not configured, the public Vercel contact form continues to use FormSubmit.

## Deployment

### Render or another JVM host

1. Push the repository to GitHub.
2. Create the service using the included Docker/Render configuration.
3. Add the optional SMTP variables in the host dashboard.
4. Use `/health` for the health check.

### Vercel

Vercel serves the Thymeleaf homepage as static HTML and uses the same assets and case-study renderer as Spring Boot. The `main` branch is connected to production, so pushes to `main` trigger a new deployment.

Routing is defined in `vercel.json`. There is no duplicated Vercel homepage file.

## Automated quality checks

The `Portfolio Quality` workflow runs:

- Node syntax checks for the JavaScript modules
- `./gradlew clean test`
- Lighthouse CI after a main-branch deployment

The thresholds are stored in `lighthouserc.json`.

## Content accuracy

The research section records author order, venue, and the documented status of each conference submission. Presentation certificates are available for MARSCON 2026 and IEEE WIECON-ECE 2026.

## Public-download policy

- Project source ZIPs, coursework archives and private reports are not included in deployable assets.
- Project screenshots and concise case-study descriptions remain visible.
- Featured projects use verified repository and live-deployment links where available.
- The corrected CV PDF and certificate PDFs remain public portfolio evidence.

## Main source files

- `src/main/java/com/azizulportfolio/portfolio/PortfolioApplication.java`
- `src/main/java/com/azizulportfolio/portfolio/controller/PortfolioController.java`
- `src/main/resources/templates/index.html`
- `src/main/resources/static/projects/index.html`
- `src/main/resources/static/assets/css/style.css`
- `src/main/resources/static/assets/css/upgrade.css`
- `src/main/resources/static/assets/css/case-study.css`
- `src/main/resources/static/assets/js/app.js`
- `src/main/resources/static/assets/js/project-details.js`
- `src/main/resources/static/assets/js/upgrade.js`
- `src/main/resources/static/assets/js/case-study-data.js`
- `src/main/resources/static/assets/js/case-study.js`
Multi-image project cards rotate automatically every 3.6–4.1 seconds with a 1.05-second layered slide and crossfade without clicking or hovering restrictions; a compact pause/play control remains. Quick view and case-study pages also rotate automatically, with optional manual navigation. Offscreen cards do not advance, and reduced-motion preferences are respected. The upcoming project grid initially shows three cards and can be expanded; filters expose all matching cards.

### Ask Omor

The existing portfolio chat now uses public case studies and homepage cards. It handles demos,
research status, project comparisons, project-category filters, contact, and follow-ups about
the current project. Context stays in the open chat and is cleared with New chat or a reload.
No accounts, chat database, or contact submission are used by the assistant.

The Vercel deployment supports optional Groq question routing on `POST /api/ask`. For a preview,
add `ASK_OMOR_GROQ_KEY` as a sensitive **Preview** variable for this project and redeploy.
Optionally override `ASK_OMOR_GROQ_MODEL` with a supported Groq model. Use a dedicated key
with a provider-side usage limit. The endpoint adds a small per-instance burst limit, which is
not a substitute for a project-wide quota. It sends a question and selected public case-study
records to Groq, and only accepts a validated case-study ID and answer field back. Displayed
answers and action links come from the portfolio, not model-generated links. The site still
answers locally if the key is absent, the AI provider is unavailable, or the API isn't hosted
(for example on the default Spring Boot deployment).

Run `node --test tests/ask-omor.test.cjs` to test the function and routing with no API key needed.
