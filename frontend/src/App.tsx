import React, { useState, useEffect, useCallback } from "react";
import api from "./api";
import type { Note, Category } from "./types";
import NoteForm from "./components/NoteForm";
import NotesList from "./components/NotesList";
import Filters from "./components/Filters";

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [showArchived, setShowArchived] = useState(false);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const fetchNotes = useCallback(async () => {
    try {
      const params = {
        archived: showArchived,
        categoryId: selectedCategoryId || undefined,
      };
      const response = await api.get<Note[]>("/notes", { params });
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    }
  }, [showArchived, selectedCategoryId]);

  const fetchCategories = async () => {
    try {
      const response = await api.get<Category[]>("/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchNotes();
    fetchCategories();
  }, [fetchNotes]);

  const handleNoteCreated = (note: Note) => {
    if (note.archived === showArchived) {
      setNotes((prevNotes) => [note, ...prevNotes]);
    }
    fetchCategories();
  };

  const handleNoteUpdated = (updatedNote: Note) => {
    if (updatedNote.archived !== showArchived) {
      setNotes((prevNotes) =>
        prevNotes.filter((note) => note.id !== updatedNote.id)
      );
    } else {
      setNotes((prevNotes) =>
        prevNotes.map((note) =>
          note.id === updatedNote.id ? updatedNote : note
        )
      );
    }
    setEditingNote(null);
    fetchCategories();
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/notes/${id}`);
      setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  const handleToggleArchive = async (note: Note) => {
    try {
      const updatedNote = { ...note, archived: !note.archived };
      await api.patch(`/notes/${note.id}`, { archived: updatedNote.archived });
      setNotes((prevNotes) => prevNotes.filter((n) => n.id !== note.id));
    } catch (error) {
      console.error("Error archiving note:", error);
    }
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
  };

  const clearEditing = () => {
    setEditingNote(null);
  };

  return (
    <div className="app-container">
      <section className="form-section">
        <h2>{editingNote ? "Edit Note" : "Create Note"}</h2>
        <NoteForm
          existingNote={editingNote}
          onNoteCreated={handleNoteCreated}
          onNoteUpdated={handleNoteUpdated}
          onClear={clearEditing}
        />
      </section>

      <section className="notes-section">
        <h1>My Notes</h1>
        <Filters
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onCategoryChange={setSelectedCategoryId}
          showArchived={showArchived}
          onToggleShowArchived={() => setShowArchived(!showArchived)}
        />
        <NotesList
          notes={notes}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleArchive={handleToggleArchive}
        />
      </section>
    </div>
  );
};

export default App;
