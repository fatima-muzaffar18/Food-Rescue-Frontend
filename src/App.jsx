
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import ReceivedRequests from './pages/ReceivedRequests'
import RequestDetails from './pages/RequestDetails'
import RequestStatus from './pages/RequestStatus'
import PickupConfirmation from './pages/PickupConfirmation'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="dashboard-layout">

        <Sidebar />

        <main className="main-content">
          <Routes>

            <Route
              path="/"
              element={<Dashboard />}
            />

            <Route
              path="/received-requests"
              element={<ReceivedRequests />}
            />

            <Route
              path="/request-details"
              element={<RequestDetails />}
            />

            <Route
              path="/request-status"
              element={<RequestStatus />}
            />

            <Route
              path="/pickup-confirmation"
              element={<PickupConfirmation />}
            />

          </Routes>
        </main>

      </div>
    </BrowserRouter>
  )
}

export default App
