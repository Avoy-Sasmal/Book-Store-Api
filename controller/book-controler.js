import {Book} from "../models/model.js"

const getAllBooks = async (req, res) => {
  try {
   const allBooks = await Book.find()
   if(allBooks?.length > 0){
    res.status(200).json({
      success: true,
      message: "Books fetched successfully",
      data: allBooks
    })
   }else {
    res.status(404).json({
      success: false,
      message: "No books found",
      data: []
    })
   }
  } catch (error) {
    console.log(`Error in gettimg all books  -> ${error}`);
    res.status(500).json({
      success: false,
      message: "Error in getting all books",
      error: error.message
    })
  }
}
const getBookById = async (req, res) => {
  const getId = req.params.id;
  try {
    const book = await Book.findById(getId)
    if(book){
      res.status(200).json({
        success: true,
        message: "Book fetched successfully",
        data: book
      })
    }else {
      res.status(404).json({
        success: false,
        message: "Book not found",
        data: []
      })
    }
  } catch (error) {
    console.log(`Error in getting book by id  -> ${error}`);
    res.status(500).json({
      success: false,
      message: "Error in getting book by id",
      error: error.message
    })
  }
}
const createBook = async (req, res) => {
  const bookData = req.body;
  try {
    const newBook = await Book.create(bookData)
    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data: newBook
    })
  } catch (error) {
    console.log(`Error in book creation  -> ${error}`);
    res.status(500).json({
      success: false,
      message: "Book creation failed",
      error: error.message
    })
    
  }
}
const updateBook = async (req, res) => {
  const getId = req.params.id;
  const bookData = req.body;
  try {
    const updatedBook = await Book.findByIdAndUpdate(getId, bookData, {new: true})
    if(updatedBook){
      res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: updatedBook
      })
    }else {
      res.status(404).json({
        success: false,
        message: "Book not found",
        data: []
      })
    }
  }
   catch (error) {
    console.log(`Error in updating book by id  -> ${error}`);
    res.status(500).json({
      success: false,
      message: "Error in updating book by id",
      error: error.message
    })
  }
}
const deleteBook = async (req, res) => {
  const getId = req.params.id;  
  try {
    const deletedBook = await Book.findByIdAndDelete(getId)
    if(deletedBook){
      res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: deletedBook
      })
    }else {
      res.status(404).json({
        success: false,
        message: "Book not found",
        data: []
      })
    }
  } catch (error) {
    console.log(`Error in deleting book by id  -> ${error}`);
    res.status(500).json({
      success: false,
      message: "Error in deleting book by id",
      error: error.message
    })
  }
}

export {getAllBooks, getBookById, createBook, updateBook, deleteBook}