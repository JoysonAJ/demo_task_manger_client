import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import CreateTask from "./CreateTask"

export default function EmptyTask() {
  return (
    <Empty className="mt-20">
    <EmptyHeader className="text-center space-y-1">
      <EmptyTitle>No tasks found</EmptyTitle>
      <EmptyDescription>
        You don’t have any tasks yet. Start by creating one.
      </EmptyDescription>
    </EmptyHeader>

    <EmptyContent className="flex justify-center w-1/3 bg-black text-white py-2 cursor-pointer rounded">
      <CreateTask />
    </EmptyContent>
  </Empty>
  )
}
