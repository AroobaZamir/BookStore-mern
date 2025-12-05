# BookStore Frontend Documentation

## Overview

The frontend is a React-based web application built with Vite, using React Router for navigation and Axios for API communication. It provides a complete CRUD interface for managing books.

---

## Core Technologies & Packages

### 1. **Vite** - Build Tool

- **Purpose**: Modern, fast build tool for development and production bundling
- **Config**: `vite.config.js` includes:
  - React plugin for JSX transformation and Fast Refresh
  - Tailwind CSS Vite plugin for CSS processing

### 2. **React 19.2.0** - UI Library

- **Purpose**: Component-based UI framework
- **Key Hooks Used**:
  - `useState()` - Manage component state (title, author, loading, etc.)
  - `useEffect()` - Handle side effects like API calls
  - `useNavigate()` - Programmatic navigation between pages
  - `useParams()` - Extract URL parameters (e.g., book ID)

### 3. **React Router DOM 6+** - Client-side Routing

- **Purpose**: Navigate between pages without page reloads
- **Key Components**:
  - `<BrowserRouter>` - Wraps app to enable routing (in `main.jsx`)
  - `<Routes>` - Container for route definitions
  - `<Route>` - Individual route definition with path and element
  - `<Link>` - Navigate without page reload
  - `useParams()` - Extract route parameters

**Routing Structure** (`App.jsx`):

```
/ → Home (List all books)
/books/create → CreateBook (Add new book)
/books/details/:id → ShowBook (View book details)
/books/edit/:id → EditBook (Edit book)
/books/delete/:id → DeleteBook (Delete book)
```

### 4. **Axios** - HTTP Client

- **Purpose**: Make API requests to backend server
- **Methods Used**:
  - `axios.get()` - Fetch data
  - `axios.post()` - Create new data
  - `axios.put()` - Update existing data
  - `axios.delete()` - Delete data

**Base URL**: `http://localhost:5555` (backend server)

### 5. **React Icons** - Icon Library

- **Purpose**: Add beautiful icons for UI
- **Icons Used**:
  - `MdOutlineAddBox` - Add new book button
  - `AiOutlineEdit` - Edit button
  - `BsInfoCircle` - View details button
  - `MdOutlineDelete` - Delete button
  - `BiUserCircle` - Author display icon
  - `PiBookOpenTextLight` - Book display icon

### 6. **Tailwind CSS 4.1.17** - Utility CSS Framework

- **Purpose**: Style components with utility classes
- **Setup**:
  - `@tailwindcss/vite` plugin handles CSS processing
  - `tailwind.config.js` - Configuration file
  - `index.css` - Imports Tailwind with `@import "tailwindcss"`
  - `content` property scans all `.jsx` files for class names

**Common Classes Used**:

- Layout: `flex`, `grid`, `p-4`, `m-8`, `gap-x-4`
- Colors: `bg-red-400`, `text-blue-500`, `border-sky-400`
- Sizing: `w-full`, `text-3xl`, `text-2xl`
- Responsive: `sm:grid-cols-2`, `lg:grid-cols-3`, `max-md:hidden`
- Effects: `hover:shadow-lg`, `rounded-lg`, `border-2`

---

## Project Structure

```
frontend/
├── src/
│   ├── main.jsx           # Entry point, renders App with BrowserRouter
│   ├── App.jsx            # Route definitions
│   ├── index.css          # Tailwind imports
│   ├── pages/             # Page components
│   │   ├── home.jsx       # List all books
│   │   ├── createBook.jsx # Add new book
│   │   ├── showBook.jsx   # View book details
│   │   ├── editBook.jsx   # Edit book
│   │   └── deleteBook.jsx # Delete book
│   ├── components/        # Reusable components
│   │   ├── Spinner.jsx    # Loading spinner
│   │   ├── BackButton.jsx # Go back button
│   │   └── home/
│   │       └── BooksCard.jsx # Card layout for books
│   └── assets/            # Static files
├── index.html             # HTML entry point (root div)
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── package.json           # Dependencies
```

---

## Frontend to Backend Connection

### API Base URL

- Backend runs on: `http://localhost:5555`
- All requests use this base URL with specific endpoints

### API Endpoints Called

```
GET    /books              → Fetch all books
GET    /books/:id          → Fetch single book by ID
POST   /books              → Create new book
PUT    /books/:id          → Update book
DELETE /books/:id          → Delete book
```

### Request/Response Example

**Create Book**:

```javascript
// Frontend sends (createBook.jsx):
const data = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925
};
axios.post("http://localhost:5555/books", data)

// Backend responds:
{ _id: "...", title: "...", author: "...", publishedYear: 1925, createdAt: "...", updatedAt: "..." }
```

