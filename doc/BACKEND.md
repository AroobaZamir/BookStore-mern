# BookStore Backend Documentation

## Overview

The backend is a Node.js/Express server that provides RESTful API endpoints for managing books. It connects to MongoDB Atlas for data persistence and handles all CRUD operations.

---

## Core Technologies & Packages

### 1. **Node.js** - JavaScript Runtime

- **Purpose**: Run JavaScript on server-side
- **Version**: Latest LTS recommended

### 2. **Express 4.x** - Web Framework

- **Purpose**: Create HTTP server and handle routes
- **Key Features**:
  - Middleware support
  - Routing system
  - Request/response handling
  - CORS support

**Main Server Setup** (`index.js`):

```javascript
import express from "express";
const app = express();

// Middleware
app.use(express.json());           // Parse JSON requests
app.use(cors());                   // Enable CORS

// Routes
app.use("/books", booksRoutes);    // All book routes under /books

// Database & Server
app.listen(PORT, () => { ... })
```

### 3. **MongoDB & Mongoose**

- **MongoDB**: NoSQL database hosted on MongoDB Atlas
- **Mongoose**: ODM (Object Document Mapper) for MongoDB

**Connection Details** (`config.js`):

```javascript
export const mongoDBURL =
  "mongodb+srv://bookstore:Bookstore123@cluster0.hfa3lyg.mongodb.net/?retryWrites=true&w=majority";
export const PORT = 5555;
```

**Connection Process** (`index.js`):

```javascript
mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("Connected to MongoDB successfully");
    app.listen(PORT, () => {
      console.log(`Server running on port: ${PORT}`);
    });
  })
  .catch((error) => console.log(error));
```

### 4. **CORS** - Cross-Origin Resource Sharing

- **Purpose**: Allow frontend (port 5173) to communicate with backend (port 5555)
- **Usage**: `app.use(cors())`
- **Alternative**: Can restrict to specific origin:
  ```javascript
  app.use(
    cors({
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "DELETE"],
    })
  );
  ```

### 5. **HTTP Methods (REST API)**

- `GET` - Retrieve data
- `POST` - Create new data
- `PUT` - Update existing data
- `DELETE` - Delete data

---

## Project Structure

```
backend/
├── config.js              # Database URL and PORT
├── index.js               # Server setup and database connection
├── models/
│   └── bookModel.js       # Mongoose schema and model
├── routes/
│   └── booksRoutes.js     # API endpoints
└── package.json           # Dependencies
```

---

## Database Schema & Model

### Book Schema (`bookModel.js`)

```javascript
const bookSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    publishedYear: {
      type: Number,
    },
  },
  {
    timestamps: true, // Auto-creates createdAt and updatedAt
  }
);

export const Book = mongoose.model("Book", bookSchema);
```

### Field Explanation

- **title**: String, required - Book title
- **author**: String, required - Author name
- **publishedYear**: Number (optional) - Year of publication
- **\_id**: Auto-generated MongoDB ObjectId (unique identifier)
- **createdAt**: Auto-generated timestamp
- **updatedAt**: Auto-generated, updated on changes

---

## API Routes & Endpoints

### Base URL: `http://localhost:5555`

All routes are defined in `routes/booksRoutes.js` and mounted at `/books`

#### 1. **GET /books** - Fetch All Books

**Request**:

```
GET http://localhost:5555/books
```

**Response** (200 OK):

```json
{
  "count": 5,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "title": "The Great Gatsby",
      "author": "F. Scott Fitzgerald",
      "publishedYear": 1925,
      "createdAt": "2025-12-05T10:30:00.000Z",
      "updatedAt": "2025-12-05T10:30:00.000Z"
    }
    // ... more books
  ]
}
```

**Code** (`booksRoutes.js`):

```javascript
router.get("/", async (req, res) => {
  try {
    const books = await Book.find({});
    return res.status(200).json({
      count: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
```

---

#### 2. **GET /books/:id** - Fetch Single Book

**Request**:

