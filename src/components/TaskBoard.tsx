
import { useState } from "react";

import type { Task } from "../types/task";
import AddTaskForm from "./AddTaskForm.tsx";
import TaskList from "./TaskList.tsx";

type Filter = "all" | "active" | "done";

interface TaskBoardProps {
  tasks: Task[];
  onAdd: (title: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskBoard({
  tasks,
  onAdd,
  onToggle,
  onDelete
}: TaskBoardProps) {

  const [filter, setFilter] = useState<Filter>("all");

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.completed;
    }

    if (filter === "done") {
      return task.completed;
    }

    return true;
  });

  return (
    <div className="task-board">

      <AddTaskForm onAdd={onAdd} />

      <div className="filters">

        <button onClick={() => setFilter("all")}>
          All
        </button>

        <button onClick={() => setFilter("active")}>
          Active
        </button>

        <button onClick={() => setFilter("done")}>
          Done
        </button>

      </div>

      <TaskList
        tasks={filteredTasks}
        onToggle={onToggle}
        onDelete={onDelete}
      />

    </div>
  );
}

export default TaskBoard;
