import { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'

export default function QrScanPage() {
  const [status, setStatus] = useState('Not started')

  const handleScan = () => {
    setStatus('Scanning... (mock)')
    setTimeout(() => {
      setStatus('Delivery Confirmed for CT-1001')
    }, 800)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-slate-800">QR Code Scan</h1>
      <Card className="space-y-4">
        <div>
          <p className="text-sm font-semibold text-slate-700 mb-2">QR Code Area</p>
          <div className="h-40 rounded-2xl border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">
            QR code placeholder
          </div>
        </div>
        <div className="space-y-2">
          <Button onClick={handleScan} className="inline-flex items-center gap-2">
            <span>📷</span>
            <span>Scan Now (Open Camera)</span>
          </Button>
          <p className="text-xs text-slate-500">
            Your device camera will open when scanning begins. (Prototype message)
          </p>
          <p className="text-xs font-medium text-slate-700 mt-1">Status: {status}</p>
        </div>
      </Card>
    </div>
  )
}
