# Simple Todo App - 15 Minute Step-by-Step Guide

A beginner-friendly todo app you can build in 15 minutes with clean separation of HTML, CSS, and JavaScript.

## What You'll Learn
- DOM manipulation (`getElementById`, `createElement`, `appendChild`)
- Event listeners (`addEventListener`)
- Array methods (`push`, `forEach`, `filter`, `find`)
- Async/await and Fetch API
- Basic JavaScript functions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   ```
   http://localhost:3001
   ```

## Switch Between Steps

Use query parameters to load different JavaScript files:

- **Step 0 (Starter):** `http://localhost:3001?step=0`
- **Step 1 (Display):** `http://localhost:3001?step=1`
- **Step 2 (Add):** `http://localhost:3001?step=2`
- **Step 3 (Delete):** `http://localhost:3001?step=3`
- **Step 4 (Complete):** `http://localhost:3001?step=4`

## API Endpoint

The server includes a simple greeting endpoint integrated into all steps:

- **GET** `/api/hello` → Returns `{ msg: 'Hello!' }`
- **Test Button** in the UI calls this endpoint using `fetch()` and `async/await`

Students learn:
- Making HTTP requests with `fetch()`
- Handling promises with `async/await`
- Working with JSON responses

Test it directly: `http://localhost:3001/api/hello`

## File Structure

```
15min-version/
├── index.html              # HTML structure
├── style.css               # All styles
├── server.js               # Express server with /api/hello endpoint
├── package.json            # Dependencies
│
├── step-0-starter.js       # Starting point with TODOs
├── step-1-display.js       # After Step 1: Display todos
├── step-2-add.js           # After Step 2: Add todos
├── step-3-delete.js        # After Step 3: Delete todos
└── step-4-complete.js      # Final: Complete with toggle
```

## Steps Overview

### Step 0: Start (0 min)
Open `step-0-starter.js` in your editor - HTML and CSS are already done!

### Step 1: Display Todos (5 min)
- Create a function to render todos on the page
- Use `createElement` and `appendChild`
- Call the function to show initial todos

### Step 2: Add New Todos (10 min)
- Handle form submission
- Get input value
- Add to array and re-render

### Step 3: Delete Todos (13 min)
- Add delete button to each todo
- Remove from array using `filter`
- Re-render the list

### Step 4: Toggle Complete (15 min) - BONUS
- Add checkbox to each todo
- Toggle completed status using `find`
- Add strike-through styling

## Tips

- Use `console.log()` to debug
- Check the browser console for errors (F12)
- Test after each step before moving on
- Switch to the next step file if you get stuck
