# NEXUS — AI-Powered Business Intelligence

> **A Multi-Agent Intelligent System for Data-Driven Business Insights, Forecasting and Decision Support**

NEXUS is a responsive business intelligence frontend built as a final-year CSE project. It demonstrates how a coordinated team of specialist agents could take a business dataset through preparation, analysis, forecasting, visualization, reporting, and decision support.

**Project status:** Frontend demonstration. Sample insights, agent activity, forecasts, and Ask NEXUS responses are simulated. No AI model or backend service is connected.

## Product overview

The interface brings a business overview, data workspace, agent network, analytical views, report preview, and recommendation workflow together in one dark enterprise-style workspace. Visitors can explore the product from the landing page or open the dashboard directly.

### Experiences

- **Overview** — KPI cards, revenue charts, regional mix, recent activity, and sample insights.
- **Ask NEXUS** — conversational prompt interface with starter questions and clearly labeled simulated responses.
- **Data Workspace** — import CSV, XLSX, or XLS files, inspect a preview, and review basic row, column, and missing-value counts.
- **Agent Network** — six specialist roles with an interactive architecture view and simulated workflow progress.
- **Forecasting** — sample historical revenue alongside an illustrative forward scenario.
- **Visualizations** — sample regional, monthly, product, and category charts.
- **Reports** — sample business briefing with CSV download and a print-to-PDF option.
- **Decision Support** — illustrative opportunities, risks, and suggested actions.
- **Settings** — profile, appearance, dashboard preferences, and application information.

## Demonstration workflow

1. Open the dashboard and review the sample business metrics.
2. Upload a CSV or Excel workbook in **Data Workspace**, or load the included sample CSV.
3. Review the dataset preview and basic validation summary.
4. Explore the simulated specialist-agent workflow in **Agent Network**.
5. Review illustrative trends and forecasts, then explore the sample findings and report.
6. Ask a question in **Ask NEXUS** to see the prompt interaction.

Uploaded files are parsed in the browser and held in memory for the current session. The demo does not send uploaded files to a server.

## Technology

- React, TypeScript, and Vite
- Tailwind CSS and custom responsive styling
- React Router for page navigation
- Recharts for data visualizations
- Framer Motion for UI transitions
- Lucide React for icons
- Papa Parse for CSV files and SheetJS (`xlsx`) for Excel previews

## Run locally

**Requirements:** Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Keep the development server running while using the site.

### Production build

```bash
npm run build
npm run preview
```

The production build is generated in `dist/`.

## Deploy on Vercel

This repository includes `vercel.json` for client-side route fallback. To deploy:

1. Import the GitHub repository `sharmistha8/Multi-agent-business-intelligence` into Vercel.
2. Select **Vite** as the framework preset, or keep Vercel's detected settings.
3. Use `npm run build` as the build command and `dist` as the output directory.
4. Deploy the `main` branch. No environment variables are required for this frontend demo.

## Repository structure

```text
public/
  sample-business-data.csv
src/
  App.tsx              # Routed pages and reusable UI components
  data.ts              # Demonstration data and navigation definitions
  main.tsx             # Application entry point
  styles.css           # Theme and responsive layouts
  vite-env.d.ts        # Vite client types
index.html
vercel.json
```

## Connecting a real AI backend

The current frontend intentionally labels generated responses and forecasts as demonstrations. To use real analysis, add a backend API for dataset processing and model inference, then replace the simulated handlers in the frontend with API calls. Keep credentials and model API keys on the server; do not place secrets in Vite client environment variables.

## License

No license has been specified yet. Add a license file before redistributing this project for reuse.
