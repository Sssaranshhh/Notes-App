import express from "express";
import Note from "../models/notes.model.js";
const router = express.Router();
router.post("/", async (req, res) => {
    const notes = await Note.create(req.body);
    res.json(notes);
});
router.get("/", async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
});
router.put("/:id", async (req, res) => {
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedNote);
});
router.delete("/:id", async (req, res) => {
    const updatedNote = await Note.findByIdAndDelete(req.params.id);
    res.json(updatedNote);
});
export default router;
//# sourceMappingURL=notes.route.js.map