
import { useEffect, useState } from 'react'
import API from '../api/axios'
import './RequestStatus.css'

function RequestStatus() {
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
          'Unable to load request status.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [])

  const getName = (value) => {
    if (!value) return '—'
    if (typeof value === 'object') {
      return value.name || value._id || '—'
    }
    return String(value)
  }

  const formatDate = (date) => {
    if (!date) return '—'
    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })
  }

  const getStepClass = (request, step) => {
    if (step === 1) return 'completed'

    if (step === 2) {
      return ['Accepted', 'Completed'].includes(request.status)
        ? 'completed'
        : ''
    }

    if (step === 3) {
      return request.pickupStatus === 'Picked Up' ? 'completed' : ''
    }

    return ''
  }

  return (
    <div className="request-status-page">
      <div className="page-heading">
        <div>
          <span className="page-subtitle">DONATION MANAGEMENT</span>
          <h1>Request Status</h1>
          <p>Track the progress of your food donation requests.</p>
        </div>
      </div>

      {loading && <p>Loading request statuses...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && requests.length === 0 && (
        <div className="status-overview-card">
          <p>No donation requests found.</p>
        </div>
      )}

      {!loading && !error && requests.map((request) => (
        <div className="status-overview-card" key={request._id}>
          <div className="status-overview-header">
            <div>
              <span className="details-label">REQUEST TRACKING</span>
              <h2>Request #{request._id}</h2>
            </div>

            <span className={`status-badge ${request.status.toLowerCase()}`}>
              {request.status}
            </span>
          </div>

          <div className="status-information">
            <div>
              <span>Receiver</span>
              <strong>{getName(request.receiver)}</strong>
            </div>

            <div>
              <span>Food Item</span>
              <strong>{getName(request.food)}</strong>
            </div>

            <div>
              <span>Quantity</span>
              <strong>{request.quantity}</strong>
            </div>

            <div>
              <span>Request Date</span>
              <strong>{formatDate(request.requestDate)}</strong>
            </div>
          </div>

          <div className="tracking-section">
            <h3>Request Progress</h3>

            <div className={`tracking-step ${getStepClass(request, 1)}`}>
              <div className="tracking-icon">✓</div>
              <div>
                <strong>Request Submitted</strong>
                <p>Your donation request has been received.</p>
              </div>
            </div>

            <div className="tracking-line"></div>

            <div className={`tracking-step ${getStepClass(request, 2)}`}>
              <div className="tracking-icon">
                {getStepClass(request, 2) ? '✓' : '2'}
              </div>
              <div>
                <strong>Request {request.status === 'Rejected' ? 'Rejected' : 'Accepted'}</strong>
                <p>
                  {request.status === 'Pending'
                    ? 'Waiting for donor decision.'
                    : request.status === 'Rejected'
                    ? 'The donor rejected this request.'
                    : 'The donor accepted this request.'}
                </p>
              </div>
            </div>

            <div className="tracking-line"></div>

            <div className={`tracking-step ${getStepClass(request, 3)}`}>
              <div className="tracking-icon">
                {getStepClass(request, 3) ? '✓' : '3'}
              </div>
              <div>
                <strong>Pickup {request.pickupStatus === 'Picked Up' ? 'Completed' : 'Pending'}</strong>
                <p>
                  {request.pickupStatus === 'Picked Up'
                    ? 'Food pickup has been completed.'
                    : 'Food pickup is waiting for confirmation.'}
                </p>
              </div>
            </div>

            <div className="pickup-status-box">
              <span>Current Pickup Status</span>
              <strong>{request.pickupStatus || 'Pending'}</strong>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default RequestStatus
