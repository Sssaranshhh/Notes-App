import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import 'dotenv/config';
import noteRoutes from "./routes/notesRoute";
const app = express();
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log("Error connecting to MongDB due to", err));
app.get("/notes", noteRoutes);
app.use(express.json());
app.use(cors);
app.listen(5000, () => {
    console.log("Server is running at http://localhost:5000/");
});
//# sourceMappingURL=index.js.map