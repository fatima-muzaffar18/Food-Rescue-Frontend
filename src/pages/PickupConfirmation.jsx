
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import API from '../api/axios'
import './PickupConfirmation.css'

function PickupConfirmation() {
  const location = useLocation()

  const request = location.state?.request

  const [pickupStatus, setPickupStatus] = useState(
    request?.pickupStatus || 'Pending'
  )
  const [status, setStatus] = useState(
    request?.status || 'Accepted'
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleConfirmPickup = async () => {
    if (!request?._id && !request?.id) {
      setError('Request ID is missing. Please open a valid request.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const requestId = request._id || request.id

      const response = await API.put(
        `/api/requests/${requestId}/complete-pickup`
      )

      setPickupStatus(response.data.request.pickupStatus)
      setStatus(response.data.request.status)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to confirm pickup. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const getName = (value, fallback) => {
    if (!value) return fallback
    if (typeof value === 'object') return value.name || value._id || fallback
    return String(value)
  }

  return (
    <div className="pickup-page">
      <div className="page-heading">
        <div>
          <span className="page-subtitle">DONATION MANAGEMENT</span>
          <h1>Pickup Confirmation</h1>
          <p>Manage and confirm food donation pickups.</p>
        </div>
      </div>

      <div className="pickup-card">
        <div className="pickup-card-header">
          <div>
            <span className="details-label">PICKUP INFORMATION</span>
            <h2>Request #{request?._id || request?.id || 'New'}</h2>
          </div>

          <span className={`status-badge ${status.toLowerCase()}`}>
            {status}
          </span>
        </div>

        <div className="pickup-details">
          <div>
            <span>Receiver</span>
            <strong>{getName(request?.receiver, '—')}</strong>
          </div>

          <div>
            <span>Food Item</span>
            <strong>{getName(request?.food, '—')}</strong>
          </div>

          <div>
            <span>Quantity</span>
            <strong>{request?.quantity ?? '—'}</strong>
          </div>

          <div>
            <span>Pickup Status</span>
            <strong className={pickupStatus === 'Pending' ? 'pickup-pending' : ''}>
              {pickupStatus}
            </strong>
          </div>
        </div>

        <div className="pickup-message">
          <strong>Pickup Instructions</strong>
          <p>
            Please coordinate with the receiver to arrange
            the food pickup. Confirm the pickup after it is completed.
          </p>
        </div>

        {pickupStatus === 'Pending' && (
          <button
            className="confirm-pickup-button"
            type="button"
            disabled={loading || status !== 'Accepted'}
            onClick={handleConfirmPickup}
          >
            {loading ? 'Processing...' : 'Confirm Pickup'}
          </button>
        )}

        {pickupStatus === 'Picked Up' && (
          <p className="decision-message">
            Pickup has been completed successfully.
          </p>
        )}

        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  )
}

export default PickupConfirmation
