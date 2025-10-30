import React, { useState, useEffect, useCallback } from "react";
import api from "../api";
import type { Note } from "../types";

interface NoteFormProps {
  existingNote: Note | null;
  onNoteCreated: (note: Note) => void;
  onNoteUpdated: (note: Note) => void;
  onClear: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({
  existingNote,
  onNoteCreated,
  onNoteUpdated,
  onClear,
}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoriesStr, setCategoriesStr] = useState("");

  const clearForm = useCallback(() => {
    setTitle("");
    setContent("");
    setCategoriesStr("");
    onClear();
  }, [onClear]);

  useEffect(() => {
    if (existingNote) {
      setTitle(existingNote.title);
      setContent(existingNote.content);
      setCategoriesStr(existingNote.categories.map((c) => c.name).join(", "));
    } else {
      clearForm();
    }
  }, [existingNote, clearForm]);

  const parseCategories = (str: string): string[] => {
    return str
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const categories = parseCategories(categoriesStr);
    const noteData = { title, content, categories };

    try {
      if (existingNote) {
        const response = await api.patch<Note>(
          `/notes/${existingNote.id}`,
          noteData
        );
        onNoteUpdated(response.data);
      } else {
        const response = await api.post<Note>("/notes", noteData);
        onNoteCreated(response.data);
      }
      clearForm();
    } catch (error) {
      console.error("Error saving note:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="categories">Categories (comma-separated)</label>
        <input
          id="categories"
          type="text"
          value={categoriesStr}
          onChange={(e) => setCategoriesStr(e.target.value)}
        />
      </div>
      <div className="form-buttons">
        <button type="submit" className="btn-submit">
          {existingNote ? "Update" : "Create"}
        </button>
        {existingNote && (
          <button type="button" className="btn-clear" onClick={clearForm}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default NoteForm;
