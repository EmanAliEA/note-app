import './App.css';
import { observer } from 'mobx-react-lite';
import NewNoteInput from './NewNoteInput';
import { useRootState } from './RootStateContext';

const App = observer(() => {
  const { notesStore } = useRootState();
  return (
    <>
      <NewNoteInput addNote={notesStore.addNote} />
      <hr />
      <ul>
        {notesStore.notes?.map((note: string) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
      <hr />
      <button onClick={notesStore.saveNotes}>Save</button>
      <button onClick={notesStore.loadNotes}>Load</button>
    </>
  );
});

export default App;
