import { useNavigate } from "react-router";
import { useCreateNote } from "../../hooks/useNote.hook";
import NoteForm from "../forms/NoteForm";

export default function CreateNoteCard() {
  const { mutate, isPending } = useCreateNote();
  const navigate = useNavigate();
  function onSubmit(data) {
    console.log("data", data);

    mutate(data, {
      onError: (err) => {
        alert(err.message);
      },
      onSuccess: () => {
        navigate("/notes");
      },
    });
  }
  return (
    <div>
      <NoteForm onSubmit={onSubmit} isPending={isPending} />
    </div>
  );
}
