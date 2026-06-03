# Internal Project Management System

An elegant, corporate Single Page Application (SPA) designed for managing internal project assignments, tracking operation statuses, and enforcing role-based permissions seamlessly.

## Description
This project delivers a high-performance web interface aimed at enhancing corporate task management. Built entirely using Vanilla JavaScript, it offers smooth transitions and reactive updates without reloading the browser. It implements a strict authentication and authorization gateway to separate operational access from administrative control, featuring an elegant Slate/Zinc color palette that supports cross-session dark and light modes.

## Technologies
* **Frontend Core**: Vanilla JavaScript (ES6+ Modules) & HTML5
* **Styling Framework**: Tailwind CSS v4 (PostCSS integration)
* **Build Tool & Dev Server**: Vite
* **Mock Database Services**: JSON Server
* **Parallel Execution Tool**: Concurrently

## Installation
1. Clone or extract the project directory into your workspace.
2. Open your terminal in the root folder and install all the required dependencies:
```bash
npm install
```

## Running the Project
The project is pre-configured to initialize both the frontend application and the database infrastructure simultaneously using a single unified terminal command. Run the following in your terminal:
```bash
npm run dev
```
* **Frontend Application Client**: `http://localhost:5173`
* **Local Database Service Backend**: `http://localhost:3000`

## Running JSON Server (Manually)
If you ever need to isolate and execute only the database background processes without running the client, execute the following script command:
```bash
npm run dev:server
```

## Test Users
Use these corporate credentials to test different operational views and role enforcement:


| Email | Password | Corporate Role |
| :--- | :--- | :--- |
| manager@company.com | manager123 | Manager |
| collaborator@company.com | colab123 | Collaborator |

## Project Structure
```text
├── db.json                 # Mock database source file
├── index.html              # Main single-entry point (SPA shell)
├── package.json            # Scripts and project dependencies
├── postcss.config.js       # PostCSS styling processing settings
├── src/
│   ├── main.js             # Core architecture (Router, Templates, Listeners)
│   └── style.css           # Global stylesheet containing Tailwind directives
```

## Role Permissions
* **Manager**: Holds full administrative privileges. Can view dashboard metric cards (Total, Active, and Completed indicators), delete, edit, and create new corporate projects freely.
* **Collaborator**: Holds operational access. The dashboard table filters data automatically to display only the projects assigned to them. They can check item details or update statuses but are strictly forbidden from altering descriptions, changing titles, or creating new projects. Forced address entry results in automated redirection and security notifications.

## Technical Decisions
* **State & Session Persistence**: Handled natively utilizing `localStorage` to securely store user credentials, allowing sessions to persist across browser reloads or restarts until a manual logout clears the client memory.
* **Vanilla SPA Enforcer (`hashchange`)**: Built with a reactive routing system tied to URL hashes (`#login`, `#dashboard`, `#project-form`). The app clears and re-renders components inside a single target div (`#app`) instantly without forcing full page refreshes.
* **Tailwind v4 Layering & Micro-animations**: Configured via the style sheet using new `@variant` and `@keyframes` syntaxes. Added asynchronous timers (`setTimeout`) to decouple HTML rendering from Tailwind graphical calculations, avoiding rendering lag and smoothing client interactions.
