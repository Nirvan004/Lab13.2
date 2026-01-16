require("dotenv").config();
const express = require("express");
const connectDB = require("./db/connection");

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Digital Bookshelf API is running");
});

const PORT = process.env.PORT || 2004;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});