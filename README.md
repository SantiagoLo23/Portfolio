# Santiago Fernández López — Portfolio

An interactive 3D portfolio built with React, Three.js, and styled-components. Instead of a scrolling page, visitors explore a small 3D scene with four buildings — About, Skills, Work Experience, and Contact — clicking each one to open that section.

**Live site:** [https://portfoliosfl.netlify.app](https://portfoliosfl.netlify.app)

![Portfolio preview](docs/preview.gif)

## Overview

- **About** — background, education, languages, and a bit about me outside of engineering
- **Skills** — technical skills grouped by category, plus courses and certifications
- **Work Experience** — professional experience and engineering projects in robotics, embedded systems, computer vision, and industrial automation
- **Contact** — email, phone, GitHub, resume download, and a working contact form

## Tech stack

- **React** + **Vite**
- **Three.js** via `@react-three/fiber` and `@react-three/drei` — the interactive 3D scene
- **styled-components** — all styling
- **Formspree** — contact form submissions

## Running locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints in the terminal.

To build for production:

```bash
npm run build
```

## Project structure

src/

components/ # About, Skills, Projects, Contact, Scene3D, Modal

data/ # portfolio.js — all content (bio, skills, projects, etc.)

App.jsx # navigation state and section routing

public/

models/ # 3D scene (.glb)

images/ # profile photo and assets

## Important Info

All personal content — bio, skills, projects, work experience, certifications — lives in `src/data/portfolio.js`, so the site can be updated without touching component code.

## Deployment

Deployed on Netlify, auto-building from the `main` branch.
