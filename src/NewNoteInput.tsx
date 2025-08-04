import React, { useState } from 'react';
import { NotesStore } from './NotesStore';

interface Props {
  addNote: NotesStore['addNote'];
}

const NewNoteInput: React.FC<Props> = ({ addNote }) => {
  const [note, setNote] = useState('');
  const updateNote = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNote(e.target.value);
  };

  const onAddNoteClick = () => {
    if (!note) return;
    addNote(note);
    setNote('');
  };
  return (
    <div>
      <input
        type="text"
        placeholder="Note"
        name="note"
        value={note}
        onChange={updateNote}
      />
      <button onClick={onAddNoteClick}>Add note</button>
    </div>
  );
};

export default NewNoteInput;
