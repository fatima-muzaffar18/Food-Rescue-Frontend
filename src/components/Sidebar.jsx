
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">F</div>
        <div>
          <h2>Food Rescue</h2>
          <span>Saving food, sharing hope</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">WORKSPACE</p>

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <span>⌂</span> Dashboard
        </NavLink>

        <NavLink
          to="/received-requests"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <span>▤</span> Received Requests
        </NavLink>

        <NavLink
          to="/request-details"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <span>◉</span> Request Details
        </NavLink>

        <NavLink
          to="/request-status"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <span>◷</span> Request Status
        </NavLink>

        <NavLink
          to="/pickup-confirmation"
          className={({ isActive }) =>
            isActive ? 'sidebar-link active' : 'sidebar-link'
          }
        >
          <span>✓</span> Pickup Confirmation
        </NavLink>
      </div>

      <div className="sidebar-footer">
        <div className="profile-avatar">F</div>
        <div>
          <strong>Donor Account</strong>
          <span>Food Rescue Member</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
