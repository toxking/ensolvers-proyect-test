import React from "react";
import type { Note } from "../types";

interface NoteItemProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
  onToggleArchive: (note: Note) => void;
}

const NoteItem: React.FC<NoteItemProps> = ({
  note,
  onEdit,
  onDelete,
  onToggleArchive,
}) => {
  return (
    <div className="note-card">
      <div>
        <h3>{note.title}</h3>
        <p className="note-content">{note.content}</p>
      </div>
      <div className="note-categories">
        {note.categories.map((cat) => (
          <span key={cat.id} className="category-tag">
            {cat.name}
          </span>
        ))}
      </div>
      <div className="note-actions">
        <button className="btn-edit" onClick={() => onEdit(note)}>
          Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(note.id)}>
          Delete
        </button>
        <button
          className={note.archived ? "btn-unarchive" : "btn-archive"}
          onClick={() => onToggleArchive(note)}
        >
          {note.archived ? "Unarchive" : "Archive"}
        </button>
      </div>
    </div>
  );
};

export default NoteItem;
