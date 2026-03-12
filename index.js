const express = require("express");
const app = express();
const port = 3000;

// Array to store items
const items = ["Apple", "Banana", "Orange"];

// Middleware to parse JSON request bodies
app.use(express.json());

// Serve static files from the public folder
app.use(express.static("public"));

// GET /items returns JSON array
app.get("/items", (req, res) => {
  res.json(items);
});

// POST /items adds new item to array
app.post("/items", (req, res) => {
  const newItem = req.body.item; // extract item from JSON body
  if (newItem) {
    items.push(newItem);
  }
  res.json(items); // return updated list
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
