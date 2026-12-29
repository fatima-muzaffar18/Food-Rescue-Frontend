
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()

  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await API.get('/api/requests')
        setRequests(response.data.requests || [])
      } catch (err) {
        setError('Unable to load dashboard statistics.')
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [])

  const totalRequests = requests.length

  const pendingRequests = requests.filter(
    (request) => request.status === 'Pending'
  ).length

  const acceptedRequests = requests.filter(
    (request) => request.status === 'Accepted'
  ).length

  const rejectedRequests = requests.filter(
    (request) => request.status === 'Rejected'
  ).length

  return (
    <div className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="page-subtitle">OVERVIEW</span>
          <h1>Dashboard</h1>
          <p>Welcome to your Food Rescue management workspace.</p>
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <span>Total Requests</span>
          <h2>{loading ? '...' : String(totalRequests).padStart(2, '0')}</h2>
          <p>All received requests</p>
        </div>

        <div className="dashboard-stat-card">
          <span>Pending Requests</span>
          <h2>{loading ? '...' : String(pendingRequests).padStart(2, '0')}</h2>
          <p>Waiting for your decision</p>
        </div>

        <div className="dashboard-stat-card">
          <span>Accepted Requests</span>
          <h2>{loading ? '...' : String(acceptedRequests).padStart(2, '0')}</h2>
          <p>Approved by donor</p>
        </div>

        <div className="dashboard-stat-card">
          <span>Rejected Requests</span>
          <h2>{loading ? '...' : String(rejectedRequests).padStart(2, '0')}</h2>
          <p>Declined requests</p>
        </div>
      </div>

      <div className="dashboard-welcome-card">
        <div>
          <span className="page-subtitle">FOOD RESCUE WORKSPACE</span>
          <h2>Manage Your Donation Requests</h2>
          <p>
            Review incoming food requests, make decisions,
            track request progress and confirm pickups.
          </p>

          <button
            type="button"
            onClick={() => navigate('/received-requests')}
          >
            View Received Requests
          </button>
        </div>

        <div className="dashboard-icon">♻</div>
      </div>

      <div className="dashboard-quick-links">
        <h2>Quick Actions</h2>

        <div className="quick-links-grid">
          <button onClick={() => navigate('/received-requests')}>
            <span>▤</span>
            <strong>Received Requests</strong>
            <small>Review donor requests</small>
          </button>

          <button onClick={() => navigate('/request-status')}>
            <span>◷</span>
            <strong>Request Status</strong>
            <small>Track request progress</small>
          </button>

          <button onClick={() => navigate('/pickup-confirmation')}>
            <span>✓</span>
            <strong>Pickup Confirmation</strong>
            <small>Manage food pickups</small>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
