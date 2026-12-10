require("dotenv").config();
const express = require("express");
const path = require('path')

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

const profile = [{ id: 1, name: "joe", email: "joe@gamil.com" }];

app.get("/", (req, res) => {
  res.json("My Week 2 API");
});

app.get("/uu", (req, res) => {
  res.sendFile(path.join(__dirname, "home", "index.html"));
});

app.get("/user", (req, res) => {
  if (profile.length === 0) {
    return res.status(404).json({ message: "not found" });
  }
  return res.status(200).json(profile);
});

app.post("/user", (req, res) => {
  if (!req.body) return res.status(400).json({ message: "field incomplete" });
  const newProfile = {
    id: profile[profile.length - 1].id + 1,
    name: req.body.name,
    email: req.body.email,
  };
  profile.push(newProfile);
  return res.status(201).json(newProfile);
});

app.get("/user:id", (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json(id);
});

app.use((req, res) => {
  return res.status(404).json({ message: "route not available" });
});

app.listen(PORT, () => {
  console.log(`server is listening to port ${PORT}`);
});
