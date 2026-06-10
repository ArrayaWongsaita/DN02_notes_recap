import { useNotes } from "../../hooks/useNote.hook";
import NoteCard from "../cards/NoteCard";

export default function NoteList() {
  const { data: notes, isLoading, isError, error } = useNotes();

  if (isLoading) return <div>Loading ...</div>;
  if (isError) return <div>Load error :{error.message}</div>;
  if (notes.length === 0) return <div>ยังไม่มี note</div>;

  // if (isLoading) return <LoadingSpinner />;
  // if (isError) return <NoteErrorState message={error.message} />;
  // if (notes.length === 0) return <NoteEmptyState />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {notes.map((note) => (
        <NoteCard key={note.id} {...note} />
      ))}
    </div>
  );
}
