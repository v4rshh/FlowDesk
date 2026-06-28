# FlowDesk Project Work Report

## Overview

This document explains the work completed for the FlowDesk frontend project. The project was created from the given internship task brief: build a responsive frontend interface for a simple web application using HTML, CSS, and basic JavaScript.

The final result is a responsive dashboard-style web interface named FlowDesk. It includes project metrics, task management UI, category filtering, task search, task creation, and a mobile-friendly layout.

## Main Goal

The goal of the project was to create a clean, user-friendly, responsive frontend interface that works well across different screen sizes.

The main requirements were:

- Use HTML, CSS, and basic JavaScript
- Create a responsive layout for different devices
- Build a clean and user-friendly UI
- Include practical frontend features instead of only a static page

## Files Created

The following files were created for the FlowDesk project:

```text
index.html
styles.css
script.js
README.md
```

## What Each File Does

### index.html

The `index.html` file contains the main structure of the web application.

It includes:

- Page metadata and viewport settings
- Google Font import
- Sidebar navigation
- Main dashboard header
- Search input
- Add task button
- Project metric cards
- Priority task board
- Category filter tabs
- Project insight panel
- Progress bar
- Quick task creation form

This file is responsible for the content and layout structure of the application.

### styles.css

The `styles.css` file contains all visual styling and responsive behavior.

It includes:

- Color variables
- Global reset and box sizing
- Page background
- Sidebar styling
- Navigation styling
- Dashboard grid layout
- Metric card design
- Task board styling
- Task item styling
- Progress bar styling
- Form styling
- Responsive media queries for tablet and mobile screens

The stylesheet uses CSS Grid, Flexbox, and media queries to make the interface responsive.

### script.js

The `script.js` file adds interactivity to the dashboard.

It includes JavaScript for:

- Updating the open task count
- Filtering tasks by category
- Searching tasks by text
- Adding new tasks through the quick form
- Moving focus to the task input when the Add task button is clicked

The task creation logic uses DOM methods such as `document.createElement` and `textContent` so user-entered task names are handled safely as text.

### README.md

The `README.md` file explains the project for users and reviewers.

It includes:

- Project description
- Feature list
- Technologies used
- File structure
- Run instructions
- Explanation of how the application works
- Responsive design notes
- Project goal

## Features Implemented

The FlowDesk application includes the following features:

- Responsive dashboard layout
- Sidebar navigation
- Project metric cards
- Priority task list
- Task categories
- Task filtering by All, Design, and Dev
- Search input for filtering visible tasks
- Quick task creation form
- Dynamic open task count
- Progress indicator
- Clean visual styling
- Mobile-friendly layout

## Responsive Design Work

The layout was designed to adjust across screen sizes:

- On desktop, the sidebar appears on the left and dashboard content appears on the right.
- On tablet screens, the sidebar moves to the top and the dashboard becomes more compact.
- On mobile screens, cards and controls stack vertically for better readability and easier tapping.

During testing, a mobile overflow issue was found and fixed. The fix added width constraints and `min-width: 0` rules so the layout stays inside the viewport while the navigation can scroll inside its own area.

## Testing Completed

The project was tested locally in the browser.

The following checks were completed:

- Desktop layout loaded successfully
- Mobile layout was checked at a narrow viewport
- Page-level horizontal overflow was fixed
- Search functionality worked
- Category filtering worked
- Task creation worked
- Open task count updated correctly
- No browser console errors were found during testing

## GitHub Work Completed

A local Git repository was initialized in:

```text
C:\Users\varsh\Downloads\decodelabs\FlowDesk
```

The following GitHub repository was used:

```text
https://github.com/v4rshh/FlowDesk
```

The project files were committed and pushed to the `main` branch.

Commit message:

```text
Initial FlowDesk frontend
```

Commit hash:

```text
164ac87
```

## Folder Organization Work

The project files were also copied into the Downloads DecodeLabs folder so the Downloads version contains the required work.

The final Downloads folder contains:

```text
C:\Users\varsh\Downloads\DecodeLabs
  FlowDesk
  index.html
  README.md
  script.js
  styles.css
  offer letter.pdf
```

The old Documents DecodeLabs folder was emptied after confirming its contents were present in Downloads. Windows did not allow the empty Documents folder itself to be deleted because another process was still using it.

## How to Run the Project

Open the `index.html` file in a browser.

Another option is to run a local server from inside the FlowDesk folder:

```bash
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

## Final Result

FlowDesk is now a complete responsive frontend project with source files, documentation, and GitHub version control. It satisfies the project requirement of creating a clean and user-friendly responsive frontend interface using HTML, CSS, and JavaScript.
