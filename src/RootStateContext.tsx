import { createContext, type ReactNode } from 'react';
import { NotesStore } from './NotesStore';
import React, { useContext } from 'react';

type RootStateContextType = {
  notesStore: NotesStore;
};

const RootStateContext = createContext({} as RootStateContextType);

const notesStore = new NotesStore();

type props = {
  children: ReactNode;
};
export const RootStateProvider: React.FC<props> = ({ children }) => {
  return (
    <RootStateContext.Provider value={{ notesStore }}>
      {children}
    </RootStateContext.Provider>
  );
};

export const useRootState = () => {
  return useContext(RootStateContext);
};
