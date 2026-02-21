# Dashboard README

## Overview
This project is a modern React dashboard built with TypeScript and Vite. It features a Flow Designer page for visual node/edge editing, modular components, and a scalable folder structure.

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Installation
1. Clone the repository:
   ```pwsh
   git clone <repo-url>
   cd dashboard
   ```
2. Install dependencies:
   ```pwsh
   npm install
   ```

### Running the Project
Start the development server:
```pwsh
npm run dev
```
The app will be available at [http://localhost:5173](http://localhost:5173) by default.

### Building for Production
```pwsh
npm run build
```
The output will be in the `dist/` folder.

## Design Choices

- **Component-Based Architecture:** All UI elements are modularized in `src/components/` for reusability and maintainability.
- **Centralized Styles:** Styles are extracted into `src/styles/components/` and `src/styles/pages/` to keep components clean and support scalable theming.
- **TypeScript:** Ensures type safety and improves developer experience.
- **Hooks:** Custom hooks in `src/hooks/` encapsulate logic for state management and keyboard shortcuts.
- **Utilities:** Common functions are organized in `src/utils/` for DRY code.
- **Data & Constants:** Seed data and constants are separated for clarity and easy updates.
- **Pages:** Each page (e.g., FlowDesigner) is in `src/pages/` for clear routing and separation.
- **Scalable Folder Structure:** Folders are organized for easy navigation and future growth, following senior engineer best practices.

## Folder Structure
```
src/
  components/
  pages/
  styles/
  hooks/
  utils/
  data/
  constants/
  types/
public/
```

