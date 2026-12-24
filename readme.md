# spendWise

A simple expense tracker built with Node.js, Express, MongoDB (Mongoose) and plain HTML, CSS and JavaScript.

## Features

- Add an expense with a title, amount, category and optional description
- View all saved expenses
- Delete an expense

## Project structure

```
.
├── config/         # MongoDB connection
├── controllers/    # Request handling and input checks
├── middleware/     # Central error handler
├── models/         # Database operations
├── public/         # Frontend (HTML, CSS, JS)
├── routes/         # API routes
├── schemas/        # Mongoose schema
├── .env            # Environment variables (not committed)
├── package.json
└── server.js       # Entry point
```

## Getting started

You need [Node.js](https://nodejs.org) and a MongoDB database (local or Atlas).

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```
   MONGODB_URI=your_mongodb_connection_string
   PORT=3000
   ```

3. Start the server:

   ```bash
   node server.js
   ```

4. Open `public/index.html` in your browser.

The frontend calls `http://localhost:3000/api/listings`. If you change `PORT`, update `API_URL` in `script.js` too.

## API

Base path: `/api/listings`

| Method | Description | JSON body |
|--------|-------------|-----------|
| GET | Get all expenses | none |
| POST | Add an expense | `title`, `amount`, `category`, `description` |
| DELETE | Delete an expense | `id` |

Example POST body:

```json
{
  "title": "Lunch",
  "amount": 120,
  "category": "food",
  "description": "College canteen"
}
```

### Fields

| Field | Type | Rules |
|-------|------|-------|
| `title` | String | Required |
| `amount` | Number | Required, greater than 0 |
| `category` | String | Required: `food`, `entertainment` or `bill` |
| `description` | String | Up to 50 characters. Send `""` if there is none |