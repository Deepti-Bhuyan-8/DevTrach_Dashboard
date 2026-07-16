import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Navigation from '../components/Navigation'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import Analytics from '../components/Analytics'
import '../styles/DashboardPage.css'

const API = process.env.REACT_APP_API_URL || 'http://localhost:8080/api'

function DashboardPage() {
  const [tasks, setTasks] = useState([])
  const [filteredTasks, setFilteredTasks] = useState([])
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const navigate = useNavigate()

  const token = localStorage.getItem('token')
  const username = localStorage.getItem('username')

  useEffect(() => {
    if (!token) {
      navigate('/login')
      return
    }
    fetchTasks()
  }, [])

  useEffect(() => {
    applyFilter()
  }, [filter, tasks])

  const fetchTasks = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setTasks(response.data || [])
      setError('')
    } catch (err) {
      setError('Failed to load tasks')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const applyFilter = () => {
    if (filter === 'ALL') {
      setFilteredTasks(tasks)
    } else {
      setFilteredTasks(tasks.filter(task => task.status === filter))
    }
  }

  const handleAddTask = async (taskData) => {
    try {
      const response = await axios.post(`${API}/tasks`, taskData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setTasks([...tasks, response.data])
      setShowForm(false)
      setError('')
    } catch (err) {
      setError('Failed to create task')
      console.error(err)
    }
  }

  const handleUpdateTask = async (taskId, taskData) => {
    try {
      const response = await axios.put(`${API}/tasks/${taskId}`, taskData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setTasks(tasks.map(task => task.id === taskId ? response.data : task))
      setEditingTask(null)
      setError('')
    } catch (err) {
      setError('Failed to update task')
      console.error(err)
    }
  }

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return

    try {
      await axios.delete(`${API}/tasks/${taskId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setTasks(tasks.filter(task => task.id !== taskId))
      setError('')
    } catch (err) {
      setError('Failed to delete task')
      console.error(err)
    }
  }

  const handleStatusChange = (taskId, newStatus) => {
    const task = tasks.find(t => t.id === taskId)
    if (task) {
      handleUpdateTask(taskId, { ...task, status: newStatus })
    }
  }

  return (
    <div className="dashboard-container">
      <Navigation username={username} onLogout={() => navigate('/login')} />
      
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>My Tasks</h1>
          <button 
            className="btn-primary" 
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ New Task'}
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {showForm && (
          <TaskForm 
            onSubmit={handleAddTask}
            onCancel={() => setShowForm(false)}
          />
        )}

        <div className="dashboard-grid">
          <div className="main-section">
            <div className="filter-controls">
              <button 
                className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
                onClick={() => setFilter('ALL')}
              >
                All Tasks ({tasks.length})
              </button>
              <button 
                className={`filter-btn ${filter === 'TODO' ? 'active' : ''}`}
                onClick={() => setFilter('TODO')}
              >
                To Do ({tasks.filter(t => t.status === 'TODO').length})
              </button>
              <button 
                className={`filter-btn ${filter === 'IN_PROGRESS' ? 'active' : ''}`}
                onClick={() => setFilter('IN_PROGRESS')}
              >
                In Progress ({tasks.filter(t => t.status === 'IN_PROGRESS').length})
              </button>
              <button 
                className={`filter-btn ${filter === 'COMPLETED' ? 'active' : ''}`}
                onClick={() => setFilter('COMPLETED')}
              >
                Completed ({tasks.filter(t => t.status === 'COMPLETED').length})
              </button>
            </div>

            {loading ? (
              <div className="loading">Loading tasks...</div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <p>No tasks found. {filter !== 'ALL' && 'Try changing the filter.'}</p>
              </div>
            ) : (
              <TaskList 
                tasks={filteredTasks}
                onEdit={(task) => {
                  setEditingTask(task)
                  setShowForm(true)
                }}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            )}
          </div>

          <Analytics tasks={tasks} />
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
