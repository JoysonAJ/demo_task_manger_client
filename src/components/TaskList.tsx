import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TaskUIContext } from "@/tasks/TaskContext";
import { useContext } from "react";
import { Button } from "./ui/button";
import { CheckCircle2, Clock } from "lucide-react";
import DeleteTaskDialog from "./DeleteTaskDialog";
import CreateTask from "./CreateTask";

export default function TaskList() {
  const { tasks, removeTask, toggleTask } = useContext(TaskUIContext);

  return (
    <div className="space-y-4 w-1/2 pt-10 mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Your Tasks</h2>

        <div className="flex items-center gap-2">
          <CreateTask />
        </div>
      </div>

      <Table className=" ">
        <TableCaption>A list of your Tasks.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead className="">SI NO</TableHead>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tasks.map((task, index) => (
            <TableRow key={task._id}>
              <TableCell className="font-medium">{index + 1}</TableCell>
              <TableCell
                className={
                  task.completed
                    ? "line-through text-muted-foreground"
                    : "block"
                }
              >
                {task.title}
              </TableCell>

              <TableCell>
                <Button
                  variant={task.completed ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => {
                    toggleTask(task._id);
                  }}
                  className="flex items-center "
                >
                  {task.completed ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-green-600" />
                      Completed
                    </>
                  ) : (
                    <>
                      <Clock className="h-4 w-4 text-yellow-600" />
                      Pending
                    </>
                  )}
                </Button>
              </TableCell>

              <TableCell className="text-right">
                <DeleteTaskDialog onConfirm={() => removeTask(task._id)} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
