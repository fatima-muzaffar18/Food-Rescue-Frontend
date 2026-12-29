
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import './RequestDetails.css'

function RequestDetails() {
  const location = useLocation()
  const navigate = useNavigate()

  const initialRequest = location.state?.request || {
    id: null,
    receiver: '—',
    food: '—',
    quantity: '—',
    date: '—',
    status: 'Pending',
    pickupStatus: 'Pending',
  }

  const [status, setStatus] = useState(initialRequest.status)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleDecision = async (decision) => {
    if (!initialRequest.id) {
      setError('Request ID is missing. Please open a real request.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await API.put(
        `/api/requests/${initialRequest.id}/${decision}`
      )

      setStatus(response.data.request.status)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update request. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handlePickup = () => {
    navigate('/pickup-confirmation', {
      state: {
        request: {
          ...initialRequest,
          _id: initialRequest.id,
          status,
          pickupStatus: initialRequest.pickupStatus || 'Pending',
        },
      },
    })
  }

  return (
    <div className="request-details-page">
      <div className="page-heading">
        <div>
          <span className="page-subtitle">DONATION MANAGEMENT</span>
          <h1>Request Details</h1>
          <p>View complete information about a donation request.</p>
        </div>
      </div>

      <div className="details-card">
        <div className="details-header">
          <div>
            <span className="details-label">REQUEST INFORMATION</span>
            <h2>Request #{initialRequest.id || 'New'}</h2>
          </div>

          <span className={`status-badge ${status.toLowerCase()}`}>
            {status}
          </span>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <span>Receiver Name</span>
            <strong>{initialRequest.receiver}</strong>
          </div>

          <div className="detail-item">
            <span>Food Item</span>
            <strong>{initialRequest.food}</strong>
          </div>

          <div className="detail-item">
            <span>Requested Quantity</span>
            <strong>{initialRequest.quantity}</strong>
          </div>

          <div className="detail-item">
            <span>Request Date</span>
            <strong>{initialRequest.date}</strong>
          </div>

          <div className="detail-item">
            <span>Request Status</span>
            <strong>{status}</strong>
          </div>

          <div className="detail-item">
            <span>Pickup Status</span>
            <strong>{initialRequest.pickupStatus || 'Pending'}</strong>
          </div>
        </div>

        <div className="details-note">
          <strong>Important Note</strong>
          <p>
            Review the request information before making your decision.
          </p>
        </div>

        <div className="request-actions">
          {status === 'Pending' && (
            <>
              <button
                className="accept-button"
                type="button"
                disabled={loading}
                onClick={() => handleDecision('accept')}
              >
                {loading ? 'Processing...' : 'Accept Request'}
              </button>

              <button
                className="reject-button"
                type="button"
                disabled={loading}
                onClick={() => handleDecision('reject')}
              >
                {loading ? 'Processing...' : 'Reject Request'}
              </button>
            </>
          )}

          {status === 'Accepted' && (
            <button
              className="accept-button"
              type="button"
              onClick={handlePickup}
            >
              Confirm Pickup
            </button>
          )}

          {status === 'Rejected' && (
            <p className="decision-message">
              Request has been rejected.
            </p>
          )}

          {status === 'Completed' && (
            <p className="decision-message">
              Pickup has already been completed.
            </p>
          )}
        </div>

        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  )
}

export default RequestDetails
