import mongoose from "mongoose";
const notesSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: String
});
export default mongoose.model("Note", notesSchema);
//# sourceMappingURL=notes.model.js.map