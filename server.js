import express from "express";
import dotenv from "dotenv";
import route from "./routes/route.js";
import { conncectDb } from "./db/db.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// conect db
conncectDb();

// middleware
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the book store API",
  });
});

//routes
app.use("/api/v1/books", route);

//listen
app.listen(port, () => {
  console.log(`Server is listining on http://localhost:${port}`);
});
