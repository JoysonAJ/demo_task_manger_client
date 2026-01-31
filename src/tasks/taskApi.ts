import axios from "axios";
import type{ Task } from "@/tasks/task.type";

const API_URL = "http://localhost:8000/api/task";

export const fetchTasks = async (): Promise<Task[]> => {
  
  const res = await axios.get(`${API_URL}/`, {
    withCredentials: true,
  });
  
  return res.data.tasks;
};

export const createTask = async (title: string): Promise<Task> => {
  const res = await axios.post(API_URL, { title }, { withCredentials: true });
  return res.data.task;
};

export const toggleTaskStatus = async (id: string): Promise<Task> => {
  const res = await axios.patch(
    `${API_URL}/${id}`,
    {},
    { withCredentials: true }
  );

  return res.data.task; 
};


export const deleteTask = async (id: string): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`, {
    withCredentials: true,
  });
};