```
GET http://localhost:5555/books/507f1f77bcf86cd799439011
```

**Response** (200 OK):

```json
{
  "count": 1,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "publishedYear": 1925,
    "createdAt": "2025-12-05T10:30:00.000Z",
    "updatedAt": "2025-12-05T10:30:00.000Z"
  }
}
```

**Code**:

```javascript
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const books = await Book.findById(id);
    return res.status(200).json({ count: books.length, data: books });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
```

---

#### 3. **POST /books** - Create New Book

**Request**:

```
POST http://localhost:5555/books
Content-Type: application/json

{
  "title": "1984",
  "author": "George Orwell",
  "publishedYear": 1949
}
```

**Response** (201 Created):

```json
{
  "_id": "507f191e810c19729de860ea",
  "title": "1984",
  "author": "George Orwell",
  "publishedYear": 1949,
  "createdAt": "2025-12-05T10:30:00.000Z",
  "updatedAt": "2025-12-05T10:30:00.000Z"
}
```

**Error Response** (400 Bad Request):

```json
{
  "message": "Add all the required fields"
}
```

**Code**:

```javascript
router.post("/", async (req, res) => {
  try {
    // Validate required fields
    if (!req.body.title || !req.body.author || !req.body.publishedYear) {
      return res.status(400).send({
        message: "Add all the required fields",
      });
    }

    // Create new book
    const newBook = {
      title: req.body.title,
      author: req.body.author,
      publishedYear: req.body.publishedYear,
    };

    const book = await Book.create(newBook);
    return res.status(201).send(book);
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
```

---

#### 4. **PUT /books/:id** - Update Book

**Request**:

```
PUT http://localhost:5555/books/507f1f77bcf86cd799439011
Content-Type: application/json

{
  "title": "1984 (Revised)",
  "author": "George Orwell",
  "publishedYear": 1949
}
```

**Response** (200 OK):

```json
{
  "message": "Book updated successfully"
}
```

**Code**:

```javascript
router.put("/:id", async (req, res) => {
  try {
    // Validate required fields
    if (!req.body.title || !req.body.author || !req.body.publishedYear) {
      return res.status(400).send({
        message: "Add all the required fields",
      });
    }

    const { id } = req.params;
    const result = await Book.findByIdAndUpdate(id, req.body);

    if (!result) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({ message: "Book updated successfully" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
```

---

#### 5. **DELETE /books/:id** - Delete Book

**Request**:

```
DELETE http://localhost:5555/books/507f1f77bcf86cd799439011
```

**Response** (200 OK):

```json
{
  "message": "Book deleted successfully"
}
```

**Code**:

```javascript
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Book.findByIdAndDelete(id);

    if (!result) {
      return res.status(404).json({ message: "Book not found" });
    }

    return res.status(200).json({ message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});
```

---

## Frontend to Backend Communication Flow

### Example: Create a Book

**Frontend** (`createBook.jsx`):

```javascript
const data = {
  title: "1984",
  author: "George Orwell",
  publishedYear: 1949,
};

axios
  .post("http://localhost:5555/books", data)
  .then(() => {
    navigate("/"); // Redirect to home
  })
  .catch((err) => {
    alert("Error: " + err.message);
  });
```

**Backend** (`booksRoutes.js`):

1. Receives POST request at `/books`
2. Validates required fields
3. Creates Book document in MongoDB
4. Returns created book object with 201 status

**Database** (MongoDB):

- Book document is stored with auto-generated `_id`
- `createdAt` and `updatedAt` timestamps added automatically

---

## HTTP Status Codes Used

| Code | Meaning                            | Example                   |
| ---- | ---------------------------------- | ------------------------- |
| 200  | OK - Request successful            | GET, PUT successful       |
| 201  | Created - Resource created         | POST successful           |
| 400  | Bad Request - Invalid data         | Missing required fields   |
| 404  | Not Found - Resource doesn't exist | Book ID not found         |
| 500  | Server Error - Internal error      | Database connection error |

---

## Middleware Explained

### 1. **express.json()**

