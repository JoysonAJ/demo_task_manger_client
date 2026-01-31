import {
  createTask,
  deleteTask,
  toggleTaskStatus,
  fetchTasks,
} from "./taskApi";
import type { Task } from "@/tasks/task.type";
import { createContext, useEffect, useState } from "react";

type TaskContextType = {
  tasks: Task[];
  loading: boolean;
  error: string | null;

  addTask: (title: string) => Promise<void>;
  toggleTask: (id: string) => Promise<void>;
  removeTask: (id: string) => Promise<void>;

//   pendingTasks: Task[];
//   completedTasks: Task[];
};

// eslint-disable-next-line react-refresh/only-export-components
export const TaskUIContext = createContext<TaskContextType>(
  {} as TaskContextType
);

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /* Initial load */
  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <TaskUIContext.Provider
      value={{
        addTask,
        removeTask,
        toggleTask,
        tasks,
        error,
        loading

      }}
    >
      {children}
    </TaskUIContext.Provider>
  );

  async function loadTasks() {
    setLoading(true)
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch(error) {
      console.log('error',error);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }

  /* Create task */
  async function addTask(title: string) {
    try {
      const task = await createTask(title);
      setTasks((prev) => [task, ...prev]);

    } catch {
      setError("Failed to create task");
    }
  }

  /* Toggle task status */
  async function toggleTask(id: string) {
    
    try {
      const updatedTask = await toggleTaskStatus(id);
      setTasks(prev =>
        prev.map(task =>
          task._id === id ? { ...task, ...updatedTask } : task
        )
      );
    } catch {
      setError("Failed to update task");
    }
  }

  /* Delete task */
  async function removeTask(id: string) {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch {
      setError("Failed to delete task");
    }
  }
};
