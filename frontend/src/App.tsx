import { useState } from "react";

type Note = {
  id: number;
  title: string;
  content: string;
};

export default function App() {
  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      title: "Title 1",
      content: "content 1",
    },
    {
      id: 2,
      title: "Title 2",
      content: "content 2",
    },
    {
      id: 3,
      title: "Title 3",
      content: "content 3",
    },
    {
      id: 4,
      title: "Title 4",
      content: "content 4",
    },
  ]);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const handleNoteClick = (note: Note) => {
    setSelectedNote(note);
    setTitle(note.title);
    setContent(note.content);
  };

  const handleAddNote = (event: React.FormEvent) => {
    event.preventDefault();

    const newNote: Note = {
      id: notes.length + 1,
      title: title,
      content: content,
    };
    setNotes([newNote, ...notes]);
    setTitle("");
    setContent("");
  };

  const handleUpdateNote = (event: React.FormEvent) => {
    event.preventDefault();

    if (!selectedNote) return;

    const updatedNote: Note = {
      id: selectedNote.id,
      title: title,
      content: content,
    };

    const updatedNoteList = notes.map((note) =>
      note.id === selectedNote.id ? updatedNote : note
    );

    setNotes(updatedNoteList);
    setTitle("");
    setContent("");
    setSelectedNote(null);
  };

  const handleCancel = () => {
    setTitle("");
    setContent("");
    setSelectedNote(null);
  };

  const deleteNote = (event: React.MouseEvent, noteId: number) => {
    event.stopPropagation();
    const updatedNotes = notes.filter((note) => note.id !== noteId);
    setNotes(updatedNotes);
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
            key={note.id}
            onClick={() => handleNoteClick(note)}
            className="nth-of-type-[4n+1]:bg-orange-50 nth-of-type-[4n+2]:bg-sky-50 nth-of-type-[4n+3]:bg-rose-50 nth-of-type-[4n]:bg-emerald-50 w-full min-w-[250px] max-w-[350px] min-h-70 h-fit shadow-sm"
          >
            <div className="relative mb-5">
              <button
                className="absolute right-2 text-xl cursor-pointer"
                onClick={(event) => deleteNote(event, note.id)}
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