### CORS Policy

- Backend enables CORS with `app.use(cors())`
- Allows frontend (different port 5173) to communicate with backend (port 5555)

---

## Key Components & Their Functions

### 1. **home.jsx** - Book List Page

- **State**: `books` (array), `loading` (boolean)
- **useEffect**: Fetches all books on mount
- **Features**:
  - Displays books in table format
  - Shows loading spinner while fetching
  - Action buttons for each book (View, Edit, Delete)
  - Add new book button

### 2. **createBook.jsx** - Add Book Form

- **State**: `title`, `author`, `publishedYear`
- **Features**:
  - Form inputs for book data
  - Validates required fields
  - Converts `publishedYear` to number
  - Redirects to home after successful save
  - Error alert on failure

### 3. **showBook.jsx** - Book Details

- **State**: `book` (object), `loading` (boolean)
- **useParams**: Extracts book ID from URL
- **Features**:
  - Fetches single book by ID
  - Displays all book details
  - Shows creation and update timestamps

### 4. **editBook.jsx** - Edit Book Form

- **State**: `title`, `author`, `publishedYear`
- **useParams**: Extracts book ID
- **Features**:
  - Pre-populates form with current book data
  - Sends PUT request to update book
  - Converts `publishedYear` to number
  - Redirects after successful update

### 5. **deleteBook.jsx** - Delete Confirmation

- **Features**:
  - Shows confirmation message
  - Sends DELETE request on confirm
  - Redirects to home after deletion

### 6. **Spinner.jsx** - Loading Component

- Simple animated spinner shown during API calls
- Uses Tailwind's `animate-ping` class

### 7. **BackButton.jsx** - Navigation

- Allows users to go back to previous page
- Uses `useNavigate(-1)` hook

### 8. **BooksCard.jsx** - Book Card Layout

- **Props**: `books` (array)
- **Features**:
  - Displays books in responsive grid (1-4 columns)
  - Shows book title, author, publish year
  - Links to view, edit, delete pages
  - Hover effects for better UX

---

## Tailwind CSS Implementation

### How It Works

1. **Processing**: `@tailwindcss/vite` scans all `.jsx` files during build
2. **Content Scanning**: `tailwind.config.js` specifies files to scan:
   ```javascript
   content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"];
   ```
3. **Class Generation**: Only used classes are included in final CSS (tree-shaking)
4. **Import**: `index.css` imports Tailwind with `@import "tailwindcss"`

### Responsive Design

- `sm:` - Small screens (640px+)
- `md:` - Medium screens (768px+)
- `lg:` - Large screens (1024px+)
- `xl:` - Extra large screens (1280px+)

Example:

```jsx
<div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  // 1 column on mobile, 2 on small, 3 on large, 4 on extra large
</div>
```

---

## Development Workflow

### Start Development Server

```bash
cd frontend
npm install
npm run dev
```

- Runs on `http://localhost:5173`
- Hot reload enabled (changes reflect instantly)

### Build for Production

```bash
npm run build
```

- Optimizes and bundles code
- Outputs to `dist/` folder

### Linting

```bash
npm run lint
```

- Checks code quality

---

## Error Handling

### Common Issues & Solutions

1. **"Module not found" errors**

   - Missing `.jsx` extensions on imports
   - Fix: Always use `from "../components/Spinner.jsx"`

2. **Spinner spinning indefinitely**

   - API endpoint unreachable or wrong port
   - Fix: Check backend is running on port 5555

3. **Tailwind classes not applying**

   - Classes not in scanned files
   - Fix: Verify file is in `src/**/*.jsx` pattern

4. **Cannot read property of undefined**

   - Accessing undefined state/props
   - Fix: Add optional chaining `book?.title` or null check

5. **Port conflict**
   - Another app using port 5173
   - Fix: Kill process or change port in `vite.config.js`

---

## Best Practices Implemented

1. **State Management**: Use `useState` for local component state
2. **Side Effects**: `useEffect` with dependency arrays to prevent infinite loops
3. **Error Handling**: Try-catch blocks and user alerts for API errors
4. **Component Separation**: Reusable components (Spinner, BackButton)
5. **Styling**: Tailwind utility classes for consistency
6. **Navigation**: React Router for SPA experience
7. **Data Validation**: Check required fields before submission
8. **Type Conversion**: Convert string inputs to numbers where needed

---

## Summary

This frontend provides a complete user interface for the BookStore application, communicating with the backend API through HTTP requests. React Router manages navigation, React hooks manage component state, Axios handles API communication, and Tailwind CSS provides responsive, utility-based styling. The architecture is modular, maintainable, and follows React best practices.
