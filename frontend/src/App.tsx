import { useState, useEffect } from "react";
import {fetchNotes, addNote, updateNote, deleteNote} from "./api";

type Note = {
  _id: string;
  title: string;
  content: string;
};

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  useEffect(() => {
    const loadNotes = async () => {
      const data = await fetchNotes();
      setNotes(data);
    };
    loadNotes();
  }, [])

  const handleNoteClick = (note: Note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  const handleAddNote = async (event: React.FormEvent) => {
    event.preventDefault();

    const newNote = await addNote({
      title: title,
      content: content,
    });

    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  };

  const handleUpdateNote = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!selectedNote) return;

    const updated = await updateNote(selectedNote._id, {title, content});
    setNotes(notes.map((n) => (n._id === updated._id ? updated : n)));

    setTitle("");
    setContent("");
    setSelectedNote(null);
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setSelectedNote(null);
  };

  const handleDeleteNote = async (event: React.MouseEvent, note_id: string) => {
    event.stopPropagation();
    await deleteNote(note_id)
    setNotes(notes.filter((n) => n._id !== note_id));
  };

  return (
    <main className="flex flex-col lg:flex-row bg-stone-50 text-gray-800">
      <form
        onSubmit={(event) =>
          selectedNote ? handleUpdateNote(event) : handleAddNote(event)
        }
        className="flex flex-col bg-white border-b h-min lg:border-r lg:border-b-0 border-gray-200 w-full lg:w-64  lg:h-screen sticky top-0 left-0 p-6 lg:p-0"
      >
        <input
          type="text"
          placeholder="title"
          value={title}
          onChange={(event) => {
            setTitle(event.target.value);
          }}
          required
          className="border-1 m-6 p-2 rounded-md"
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={(event) => {
            setContent(event.target.value);
          }}
          rows={10}
          className="border-1 m-6 p-2 rounded-md"
        ></textarea>

        {selectedNote ? (
          <div>
            <button
              type="submit"
              onClick={handleUpdateNote}
              className="bg-green-500 hover:bg-green-600 m-6 p-2 text-white rounded-md cursor-pointer"
            >
              Submit
            </button>
            <button
              onClick={handleCancel}
              className="bg-red-500 hover:bg-red-600 m-6 p-2 text-white rounded-md cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="submit"
            className="bg-amber-500 hover:bg-amber-600 m-6 p-2 text-white rounded-md cursor-pointer"
          >
            Add Note
          </button>
        )}
      </form>

      <div className="grid grid-flow-row grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8 lg:gap-12 mt-4 lg:mt-10 m-4 md:m-6">
        {notes.map((note) => (
          <div
            key={note._id}
            onClick={() => handleNoteClick(note)}
            className="nth-of-type-[4n+1]:bg-orange-50 nth-of-type-[4n+2]:bg-sky-50 nth-of-type-[4n+3]:bg-rose-50 nth-of-type-[4n]:bg-emerald-50 w-full min-w-[250px] max-w-[350px] min-h-70 h-fit shadow-sm"
          >
            <div className="relative mb-5">
              <button
                className="absolute right-2 text-xl cursor-pointer"
                onClick={(event) => handleDeleteNote(event, note._id)}
              >
                x
              </button>
            </div>
            <h2 className="font-bold text-2xl text-center">{note.title}</h2>
            <p className="m-2">{note.content}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
