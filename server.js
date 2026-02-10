const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/contact", (req, res) => {
  res.send("Contact me at: 123-456-7890");
});

app.listen(3000);
