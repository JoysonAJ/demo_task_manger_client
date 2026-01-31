import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { useContext, useState } from "react";
import { TaskUIContext } from "@/tasks/TaskContext";

export default function CreateTask() {
  const { addTask } = useContext(TaskUIContext);

  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="flex justify-center w-full bg-black text-white py-2 cursor-pointer rounded">
          Create new task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Create Task</DialogTitle>
          <DialogDescription>Add a new task to your list.</DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-2">
            <input
              placeholder="Enter task title"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError("");
              }}
              className="border p-2 rounded"
            />

            {error && <p className="text-sm text-red-500">{error}</p>}
          </div>

          <DialogFooter className="sm:justify-start py-4">
            <DialogClose asChild>
              <Button
                type="submit"
                className="w-full rounded-sm px-4 py-2 text-sm font-medium"
              >
                Create
              </Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // simple validation
    if (!title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      await addTask(title);
      setTitle("");
    } catch (error) {
      console.log("Error in the creating new task", error);
    }
  }
}
