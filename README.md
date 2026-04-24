# React Practice Projects

This workspace is a collection of small React practice projects built with Vite. Each demo focuses on a specific core concept such as state, events, lists, forms, API calls, conditional rendering, and filtering. The goal of the project is to learn React by building many small features instead of one large app.

## What is included

### Counter
A minimal state example that tracks a number and updates it with two buttons. It is useful for practicing `useState` and event handling.

### Todo List
Lets you type a task, add it to an array, and delete tasks using an ID-based filter. This is a good practice exercise for rendering lists from state.

### Meals
Uses `useEffect` plus Axios to load seafood recipes from an external API. It demonstrates side effects, async data fetching, and mapping API responses into cards.

### Calculator
Builds arithmetic expressions from button clicks and evaluates them when the equals button is pressed. It is a simple way to practice input handling and derived state.

### Toggle Color Theme
Switches the page between light and dark appearance using state-driven styles. This demo is focused on conditional styling.

### Search Toggle
Shows a search input only when the search icon is clicked. It demonstrates conditional rendering and simple UI toggling.

### Testimonials
Displays one testimonial at a time and cycles through the list with previous and next buttons. This is a useful pattern for carousels and paged content.

### Accordion
Expands or collapses content when the header is clicked. It shows how to manage one item’s open or closed state.

### Form Validation
Validates four fields: username, email, password, and confirm password. It gives visual feedback by changing border colors and showing error messages.

### Shoe Filtering Project
This is the most complete demo in the workspace. It combines a sidebar, a navigation search box, recommended brand buttons, and a product grid. The user can filter shoes by:

- Category: sneakers, flats, sandals, and heels.
- Color: black, blue, red, green, and white.
- Price: several price ranges.
- Brand: Nike, Adidas, Puma, and Vans.
- Search text: live text filtering by product title.

The dataset lives in `src/Filtering/db/data.jsx`, and the UI is split into small components such as `Sidebar`, `Navigation`, `Recommended`, `Products`, and `Card`.

## Project Structure

- `src/components` contains the smaller React practice demos.
- `src/cssfiles` contains the styles for those demos.
- `src/Filtering` contains the larger shoe filtering project and its subcomponents.
- `src/utils/Accordian.js` contains the accordion data used by the accordion demo.

## Available Scripts

- `npm run dev` starts the development server.
- `npm run build` creates a production build.
- `npm run lint` checks the code with ESLint.
- `npm run preview` previews the production build locally.

## Learning Focus

This project is mainly for practicing React fundamentals through hands-on mini projects. Across the demos, it covers state management, props, lists, forms, conditional rendering, API integration, filtering, and reusable component design.
