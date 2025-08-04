import { action, makeAutoObservable, observable } from 'mobx';
import { getNotes, postNotes } from './api';

export class NotesStore {
  notes: string[] = [];
  constructor() {
    makeAutoObservable(this, {
      notes: observable,
      addNote: action,
      loadNotes: action,
    });
  }

  loadNotes = () => {
    this.notes = getNotes();
  };
  saveNotes = () => {
    postNotes(this.notes);
  };
  addNote = (note: string) => {
    this.notes.push(note);
  };
}
