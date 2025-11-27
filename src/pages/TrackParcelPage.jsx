import { useState } from 'react'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import ProgressBar from '../components/ProgressBar'

export default function TrackParcelPage() {
  const [shipmentId, setShipmentId] = useState('')
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('')
  const [estimate, setEstimate] = useState('')
  const [notifications, setNotifications] = useState(false)

  const handleTrack = () => {
    if (!shipmentId) return
    setProgress(70)
    setStatus('In Transit → Out for Delivery')
    setEstimate('Expected delivery: Tomorrow at 14:00')
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-slate-800">Track Parcel</h1>
      <Card className="space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-end">
          <div className="flex-1">
            <Input
              label="Shipment ID"
              required
              value={shipmentId}
              onChange={(e) => setShipmentId(e.target.value)}
            />
          </div>
          <Button onClick={handleTrack}>Track</Button>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-1">Delivery Progress</p>
            <ProgressBar value={progress} />
            {status && <p className="text-xs text-slate-500 mt-1">{status}</p>}
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">Map (placeholder)</p>
              <div className="h-40 rounded-xl border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">
                Map & route preview
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-600">Delivery Estimate</p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                {estimate || 'Tracking information will appear here.'}
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  className="rounded border-slate-300"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                />
                Enable SMS / Email notifications
              </label>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
