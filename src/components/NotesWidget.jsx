import { useStore } from "../store/useStore";

function NotesWidget() {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  return (
    <div>
      <h2>Notes</h2>

      <textarea
        rows="6"
        cols="40"
        value={notes}
        placeholder="Write your notes..."
        onChange={(e) => setNotes(e.target.value)}
      />

      <br />

      <button onClick={() => setNotes("")}>
        Clear Notes
      </button>
    </div>
  );
}

export default NotesWidget;