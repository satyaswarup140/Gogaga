🧳 Gogaga Holidays – Holiday Package & Flight Listing Interface

🔗 GitHub Repository:
https://github.com/satyaswarup140/Gogaga.git

📌 Project Overview

This project is a holiday package booking interface built using ReactJS, based on the provided Gogaga Holidays design reference.

The objective of this assignment was to accurately translate a real-world product UI into code, focusing on:

. Layout accuracy
. Component-based architecture
. Clean and consistent styling
. Desktop-optimized user experience

The application demonstrates how a holiday package and flight comparison interface can be structured on the frontend.

🛠️ Tech Stack
. ReactJS (with Vite)
. HTML5
. CSS3 (custom CSS, no UI libraries)
. JavaScript (ES6+)

📂 Project Structure
 
 src/
│── components/
│   ├── Sidebar.jsx
│   ├── HeaderTabs.jsx
│   ├── PackageTabs.jsx
│   ├── SearchFilters.jsx
│   ├── RouteInfo.jsx
│   ├── FareSummary.jsx
│   ├── FlightList.jsx
│   └── FlightCard.jsx
│
│── styles/
│   ├── global.css
│   ├── sidebar.css
│   ├── header.css
│   └── flights.css
│
│── App.jsx

🧩 Features Implemented
1. Sidebar Navigation

. Brand/logo section
. Grouped navigation items (Dashboard, Leads, Reports, User Control, etc.)
. Clean and minimal UI similar to real dashboards

2. Header & Package Tabs

. Indian Holidays / International Holidays tabs
. Package with Flights / Package without Flights selection
. Active tab styling as per design

3. Search & Filters

. Destination city input
. Trip start date selector
. Passenger selection
. Hotel category selection (3★, 4★, 5★)
. Optional add-ons (Lunch & Dinner)
. Search action button

4. Route Information

. Displays departure and arrival airports
. Shows departure and return dates
. Visually separated for clarity

5. Fare Summary

. Highlights selected departure and return flights
. Displays individual fares
. Shows total round-trip cost using a gradient banner

6. Flight Listings

. Two-column layout for:
  . Departure flights
  . Return flights

. Each flight card includes:
  . Airline name
  . Flight timings
  . Fare amount
  . Baggage and refund indicators

🎨 Styling Approach
   . Custom CSS without frameworks
   . Card-based layout
   . Consistent spacing and alignment
   . Colors and typography inspired by the Gogaga branding
   . Desktop-first responsive layout

🚀 Getting Started (Run Locally)
1. Clone the repository:
   git clone https://github.com/satyaswarup140/Gogaga.git
2. Navigate to the project directory:
   cd Gogaga
3. Install dependencies:
   npm install
4. Start the development server:
   npm run dev
5. Open in browser:
   http://localhost:5173

📌 Notes
. This project focuses on UI implementation only
. Static data is used intentionally
. No backend or API integration is included
. Optimized for desktop view as per assignment requirements  