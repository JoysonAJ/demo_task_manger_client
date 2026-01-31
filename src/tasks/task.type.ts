export type TaskStatus = "pending" | "completed";


export type Task = {
  _id: string;
  title: string;
  completed: boolean;
};
