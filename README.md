# PitchForge AI — Startup Pitch Builder

PitchForge AI is a polished AI product demo that turns a rough startup idea into an investor-ready pitch narrative, slide outline, risk analysis, and execution roadmap.

## Live Demo

- Zo Space: https://freeoak.zo.space/pitch-builder

## Why this project exists

Founders often have the raw idea, but not the structured narrative investors expect. PitchForge AI helps convert messy early thinking into clear, copy-ready business outputs.

## Features

- Startup idea input and target audience field
- Narrative style switcher: Investor-ready, Product-led, Enterprise
- Generated one-liner, problem, solution, market, and business model
- Investor slide outline
- Roadmap and risk-handling sections
- Copy-to-clipboard export
- Professional dark SaaS interface

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React icons

## MiMo API Integration Plan

This demo is designed to be connected to Xiaomi MiMo API for deeper generation quality:

1. Send startup idea, target audience, and narrative style to MiMo.
2. Ask MiMo to return structured JSON: one-liner, problem, solution, market, business model, slides, risks, and roadmap.
3. Render the structured response in the existing UI.
4. Add saved pitch history and multilingual pitch variants.

## Local Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