- Parses incoming JSON request bodies
- Makes data available in `req.body`

### 2. **cors()**

- Allows requests from different origins
- Without this, frontend can't communicate with backend
- Prevents "CORS policy" errors

### 3. **Custom Error Handling**

- Try-catch blocks catch errors
- Returns appropriate HTTP status codes
- Logs errors to console for debugging

---

## Database Connection Flow

```
Client (Frontend)
    ↓
Express Server (Port 5555)
    ↓
Mongoose ODM
    ↓
MongoDB Atlas (Cloud)
    ↓
Collections: books
```

### Connection String Breakdown

```
mongodb+srv://bookstore:Bookstore123@cluster0.hfa3lyg.mongodb.net/?retryWrites=true&w=majority
```

- `mongodb+srv://` - MongoDB connection protocol
- `bookstore:Bookstore123` - Username:Password
- `cluster0.hfa3lyg.mongodb.net` - MongoDB Atlas cluster URL
- `retryWrites=true` - Retry failed writes
- `w=majority` - Wait for majority of nodes to confirm

---

## Key Mongoose Methods

| Method                | Purpose             | Example                            |
| --------------------- | ------------------- | ---------------------------------- |
| `find()`              | Get all documents   | `Book.find({})`                    |
| `findById()`          | Get by ID           | `Book.findById(id)`                |
| `create()`            | Create new document | `Book.create(data)`                |
| `findByIdAndUpdate()` | Update by ID        | `Book.findByIdAndUpdate(id, data)` |
| `findByIdAndDelete()` | Delete by ID        | `Book.findByIdAndDelete(id)`       |

---

## Development Workflow

### Start Backend Server

```bash
cd backend
npm install
npm run dev
```

- Runs on `http://localhost:5555`
- Connects to MongoDB Atlas
- Shows "Connected to MongoDB successfully" on startup

### Test API Endpoints

Use tools like:

- **Postman** - GUI tool for testing API
- **cURL** - Command line tool
- **VS Code REST Client** - Extension for testing

Example using cURL:

```bash
curl http://localhost:5555/books
```

---

## Error Handling Best Practices

1. **Validation**: Check required fields before processing
2. **Try-Catch**: Wrap async operations to catch errors
3. **HTTP Status Codes**: Use appropriate codes (400, 404, 500)
4. **Error Messages**: Provide clear, descriptive messages
5. **Logging**: Log errors to console for debugging

---

## Security Considerations

1. **Database URL**: Store in `config.js` (not public)
2. **CORS**: Currently open to all origins - restrict in production
3. **Input Validation**: Check required fields
4. **Error Messages**: Don't expose sensitive info
5. **Environment Variables**: Use `.env` for sensitive data (future improvement)

---

## Common Issues & Solutions

1. **"Cannot connect to MongoDB"**

   - Check MongoDB Atlas cluster is active
   - Verify connection string is correct
   - Check internet connection

2. **"Port 5555 already in use"**

   - Kill process using port
   - Change PORT in `config.js`

3. **"CORS policy" error in browser**

   - Ensure backend has `app.use(cors())`
   - Check frontend uses correct base URL

4. **"Cast to ObjectId failed"**

   - Invalid book ID format
   - ID should be valid MongoDB ObjectId

5. **"Cannot read property of undefined"**
   - Route not found
   - Missing middleware

---

## Summary

This backend provides a complete REST API for book management, using Express for routing, Mongoose for database operations, and MongoDB Atlas for data storage. CORS enables frontend communication, middleware handles requests, and proper error handling ensures reliability. The architecture follows REST conventions and is scalable for future features.

---

## Next Steps & Future Improvements

1. **Authentication** - Add JWT for user login
2. **Authorization** - Restrict operations to specific users
3. **Environment Variables** - Use `.env` file for config
4. **Input Sanitization** - Prevent injection attacks
5. **Rate Limiting** - Prevent API abuse
6. **Search & Filtering** - Add query parameters to GET
7. **Pagination** - Handle large book lists
8. **Caching** - Redis for performance
