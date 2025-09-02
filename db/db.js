import mongoose from "mongoose";

export const conncectDb = async()=>{
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log("Connected to MongoDB auccessfully ");
  } catch (error) {
    console.log("error->",error);    
  }
  
}

