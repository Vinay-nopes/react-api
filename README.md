# Movie Search App (Evaluation 3)

## Project Overview
This is a Single Page Application (SPA) built using React.js that allows users to search for movies using the OMDb API. The application consumes a third-party public API and displays data dynamically without page reloads.

## Technologies Used
- React (Functional Components, Hooks)
- CSS3 (Custom styling, responsive design)
- Fetch API (for data retrieval)
- Vite (Build tool)

## Application Requirements Met
1. **Project Setup**: Vite based setup with clean structure.
2. **User Interface**: Modern, centered, responsive dark-themed UI.
3. **Functionality**: Fetches data from OMDb API on user search.
4. **React Concepts**:
    - `useState`: For managing search input, movies data, loading, and error states.
    - `useEffect`: For initial data loading.
    - Conditional Rendering: For loading spinners, empty states, and error messages.
    - Controlled Inputs: Search bar state management.
5. **Dynamic Rendering**: Uses `map()` to render movie cards with unique `key` props.
6. **Async & State**: Async/Await pattern for clear API calls with `try/catch` error handling.

## Run Instructions
1. Navigate to the project folder:
   ```bash
   cd react-api-app
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open the displayed Localhost URL (usually http://localhost:5173).

## Documentation Validation
### What is a Single Page Application (SPA)?
An SPA is a web application or website that interacts with the user by dynamically rewriting the current web page with new data from the web server, instead of the default method of the browser loading entire new pages. The goal is faster transitions that make the website feel more like a native app.

### How usage of Third-Party APIs works
The app uses the browser's built-in `fetch` API to make HTTP GET requests to `omdbapi.com`. The response is JSON data which is then parsed and stored in the React state (`movies`).

### React Hooks Used
- **useState**: Essential for making the UI interactive (input, data, feedback).
- **useEffect**: Used to perform side effects (like data fetching) when the component mounts.

### Challenges & Solutions
- **Challenge**: Handling the asynchronous nature of API calls and showing correct states (Loading vs Error vs Empty).
  - **Solution**: Implemented explicit boolean/string states (`loading`, `error`) and cleared them appropriately before/after requests.
- **Challenge**: Managing API keys securely (Evaluation constraint).
  - **Solution**: Used a placeholder key approach for the assignment submission, noting where the evaluator can insert their key.

## Important Note on API Key
This project requires an OMDb API key.
1. Go to `src/App.jsx`
2. Locate the line: `const API_URL = 'https://www.omdbapi.com?apikey=12345678'`
3. Replace `12345678` with your valid OMDb API key (get one free at [omdbapi.com](http://www.omdbapi.com/apikey.aspx)).
