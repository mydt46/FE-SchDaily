# Cleaning Schedule Web Application

A beautiful, premium, and responsive React web application to stay on top of a clean and organized home. Designed with a minimalist beige/cream background, elegant typography, warm olive green accents, and interactive CSS transitions.

## Tech Stack
* **Framework**: React 19 (Vite)
* **Routing**: React Router DOM v7
* **HTTP Client**: Axios (configured with authorization request interceptors)
* **Styling**: Vanilla CSS Modules (to maintain visual excellence and custom HSL colors)

## Key Features
* **Elegant Authentication**: Login and Registration forms matching the target mockup guidelines. Includes input validations (email format, matching passwords) and loading states.
* **Remember Me**: Option to remember the username on local storage and pre-fill it next time you login.
* **Google Integration**: Built-in mock flow for "Continue with Google" sign-in that automatically generates a mock session for evaluation.
* **Cleaning Schedule Dashboard**:
  * Side-by-side grid of 6 intervals: **Daily, Weekly, Monthly, Quarterly, Bi-Annually, and Annually**.
  * Dynamic room/area filter: Filter tasks by **All Areas, Kitchen, Bathroom, Living Room, or Bedroom**.
  * Interactive progress meters: An animated progress bar on each card updates instantly as checklists are ticked.
  * Overall Progress Widget: A premium SVG radial progress wheel demonstrating overall completion.
  * Local Storage Sync: Checking off tasks preserves states across browser refreshes.
* **Settings Panel**: Interactive toggles to clear checklist data, restore standard defaults, and inspect active backend connections.
* **Custom Error Page**: Soft-themed illustration page with interactive actions ("Try Again" and "Go to Homepage").

---

## Installation & Local Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18 or higher is recommended).

### 1. Install Dependencies
In the project directory, run:
```bash
npm install
```

### 2. Configure Environment Variables
Copy the template variables file:
```bash
cp .env.example .env
```
Open `.env` and verify the backend base URL (default is `http://localhost:8090/api`):
```env
VITE_API_BASE_URL=http://localhost:8090/api
```

### 3. Start Development Server
Run the local dev server:
```bash
npm run dev
```
Open your browser and navigate to the local address displayed (usually `http://localhost:5173`).

---

## Architecture & Code Structure

```txt
src/
  ├── api/
  │   ├── axiosClient.js  # Base Axios configuration & bearer headers
  │   └── authApi.js      # Backend endpoint wrapper calls
  ├── components/
  │   ├── AuthLayout.jsx  # Centralized card layout for authentication
  │   ├── Button.jsx      # Reusable button with variants & spinners
  │   ├── Input.jsx       # Custom text inputs with label & validation
  │   ├── Sidebar.jsx     # Side navigation panel and active filters
  │   ├── Header.jsx      # Top bar with user profile & logout
  │   └── ScheduleCard.jsx# Individual frequency cleaning list
  ├── pages/
  │   ├── LoginPage.jsx   # Credentials validation and session storage
  │   ├── RegisterPage.jsx# Email checks, passwords matching, and signup API
  │   ├── DashboardPage.jsx# Tasks layout, area filter, progress statistics
  │   └── ErrorPage.jsx   # Custom 404/500 illustration page
  ├── routes/
  │   └── PrivateRoute.jsx# Auth guard wrapper redirecting to /login
  ├── styles/
  │   └── global.css      # HSL color variables, fonts, resets, scrollbar
  ├── App.jsx             # Main Router structure
  └── main.jsx            # Entry mount point
```
