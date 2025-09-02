import express from "express";
import {getAllBooks, getBookById, createBook, updateBook, deleteBook} from "../controller/book-controler.js"

const route = express.Router();

// routes 

route.get("/get",getAllBooks);
route.get("/get/:id",getBookById);
route.post("/add",createBook);
route.put("/update/:id",updateBook);
route.delete("/delete/:id",deleteBook);

export default route;