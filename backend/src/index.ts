import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import noteRoutes from "./routes/notesRoute.js";

const app = express();

// Middleware: must come BEFORE your routes
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" }));

// Routes
app.use("/notes", noteRoutes);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI!)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Error connecting to MongoDB due to", err));

// Start server
app.listen(5000, () => {
  console.log("Server is running at http://localhost:5000/");
});
