import { useState } from "react";

const initialValue = {
  title: "",
  content: "",
};

export default function NoteForm({
  defaultValue = initialValue,
  onSubmit,
  isPending,
}) {
  const [title, setTitle] = useState(defaultValue.title);
  const [content, setContent] = useState(defaultValue.content);
  // const [errors, setErrors] = useState(initialValue);

  function handleSubmit(e) {
    e.preventDefault();

    // validate data

    onSubmit?.({ title, content });
    // undefined?.()
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="title"
        />
      </div>
      <div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          name=""
          id=""
          placeholder="content"
        ></textarea>
      </div>
      <button disabled={isPending}>{isPending ? "loading" : "submit"}</button>
    </form>
  );
}
