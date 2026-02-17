Dish Polling App

This project is a Dish Polling Application built with React and Redux. It allows users to log in, rank dishes, and view the results of the poll. The app is designed to demonstrate state management using Redux and routing with React Router.

Features
User Authentication: Users can log in with predefined credentials stored in users.json.
Dish Ranking: Users can rank dishes fetched from an external API.
Poll Results: Displays the ranked dishes in order of their ranking.
State Management: Redux is used to manage the state of dishes and rankings.
Routing: React Router is used for navigation between pages.
Project Structure
The project is organized as follows:
src/
├── components/ # React components for different pages and UI elements
│ ├── Login.js # Login page
│ ├── Voting.js # Dish ranking page
│ ├── Results.js # Poll results page
│ └── Navbar.js # Navigation bar
├── slices/ # Redux slices for state management
│ ├── dishesSlice.js # Manages the state of dishes
│ ├── rankingsSlice.js # Manages the state of rankings
├── data/ # Static data files
│ └── users.json # Predefined user credentials
├── App.js # Main application component
├── store.js # Redux store configuration
└── index.js # Entry point of the application

Available Scripts
In the project directory, you can run:

npm start
Runs the app in development mode.
Open http://localhost:3000 to view it in your browser.

npm test
Launches the test runner in interactive watch mode.

npm run build
Builds the app for production to the build folder.

npm run eject
Ejects the app, allowing full control over the configuration.

How to Use
Login: Use one of the predefined credentials in users.json to log in.
Rank Dishes: Navigate to the "Voting" page and rank dishes by assigning a unique rank to each.
View Results: Navigate to the "Results" page to see the ranked dishes.
Technologies Used
React: For building the user interface.
Redux: For state management.
React Router: For routing.
CSS: For styling the components.
Future Enhancements
Add user registration functionality.
Implement persistent storage for rankings.
Improve the UI/UX with animations and better styling.
