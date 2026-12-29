
import { useState } from "react";

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

function AddTaskForm({ onAdd }: AddTaskFormProps) {

  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim() === "") {
      return;
    }

    onAdd(title.trim());
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter your task..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button type="submit">
        Add Task
      </button>
    </form>
  );
}

export default AddTaskForm;
