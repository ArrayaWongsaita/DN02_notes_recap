import { NotebookPen } from "lucide-react";
import { formatDate } from "../../utils/formatDate";
import { PenLine } from "lucide-react";
import { Link } from "react-router";

import DeleteNoteButton from "../buttons/DeleteNoteButton";

export default function NoteCard({ title, content, updatedAt, id }) {
  return (
    <div className="flex flex-col gap-3 border border-gray-400 p-4 border-l-4 border-l-green-700 rounded-lg">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-sm text-green-800 font-extrabold">
          <NotebookPen size={20} />
          <span>NOTE</span>
        </div>
        <div>
          <Link to={`/notes/${id}/edit`}>
            <button className="border border-gray-300 p-2 rounded ">
              <PenLine size={20} />
            </button>
          </Link>
          <DeleteNoteButton noteId={id} />
        </div>
      </div>
      <div className="flex-1">
        <h2 className="font-bold text-lg">{title}</h2>
        <p className="text-gray-600">{content}</p>
      </div>
      <div>
        <small>Updated {formatDate(updatedAt)}</small>
      </div>
    </div>
  );
}
