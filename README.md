# Book Store Inventory API

A simple RESTful API built with Node.js and Express for managing a book store's inventory. The project follows the MVC (Model-View-Controller) architecture pattern.

## Project Structure

```
├── app.js
├── routes/
│   └── books.js
├── controller/
│   └── booksController.js
└── model/
    └── book.js
```

## Tech Stack

- Node.js
- Express.js

## Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install express
   ```
3. Start the server:
   ```
   node app.js
   ```
4. Server runs on `http://localhost:3000`

## API Endpoints

Base URL: `/books`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/books` | Get all books |
| GET | `/books/search` | Search books by category, author, or availability (query params) |
| GET | `/books/stats` | Get inventory statistics |
| GET | `/books/expensive` | Get the book with the highest price |
| GET | `/books/cheap` | Get the lowest price in inventory |
| GET | `/books/inventory-value` | Get total inventory value (price x stock) |
| GET | `/books/low-stock` | Get books with stock less than 5 |
| GET | `/books/:id` | Get a single book by ID |
| POST | `/books` | Create a new book |
| PUT | `/books/:id` | Update a book by ID |
| PUT | `/books/:id/sell` | Sell one unit of a book (reduces stock) |
| PUT | `/books/:id/restock` | Restock one unit of a book (increases stock) |
| DELETE | `/books/:id` | Delete a book by ID |

## Search Query Parameters

Used with `GET /books/search`:

- `category` - filter by category name
- `author` - filter by author name
- `available` - filter by availability (`true` or `false`)

Example:
```
GET /books/search?category=self%20help&available=true
```

## Request Body (Create/Update Book)

```json
{
  "title": "Book Title",
  "author": "Author Name",
  "price": 2000,
  "stock": 5,
  "category": "Category Name",
  "available": true
}
```

## Book Model Fields

| Field | Type | Description |
|---|---|---|
| id | Number | Unique identifier |
| title | String | Book title |
| author | String | Book author |
| price | Number | Book price |
| stock | Number | Quantity available in stock |
| category | String | Book category |
| available | Boolean | Availability status |

## Notes / Known Issues

- Data is stored in memory (`model/book.js`); it resets whenever the server restarts.
- `deleteId` uses `Book.find()` to locate the item, then passes the found object into `Book.splice()`, which expects an index, not an object. This should instead use `Book.findIndex()` to get the correct index before splicing.
- `largestPrice` currently returns early inside the loop on both branches, so it does not correctly scan the full array to find the actual highest price; it should complete the loop and return the result after the loop finishes.
- Validation checks like `!title || !price` will treat falsy values such as `0` as missing, so a legitimate price of `0` will incorrectly be flagged as empty.

## License

This project is for learning and demonstration purposes.
