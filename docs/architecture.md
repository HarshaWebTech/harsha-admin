# HarshaAdmin Architecture

## Architecture Style

Feature-based architecture using Angular Standalone APIs.

## Folder Structure

src/app

- core
  - auth
  - config
  - guards
  - interceptors
  - models
  - services

- shared
  - components
  - constants
  - directives
  - pipes
  - utils

- features
  - dashboard
  - employees
  - departments
  - attendance
  - leave
  - settings

- layouts
  - main-layout

## Principles

- Standalone Components
- Strict TypeScript
- Lazy Loaded Features
- Configuration-driven Navigation
- Reusable Components
- Separation of Concerns
- Single Responsibility Principle

## Design Principles

- Keep it simple.
- Don't over-engineer.
- Build only what is required.
- Prefer readability over cleverness.
- Introduce abstraction only when it solves a real problem.

## State Management

Current:
- Signals
- RxJS

Future:
- NgRx (if required)

## Routing

Root
└── MainLayout
      ├── Dashboard
      ├── Employees
      ├── Departments
      ├── Attendance
      ├── Leave
      └── Settings