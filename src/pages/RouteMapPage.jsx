import Card from '../components/Card'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

export default function RouteMapPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Optimized Route</h1>
          <p className="text-sm text-slate-500">Follow the suggested order of stops.</p>
        </div>
        <Link
          to="/courier/scan"
          className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700"
        >
          Go to QR Scan
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="md:col-span-2">
          <p className="text-xs font-semibold text-slate-600 mb-2">Delivery Route Map</p>
          <div className="h-64 rounded-2xl border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">
            Map with route and numbered stops (placeholder)
          </div>
        </Card>
        <Card>
          <p className="text-xs font-semibold text-slate-600 mb-2">Stops (in order)</p>
          <ol className="text-xs text-slate-700 space-y-1">
            <li>1. Istanbul, Kadıköy</li>
            <li>2. Istanbul, Üsküdar</li>
            <li>3. Istanbul, Beşiktaş</li>
            <li>4. Istanbul, Şişli</li>
          </ol>
          <Button className="w-full mt-3" variant="secondary">
            Mark Stop as Completed
          </Button>
        </Card>
      </div>
    </div>
  )
}
