import React, { useMemo } from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title } from 'chart.js'
import { Pie, Line } from 'react-chartjs-2'
import '../styles/Analytics.css'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement, Title)

function Analytics({ tasks }) {
  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter(t => t.status === 'COMPLETED').length
    const inProgress = tasks.filter(t => t.status === 'IN_PROGRESS').length
    const todo = tasks.filter(t => t.status === 'TODO').length
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0

    const highPriority = tasks.filter(t => t.priority === 'HIGH').length
    const mediumPriority = tasks.filter(t => t.priority === 'MEDIUM').length
    const lowPriority = tasks.filter(t => t.priority === 'LOW').length

    return {
      total,
      completed,
      inProgress,
      todo,
      completionRate,
      highPriority,
      mediumPriority,
      lowPriority
    }
  }, [tasks])

  const statusChartData = {
    labels: ['To Do', 'In Progress', 'Completed'],
    datasets: [
      {
        data: [stats.todo, stats.inProgress, stats.completed],
        backgroundColor: ['#ff9999', '#ffcc99', '#99ccff'],
        borderColor: ['#ff6666', '#ffaa33', '#3366ff'],
        borderWidth: 2
      }
    ]
  }

  const priorityChartData = {
    labels: ['Low', 'Medium', 'High'],
    datasets: [
      {
        data: [stats.lowPriority, stats.mediumPriority, stats.highPriority],
        backgroundColor: ['#99ff99', '#ffff99', '#ff9999'],
        borderColor: ['#66ff66', '#ffff33', '#ff6666'],
        borderWidth: 2
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  }

  return (
    <aside className="analytics-section">
      <div className="analytics-card">
        <h2>Overview</h2>
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.inProgress}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{stats.completionRate}%</div>
            <div className="stat-label">Completion Rate</div>
          </div>
        </div>
      </div>

      <div className="analytics-card">
        <h3>Status Distribution</h3>
        <div className="chart-container">
          <Pie data={statusChartData} options={chartOptions} />
        </div>
      </div>

      <div className="analytics-card">
        <h3>Priority Distribution</h3>
        <div className="chart-container">
          <Pie data={priorityChartData} options={chartOptions} />
        </div>
      </div>

      <div className="analytics-card">
        <h3>Priority Breakdown</h3>
        <div className="priority-breakdown">
          <div className="breakdown-item high">
            <span>🔴 High Priority</span>
            <span className="count">{stats.highPriority}</span>
          </div>
          <div className="breakdown-item medium">
            <span>🟡 Medium Priority</span>
            <span className="count">{stats.mediumPriority}</span>
          </div>
          <div className="breakdown-item low">
            <span>🟢 Low Priority</span>
            <span className="count">{stats.lowPriority}</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Analytics
