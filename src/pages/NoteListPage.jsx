import { Link } from "react-router";
import NoteList from "../components/list/NoteList";

export default function NoteListPage() {
  return (
    <div>
      <Link to="/notes/new">create</Link>
      <main>
        <NoteList />
      </main>
    </div>
  );
}
