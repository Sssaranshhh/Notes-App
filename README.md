# Notes App 📝

A full-stack Notes App built with **React (TypeScript)** for the frontend and **Node.js + Express + MongoDB (Mongoose)** for the backend. Users can **create, read, update, and delete notes**, with data persisted in a MongoDB database.  

---

## Features

- Create new notes with a title and content  
- View all notes in a responsive grid layout  
- Edit existing notes  
- Delete notes  
- Data is stored in **MongoDB Atlas**  
- Fully responsive layout using **Tailwind CSS**  

---

## Tech Stack

- **Frontend:** React + TypeScript, Tailwind CSS  
- **Backend:** Node.js, Express, TypeScript  
- **Database:** MongoDB (Atlas)  
- **Other:** Mongoose, CORS, dotenv  

---

## Folder Structure
backend/
├── src/
│ ├── index.ts # Server entry point
│ ├── routes/ # Express routes
│ │ └── notesRoute.ts
│ └── models/ # Mongoose models
│ └── notes.model.ts
frontend/
├── src/
│ ├── App.tsx # Main React component
│ └── api.ts # Frontend API calls
