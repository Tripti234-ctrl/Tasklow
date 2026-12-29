
import type { Task } from "../types/task";
import TaskCard from "./TaskCard.tsx";

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskList({
  tasks,
  onToggle,
  onDelete
}: TaskListProps) {

  if (tasks.length === 0) {
    return (
      <p>No tasks found. Add a new task!</p>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
