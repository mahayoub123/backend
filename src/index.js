const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let products = [
  {
    id: uuidv4(),
    name: "Sample Product A",
    price: 19.99,
    description: "A demo item",
  },
  {
    id: uuidv4(),
    name: "Sample Product B",
    price: 29.99,
    description: "Another demo item",
  },
];

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.post("/api/products", (req, res) => {
  const { name, price, description } = req.body;
  const p = { id: uuidv4(), name, price, description };
  products.push(p);
  res.status(201).json(p);
});

app.put("/api/products/:id", (req, res) => {
  const id = req.params.id;
  const { name, price, description } = req.body;
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  products[idx] = { ...products[idx], name, price, description };
  res.json(products[idx]);
});

app.delete("/api/products/:id", (req, res) => {
  const id = req.params.id;
  products = products.filter((p) => p.id !== id);
  res.status(204).end();
});

// Simple demo auth (no persistence)
const users = [];
app.post("/api/auth/signup", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing" });
  users.push({ email, password });
  res.json({ success: true });
});
app.post("/api/auth/signin", (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid" });
  res.json({ token: "demo-token", email });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log("Server running on", PORT));
