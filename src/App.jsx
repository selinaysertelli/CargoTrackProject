import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import CustomerLoginPage from './pages/CustomerLoginPage'
import CustomerDashboard from './pages/CustomerDashboard'
import CreateShipmentPage from './pages/CreateShipmentPage'
import TrackParcelPage from './pages/TrackParcelPage'
import DeliveryConfirmationPage from './pages/DeliveryConfirmationPage'
import CourierLoginPage from './pages/CourierLoginPage'
import CourierDashboard from './pages/CourierDashboard'
import RouteMapPage from './pages/RouteMapPage'
import QrScanPage from './pages/QrScanPage'
import ManagerLoginPage from './pages/ManagerLoginPage'
import ManagerDashboard from './pages/ManagerDashboard'
import WorkforcePlannerPage from './pages/WorkforcePlannerPage'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 px-4 py-6 max-w-6xl mx-auto w-full">
        <Routes>
          <Route path="/" element={<Navigate to="/customer/login" replace />} />
          <Route path="/customer/login" element={<CustomerLoginPage />} />
          <Route path="/customer/dashboard" element={<CustomerDashboard />} />
          <Route path="/customer/create-shipment" element={<CreateShipmentPage />} />
          <Route path="/customer/track" element={<TrackParcelPage />} />
          <Route path="/customer/delivery-confirmation" element={<DeliveryConfirmationPage />} />
          <Route path="/courier/login" element={<CourierLoginPage />} />
          <Route path="/courier/dashboard" element={<CourierDashboard />} />
          <Route path="/courier/route" element={<RouteMapPage />} />
          <Route path="/courier/scan" element={<QrScanPage />} />
          <Route path="/manager/login" element={<ManagerLoginPage />} />
          <Route path="/manager/dashboard" element={<ManagerDashboard />} />
          <Route path="/manager/workforce" element={<WorkforcePlannerPage />} />
          <Route path="*" element={<div className="text-center text-sm text-slate-500 mt-10">Page not found</div>} />
        </Routes>
      </main>
      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-200 mt-4">
        CargoTrack Prototype • Web Systems Lab
      </footer>
    </div>
  )
}

export default App
