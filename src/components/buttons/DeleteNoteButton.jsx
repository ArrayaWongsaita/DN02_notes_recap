import { useDeleteNote } from "../../hooks/useNote.hook";

export default function DeleteNoteButton({ noteId }) {
  const { mutate, isPending } = useDeleteNote();

  function handleDeleteNote() {
    const isConfirm = confirm("แน่หรือพี่จ๋า");

    if (!isConfirm) return;

    mutate(noteId, {
      onError: (err) => {
        console.log("err", err);
        alert("Error จ้าาาา");
      },
    });
  }

  return (
    <button disabled={isPending} onClick={handleDeleteNote}>
      {isPending ? "Del ..." : "Del"}
    </button>
  );
}
