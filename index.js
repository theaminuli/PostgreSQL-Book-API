const express = require('express');
const app = express();
const PORT = 3000;

const pool = require('./db');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
	res.send('Hello from Express!');
});


app.listen(PORT, () => {
	console.log(`Express server listening at http://localhost:${PORT}`);
});

// GET /books - Retrieve a list of all books
app.get('/books', async (req, res) => {
	try {
		const allBooks = await pool.query('SELECT * FROM book');
		res.status(200).json({ message: 'List of all books', data: allBooks.rows });
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' });
	}
});
// GET /books/:id - Retrieve details of a specific book by ID
app.get('/books/:id', async (req, res) => {
	const bookId = req.params.id;
	try {
		const book = await pool.query('SELECT * FROM book WHERE id = $1', [bookId]);
		res.status(200).json({ message: `Details of book with ID: ${bookId}`, data: book.rows });
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' });
	}
});
// POST /books - Create a new book
app.post('/books', async (req, res) => {
	try {
		const { name, description } = req.body;
		const id = Math.floor(Math.random() * 1000);
		const newBook = await pool.query('INSERT INTO book(id, name, description) VALUES ($1, $2, $3) RETURNING *', [id, name, description]);

		res
			.status(201)
			.json({
				message: `New book created`,
				data: newBook['rows']
			});
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' });
	}
});

// PUT /books/:id - Update details of a specific book by ID
app.put('/books/:id', async (req, res) => {
	const { name, description } = req.body;
	const bookId = req.params.id;
	try {
		const updatedBook = await pool.query('UPDATE book SET name = $1, description = $2 WHERE id = $3 RETURNING *', [name, description, bookId]);
		res.status(200).json({ message: `Book with ID: ${bookId} updated to: ${name} - ${description}`, data: updatedBook.rows });
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' });
	}
});

// DELETE /books/:id - Remove a specific book by ID
app.delete('/books/:id', async (req, res) => {
	const bookId = req.params.id;
	try {
		const result = await pool.query('DELETE FROM book WHERE id = $1', [bookId]);
		res.status(200).json({ message: `Book with ID: ${bookId} deleted`, data: result.rows });
	} catch (error) {
		res.status(500).json({ error: 'Internal Server Error' });
	}
});