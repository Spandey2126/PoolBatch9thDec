# GlobalSQA Playwright Automation Framework

## Project Overview

This project automates key functionalities of the GlobalSQA demo website using Playwright with TypeScript.

## Technology Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)

## Project Structure

tests/
├── forms
├── frames
├── interactions
├── pages
├── smoke
└── widgets

## Implemented Test Scenarios

### Forms
- Dropdown Selection

### Pages
- Sample Form Submission
- Required Field Validation

### Interactions
- Drag and Drop
- Draggable

### Frames
- Frame and Window Handling

### Widgets
- Accordion
- Alert Box
- Date Picker
- Progress Bar
- Slider
- Spinner
- Tabs
- Tooltip

### Smoke
- Application Smoke Test

## Browser Coverage

- Chromium
- Firefox
- WebKit

## Execution

Run all tests

npx playwright test

Run specific test

npx playwright test tests/interactions/dragdrop.spec.ts

View report

npx playwright show-report

## Features

- Page Object Model
- Cross Browser Execution
- Screenshot Capture
- HTML Reports
- Reusable Utilities