# InfoVault-AI

AI-Powered Digital Wallet for Certificate Management

## Project source
This repository contains the React + TypeScript frontend exported from Bolt.

## Requirements
- Node.js
- npm

## Run locally
1. Open a terminal in this project folder.
2. Install dependencies:
   `npm install`
3. Start the development server:
   `npm run dev`
4. Open the local URL printed in the terminal.

## Available scripts
- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run lint` — run ESLint
- `npm run typecheck` — check TypeScript types

## Important implementation note
The current exported project uses mock data and browser LocalStorage for its demo authentication and certificate operations. The API service contains TODO comments describing future REST endpoints. A connected Spring Boot backend, MySQL persistence, production JWT authentication, OCR processing, and a fully implemented AI document assistant are not included in this frontend export unless added separately.
