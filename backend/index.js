import express, { response } from "express";
import { mongoDBURL, PORT } from "./config.js";
import mongoose from "mongoose";
const app = express();
import booksRoutes from "./routes/booksRoutes.js";
import cors from "cors";

//middleware for parsing request body
app.use(express.json());

//middleware for handling CORS policy
//option 1: open for all origins
app.use(cors());

//optionpx tailwindcss init -pn 2: restrict to specific origin
// app.use(
//   cors({
//     origin: "http://localhost:3000",
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );

app.get("/", (req, res) => {
  console.log("Hello from backend");
  return res.status(234).send("Welcome to the BookStore backend!");
});

//using express router middleware
app.use("/books", booksRoutes);
mongoose
  .connect(mongoDBURL)
  .then(() => {
    console.log("Connected to MongoDB successfully");
    app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.log(error);
  });
