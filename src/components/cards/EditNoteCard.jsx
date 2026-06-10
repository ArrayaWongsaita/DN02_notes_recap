import { useNavigate, useParams } from "react-router";
import { useEditNote, useNoteOne } from "../../hooks/useNote.hook";
import NoteForm from "../forms/NoteForm";

export default function EditNoteCard() {
  const { noteId } = useParams();
  const { data, isLoading, isError, error } = useNoteOne(noteId);
  const { mutate, isPending } = useEditNote(noteId);
  const navigate = useNavigate();

  if (isLoading) return <div>Loading . . .</div>;
  if (isError) return <div>Error {error.message}</div>;

  function onSubmit(data) {
    mutate(data, {
      onError: (err) => {
        console.log("err", err);
        alert("error นะจ๊ะ");
      },
      onSuccess: () => {
        navigate("/notes");
      },
    });
  }

  console.log("data", data);

  return (
    <div>
      <NoteForm defaultValue={data} onSubmit={onSubmit} isPending={isPending} />
    </div>
  );
}
