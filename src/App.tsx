
import type { Task } from "./types/task";

import Header from "./components/Header.tsx";
import TaskBoard from "./components/TaskBoard.tsx";
import useLocalStorage from "./hooks/useLocalStorage.ts";

import "./App.css";

function App() {

  // Store tasks in Local Storage
  const [tasks, setTasks] = useLocalStorage<Task[]>(
    "taskflow-tasks",
    []
  );

  // Add a new task
  const handleAddTask = (title: string) => {

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title,
      completed: false
    };

    setTasks((previousTasks) => [
      ...previousTasks,
      newTask
    ]);
  };

  // Mark task as completed or active
  const handleToggleTask = (id: string) => {

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete a task
  const handleDeleteTask = (id: string) => {

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  };

  // Count remaining tasks
  const remainingTasks = tasks.filter(
    (task) => !task.completed
  ).length;

  return (
    <div className="app">

      <Header remainingTasks={remainingTasks} />

      <TaskBoard
        tasks={tasks}
        onAdd={handleAddTask}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
      />

    </div>
  );
}

export default App;
