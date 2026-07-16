import React from 'react'
import TaskCard from './TaskCard'
import '../styles/TaskList.css'

function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  )
}

export default TaskList
