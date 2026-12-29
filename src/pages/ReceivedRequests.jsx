
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import './ReceivedRequests.css'

function ReceivedRequests() {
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
        setError(
          err.response?.data?.message ||
          'Unable to load requests. Please check the backend server.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [])

  const pending = requests.filter(
    (item) => item.status === 'Pending'
  ).length

  const accepted = requests.filter(
    (item) => item.status === 'Accepted'
  ).length

  const rejected = requests.filter(
    (item) => item.status === 'Rejected'
  ).length

  const getName = (value) => {
    if (!value) return '—'
    if (typeof value === 'object') {
      return value.name || value._id || '—'
    }
    return String(value)
  }

  const handleViewDetails = (request) => {
    navigate('/request-details', {
      state: {
        request: {
          ...request,
          id: request._id,
          receiver: getName(request.receiver),
          food: getName(request.food),
          date: request.requestDate
            ? new Date(request.requestDate).toLocaleDateString()
            : '—',
        },
      },
    })
  }

  return (
    <div className="requests-page">
      <div className="page-heading">
        <div>
          <span className="page-subtitle">DONATION MANAGEMENT</span>
          <h1>Received Requests</h1>
          <p>Manage and review food donation requests from receivers.</p>
        </div>

        <div className="request-count">
          Total Requests <strong>{requests.length}</strong>
        </div>
      </div>

      <div className="request-stats">
        <div className="stat-card">
          <span>Total Requests</span>
          <h2>{requests.length}</h2>
          <small>All received requests</small>
        </div>

        <div className="stat-card pending-card">
          <span>Pending</span>
          <h2>{pending}</h2>
          <small>Awaiting your decision</small>
        </div>

        <div className="stat-card accepted-card">
          <span>Accepted</span>
          <h2>{accepted}</h2>
          <small>Ready for pickup process</small>
        </div>

        <div className="stat-card rejected-card">
          <span>Rejected</span>
          <h2>{rejected}</h2>
          <small>Requests not approved</small>
        </div>
      </div>

      <div className="requests-table-card">
        <div className="table-heading">
          <div>
            <h2>All Requests</h2>
            <p>Review the details of received donation requests.</p>
          </div>
        </div>

        {loading ? (
          <p>Loading requests...</p>
        ) : error ? (
          <p>{error}</p>
        ) : requests.length === 0 ? (
          <p>No donation requests found.</p>
        ) : (
          <div className="table-wrapper">
            <table className="requests-table">
              <thead>
                <tr>
                  <th>Receiver ID</th>
                  <th>Food ID</th>
                  <th>Quantity</th>
                  <th>Request Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request._id}>
                    <td className="receiver-name">
                      {getName(request.receiver)}
                    </td>
                    <td>{getName(request.food)}</td>
                    <td>{request.quantity}</td>
                    <td>
                      {request.requestDate
                        ? new Date(request.requestDate).toLocaleDateString()
                        : '—'}
                    </td>
                    <td>
                      <span className={`status-badge ${(request.status || 'pending').toLowerCase()}`}>
                        {request.status || 'Pending'}
                      </span>
                    </td>
                    <td>
                      <button
                        className="view-button"
                        type="button"
                        onClick={() => handleViewDetails(request)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default ReceivedRequests
