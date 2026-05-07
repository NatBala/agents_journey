# Capital Group Advisor Experience Twin

Interactive React/Vite demo of a Capital Group advisor journey. The app shows how advisor signals move across Sales, Marketing, Service, Product, and pipeline agents, including a PPS journey with animated agent-to-agent handoffs.

## Requirements

- Node.js 20 or newer
- npm

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173/
```

If that port is already in use, Vite will print the next available port, such as `http://localhost:5174/`.

## Build

```bash
npm run build
```

The production build is written to `dist/`.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
src/App.jsx      Main demo experience, scenarios, agent graph, and PPS relay map
src/main.jsx     React entry point
src/index.css    Tailwind base styles
index.html       Vite HTML shell
```

## Notes

- This is a static front-end prototype. It does not call a backend or persist data.
- The demo uses hard-coded scenario data to illustrate cross-channel advisor orchestration.
- The PPS journey includes a slower animated relay map showing what each agent captures and transfers to the next agent.
