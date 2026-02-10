# ATS Frontend

React + TypeScript + Vite + Tailwind CSS frontend for the ATS system.

## Prerequisites

- Node.js 16+
- npm or yarn

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

The app will be available at `http://localhost:5173`

## Features

- Candidate registration and login
- Resume upload (PDF)
- Skills, CGPA, education input
- HR dashboard with job posting
- Application viewing with AI match scores
- Candidate shortlisting

## Structure

```
src/
├── pages/           - Page components
├── context/         - Auth context
├── App.tsx          - Main app component
└── main.tsx         - Entry point
```
