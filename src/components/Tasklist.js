import React from 'react';
import TaskItem from './Taskitem';

function TaskList({ tasks, deleteTask, toggleComplete }) {
  return (
    <>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        />
      ))}
    </>
  );
}

export default TaskList;
