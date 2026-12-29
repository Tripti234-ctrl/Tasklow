
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <div className="task-card">

      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <span
        style={{
          textDecoration: task.completed
            ? "line-through"
            : "none"
        }}
      >
        {task.title}
      </span>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>

    </div>
  );
}

export default TaskCard;

