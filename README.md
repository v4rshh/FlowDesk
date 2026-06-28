# FlowDesk - Responsive Frontend Interface

FlowDesk is a responsive project dashboard built with HTML, CSS, and basic JavaScript. It presents a clean command-center interface for tracking tasks, viewing project metrics, checking progress, and creating new tasks from a simple form.

## Project Description

This project demonstrates a responsive frontend interface for a simple web application. The layout adapts across desktop, tablet, and mobile screen sizes while keeping the interface readable and easy to use.

The application includes a sidebar navigation area, project summary metrics, a priority task board, a milestone progress panel, task filtering, search, and quick task creation. It is designed as a practical dashboard rather than a static landing page, so users can interact with the interface immediately.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Sidebar navigation with active state styling
- Project metrics cards for open tasks, in-progress work, and completion status
- Priority task list with category tags
- Task filtering by All, Design, and Dev categories
- Search box for finding tasks by keyword
- Quick task creation form
- Dynamic task count update
- Progress indicator for the current milestone
- Clean visual design with readable spacing, contrast, and card-based sections

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Fonts

## File Structure

```text
DecodeLabs/
  index.html
  styles.css
  script.js
  README.md
```

## How to Run

Open `index.html` directly in a browser, or run a local server from the project folder:

```bash
python -m http.server 8000
```

Then open:

```text
http://127.0.0.1:8000/
```

## How It Works

The HTML file defines the dashboard structure, including navigation, metrics, task cards, and the quick-add task form.

The CSS file controls the layout, colors, typography, responsive breakpoints, card styling, and mobile behavior.

The JavaScript file powers the interactive behavior:

- Filters tasks when a category tab is selected
- Searches tasks as the user types
- Adds a new task from the form
- Updates the open task count automatically
- Moves focus to the task form when the Add task button is clicked

## Responsive Design

The page uses CSS Grid, Flexbox, and media queries to adjust the layout:

- On large screens, the sidebar and main dashboard sit side by side.
- On tablet screens, the sidebar moves to the top and the content becomes single-column where needed.
- On mobile screens, cards, task controls, and form elements stack vertically for easier reading and tapping.

## Project Goal

The goal of this project is to create a clean, user-friendly, and responsive frontend interface for a simple web application using only HTML, CSS, and basic JavaScript.
