import React from 'react'
import '../styles/TaskCard.css'

function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const getPriorityClass = (priority) => {
    return `priority-${priority.toLowerCase()}`
  }

  const getStatusClass = (status) => {
    return `status-${status.toLowerCase()}`
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className={`task-card ${getStatusClass(task.status)}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <span className={`status-badge ${getStatusClass(task.status)}`}>
          {task.status.replace('_', ' ')}
        </span>
        <span className="task-date">{formatDate(task.createdAt)}</span>
      </div>

      <div className="task-actions">
        <select 
          className="status-select"
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >
          <option value="TODO">To Do</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="COMPLETED">Completed</option>
        </select>
        <button 
          className="btn-edit"
          onClick={() => onEdit(task)}
          title="Edit task"
        >
          ✏️ Edit
        </button>
        <button 
          className="btn-delete"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  )
}

export default TaskCard
