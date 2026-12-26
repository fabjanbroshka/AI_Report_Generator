# AI Report Generator

> **Work in Progress** — This project is actively under development.

A dynamic report-building web application built with **Angular 22**. Users can compose structured reports by adding and removing sections on the fly, with each section containing a title and description.

## Features

- Dynamic section management — add and remove report sections at runtime
- Reactive forms with Angular's `FormBuilder` and `FormArray`
- Signal-based state management via a dedicated `ReportFormService`
- Clean separation of concerns: UI components, data-access services, and models in distinct layers

## Tech Stack

- **Angular 22** (standalone components, Signals)
- **TypeScript** (strict mode)
- **Reactive Forms** (`FormBuilder`, `FormArray`, `FormGroup`)
- **Vitest** for unit testing

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
ng serve
```

Open `http://localhost:4200/` in your browser.

## Project Structure

```
reportGenerator/
├── src/
│   ├── app/
│   │   └── home/          # Main report page
│   └── shared/
│       ├── report.model.ts              # Report interface
│       └── data-access/report-form.ts  # Signal-based state service
└── ui/
    └── form/              # Reusable form UI component
```

## Scripts

| Command | Description |
|---|---|
| `ng serve` | Start dev server at `localhost:4200` |
| `ng build` | Production build |
| `ng test` | Run unit tests with Vitest |
