const LOCAL_STORAGE_KEY = 'notes';
export const getNotes = (): string[] => {
  const notes = localStorage.getItem(LOCAL_STORAGE_KEY);
  return notes ? JSON.parse(notes) : [];
};

export const postNotes = (notes: string[]) => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(notes));
};
