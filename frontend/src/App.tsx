import { useState } from "react";

export default function App() {
  const [notes, setNotes] = useState([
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

  return (
    <main className="flex flex-col lg:flex-row bg-stone-50 text-gray-800">
      <div className="flex flex-col bg-white border-b h-min lg:border-r lg:border-b-0 border-gray-200 w-full lg:w-64  lg:h-screen sticky top-0 left-0 p-6 lg:p-0">
        <input
          type="text"
          placeholder="title"
          required
          className="border-1 m-6 p-2 rounded-md"
        />
        <textarea
          placeholder="Content"
          rows={10}
          className="border-1 m-6 p-2 rounded-md"
        ></textarea>
        <button
          type="submit"
          className="bg-amber-500 hover:bg-amber-600 m-6 p-2 text-white rounded-md cursor-pointer"
        >
          Add Note
        </button>
      </div>

      <div className="grid grid-flow-row grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8 lg:gap-12 mt-4 lg:mt-10 m-4 md:m-6">
        {notes.map((note) => (
          <div
            key={note.id}
            className="nth-of-type-[4n+1]:bg-orange-50 nth-of-type-[4n+2]:bg-sky-50 nth-of-type-[4n+3]:bg-rose-50 nth-of-type-[4n]:bg-emerald-50 w-full min-w-[250px] max-w-[350px] min-h-70 h-fit shadow-sm"
          >
            <div className="relative mb-5">
              <button className="absolute right-2 text-xl cursor-pointer">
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
