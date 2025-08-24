# TravelTrucks Web Application

## Project Overview
TravelTrucks is a frontend web application for a camper rental company, built using React with Vite. The application allows users to browse a catalog of campers, filter them based on various criteria, view detailed camper information, add campers to favorites, and book campers via a form. The app integrates with a provided backend API for fetching camper data and supports a seamless user experience with Redux for state management and React Router for navigation.

## Key Features
- **Home Page**: Features a banner with a prominent call-to-action button ("View Now") to navigate to the catalog page.
- **Catalog Page**: Displays a list of campers with filtering options (location, vehicle type, amenities like AC, kitchen, etc.) and pagination via a "Load More" button. Users can add campers to their favorites list.
- **Camper Details Page**: Provides detailed information about a selected camper, including a photo gallery, specifications (e.g., transmission, engine, AC), details (e.g., form, length, width), user reviews with a 5-star rating system, and a booking form with success notification.
- **Favorites**: Persists selected campers across page reloads using Redux.
- **Filtering**: Performed on the backend via API queries to ensure accurate and efficient data retrieval.
- **Responsive Design**: Primarily designed for desktop, with optional adaptive styling.
- **State Management**: Utilizes Redux for managing camper lists, filter states, and favorites.
- **Routing**: Implemented with React Router for seamless navigation between home (/), catalog (/catalog), and camper details (/catalog/:id) pages.
- **API Integration**: Uses Axios for making requests to the provided backend API (https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/campers).
- **Loading States**: Displays loaders during asynchronous API requests for better UX.
- **Deployment**: Hosted on Vercel or Netlify for live access.

## Installation and Setup
To run the project locally, follow these steps:

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd traveltrucks
   ```

2. **Install Dependencies**:
   Ensure you have Node.js installed. Then, run:
   ```bash
   npm install
   ```

3. **Run the Development Server**:
   Start the Vite development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173` (or another port if specified).

4. **Build for Production**:
   To create a production build:
   ```bash
   npm run build
   ```

5. **Preview Production Build**:
   To preview the production build locally:
   ```bash
   npm run preview
   ```

## Usage
1. **Home Page**: Click the "View Now" button to navigate to the catalog.
2. **Catalog Page**:
   - Use the filter form to search for campers by location, vehicle type, or amenities.
   - Click "Show more" on a camper card to view its details in a new tab.
   - Add campers to favorites by clicking the favorite icon.
   - Click "Load More" to fetch additional campers.
3. **Camper Details Page**:
   - View camper details, specifications, and reviews.
   - Fill out the booking form to reserve a camper; a success notification will appear upon submission.
4. **Favorites**: Access your saved campers in the catalog, persisted across sessions.

## Technologies Used
- **React**: Frontend framework for building UI components.
- **Vite**: Fast build tool and development server.
- **Redux**: State management for campers, filters, and favorites.
- **React Router**: Client-side routing for navigation.
- **Axios**: HTTP client for API requests.
- **CSS Library**: [Specify your choice, e.g., CSS Modules, styled-components, or MUI].
- **Deployment**: Hosted on Vercel or Netlify.

## API Endpoints
The application integrates with the following backend API:
- **GET /campers**: Retrieves a list of campers with optional query parameters for filtering (e.g., location, vehicle type, amenities).
- **GET /campers/:id**: Retrieves details for a specific camper by ID.

## Critical Requirements
- Matches the provided design mockup.
- No console errors during operation.
- Backend-based filtering for camper catalog.
- Correct routing on the deployed site (Vercel/Netlify).
- Pagination with "Load More" functionality.

## Additional Notes
- The codebase follows the DRY principle with a component-based architecture.
- Code is formatted, semantic, and includes comments where necessary.
- The repository contains no unnecessary files.
- Buttons include `cursor: pointer` for better UX.
- Commits are accompanied by clear, descriptive messages.

## Author
[Your Name]  
[Your Contact Information, e.g., email or GitHub profile]  
Developed as a test assignment for TravelTrucks.