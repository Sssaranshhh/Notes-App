const BASE_URL = "http://localhost:5000/notes";

export const fetchNotes = async () => {
  const res = await fetch(BASE_URL);
  if(!res.ok) throw new Error("Failed to fetch notes")
  return res.json();
}

export const addNote = async (note: {title: string; content: string}) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {"content-type": "application/json"},
    body: JSON.stringify(note),
  });
  if (!res.ok) throw new Error("Failed to add note");
  return res.json();
}

export const updateNote = async (
  id: string,
  note: {title: string; content: string}
) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {"content-type": "application/json"},
    body: JSON.stringify(note)
  })
   if (!res.ok) throw new Error("Failed to update note");
   return res.json();
}

export const deleteNote = async (id: string) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE"
  })
  if (!res.ok) throw new Error("Failed to delete note");
  return res.json();
}