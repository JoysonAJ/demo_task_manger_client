import { TaskUIContext } from '@/tasks/TaskContext';
import React, { useContext } from 'react'
import EmptyTask from './EmptyTask';
import TaskList from './TaskList';

export default function Home() {

  const { tasks } = useContext(TaskUIContext);

  return (
    <div>
      {
         tasks.length === 0 ? <EmptyTask /> : <TaskList />
      }
    </div>
  )
}
