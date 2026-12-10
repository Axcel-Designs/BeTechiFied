require('dotenv').config()
const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

const profile = []

app.get("/", (req, res) => {
  res.json("My Week 2 API");
});

app.get('/user',(req,res)=>{
  return res.status(200).json(profile)
})

// app.post("/user", (req, res) => {
//   if(req.body)
// });

app.get("/user:id", (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).json(id)
});


app.listen(PORT, () => {
  console.log(`server is listening to port ${PORT}`);
});
