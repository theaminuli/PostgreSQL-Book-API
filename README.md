# PostgreSQL Book API

A RESTful API for managing books using Node.js, Express.js, and PostgreSQL. This project demonstrates CRUD (Create, Read, Update, Delete) operations with a PostgreSQL database.

## 📚 Learning Objectives

This project is designed to help you learn:
- Building RESTful APIs with Express.js
- Database integration with PostgreSQL using the `pg` library
- CRUD operations in a Node.js application
- Express middleware usage
- Asynchronous JavaScript with async/await
- Database connection pooling
- Error handling in API endpoints

## 🛠️ Technologies Used

- **Node.js** - JavaScript runtime environment
- **Express.js** - Web framework for Node.js
- **PostgreSQL** - Relational database management system
- **pg** - PostgreSQL client for Node.js
- **nodemon** - Development tool for auto-restarting the server

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [PostgreSQL](https://www.postgresql.org/download/) (v12 or higher)
- [pgAdmin](https://www.pgadmin.org/download/) (optional, for database management)
- [pg](https://node-postgres.com/) (PostgreSQL client for Node.js)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## 🚀 Installation & Setup

### 1. Clone or Download the Project
```bash
# If using git
git clone <your-repository-url>
cd postgreSQL-book-api

# Or download and extract the ZIP file
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Database Setup

#### Create Database
1. Open PostgreSQL command line or pgAdmin
2. Create a new database:
```sql
CREATE DATABASE "bookBD";
```

#### Create Table
Connect to your `bookBD` database and run:
```sql
CREATE TABLE book (
    id INTEGER PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT
);
```

#### Sample Data (Optional)
```sql
INSERT INTO book (id, name, description) VALUES 
(1, 'The Great Gatsby', 'A classic American novel by F. Scott Fitzgerald'),
(2, 'To Kill a Mockingbird', 'A novel by Harper Lee about racial injustice'),
(3, '1984', 'A dystopian social science fiction novel by George Orwell');
```

### 4. Configure Database Connection

Update the database configuration in `db.js` if needed:
```javascript
const pool = new Pool({
    host: 'localhost',
    user: 'postgres',        // Your PostgreSQL username
    password: 'admin',       // Your PostgreSQL password
    database: 'bookBD',      // Your database name
    port: 5432              // Default PostgreSQL port
})
```

## 🏃‍♂️ Running the Application

### Development Mode (with auto-restart)
```bash
npm run dev
```

### Production Mode
```bash
node index.js
```

The server will start at `http://localhost:3000`

## 📡 API Endpoints

### Base URL
```
http://localhost:3000
```

### Available Endpoints

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/` | Welcome message | None |
| GET | `/books` | Get all books | None |
| GET | `/books/:id` | Get book by ID | None |
| POST | `/books` | Create a new book | `{name, description}` |
| PUT | `/books/:id` | Update book by ID | `{name, description}` |
| DELETE | `/books/:id` | Delete book by ID | None |

### API Examples

#### Get All Books
```bash
GET http://localhost:3000/books
```

#### Get Book by ID
```bash
GET http://localhost:3000/books/1
```

#### Create a New Book
```bash
POST http://localhost:3000/books
Content-Type: application/json

{
    "name": "The Catcher in the Rye",
    "description": "A novel by J.D. Salinger"
}
```

#### Update a Book
```bash
PUT http://localhost:3000/books/1
Content-Type: application/json

{
    "name": "Updated Book Title",
    "description": "Updated book description"
}
```

#### Delete a Book
```bash
DELETE http://localhost:3000/books/1
```

## 📁 Project Structure

```
postgreSQL-book-api/
├── index.js          # Main application file with API routes
├── db.js             # Database connection configuration
├── package.json      # Project dependencies and scripts
└── README.md         # Project documentation
```

## 🧠 Key Learning Concepts

### 1. Express.js Middleware
```javascript
app.use(express.json());                    // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
```

### 2. Database Connection Pooling
```javascript
const { Pool } = require('pg');
const pool = new Pool({ /* connection config */ });
```

### 3. Async/Await with Database Queries
```javascript
const result = await pool.query('SELECT * FROM book');
```

### 4. Parameterized Queries (SQL Injection Prevention)
```javascript
await pool.query('SELECT * FROM book WHERE id = $1', [bookId]);
```

### 5. Error Handling
```javascript
try {
    // Database operation
} catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
}
```

## 🔧 Testing the API

You can test the API using:

1. **Postman** - Import the endpoints and test each operation
2. **Thunder Client** (VS Code extension) - Test directly in VS Code
3. **curl** commands:
   ```bash
   # Get all books
   curl http://localhost:3000/books
   
   # Create a book
   curl -X POST http://localhost:3000/books \
   -H "Content-Type: application/json" \
   -d '{"name":"Test Book","description":"Test Description"}'
   ```

## 🤝 Contributing

This is a learning project. Feel free to fork and experiment with additional features!

