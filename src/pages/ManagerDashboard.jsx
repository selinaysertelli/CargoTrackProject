import Card from '../components/Card'
import { mockKpi } from '../data/mockKpi'
import { Link } from 'react-router-dom'

export default function ManagerDashboard() {
  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Manager KPI Dashboard</h1>
          <p className="text-sm text-slate-500">
            Monitor on-time performance, delays, and courier workload.
          </p>
        </div>
        <Link
          to="/manager/workforce"
          className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700"
        >
          Open Workforce Planner
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <p className="text-xs font-semibold text-slate-600">On-time delivery rate</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">{mockKpi.onTimeRate}%</p>
        </Card>
        <Card>
          <p className="text-xs font-semibold text-slate-600">Delayed shipments</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">{mockKpi.delayedShipments}</p>
        </Card>
        <Card>
          <p className="text-xs font-semibold text-slate-600">Courier performance</p>
          <p className="text-2xl font-bold text-slate-900 mt-2">{mockKpi.courierPerformance}</p>
        </Card>
      </div>

      <Card className="space-y-4">
        <h2 className="text-sm font-semibold text-slate-700">Analytics Overview</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-1">Trend (Line Graph)</p>
            <div className="h-32 rounded-xl border border-slate-200 flex items-center justify-center text-xs text-slate-400">
              /\/\/\ (placeholder)
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-1">Volume (Bar Chart)</p>
            <div className="h-32 rounded-xl border border-slate-200 flex items-end justify-center gap-1 px-4 pb-2 text-xs text-slate-400">
              <div className="w-3 h-10 bg-slate-300 rounded" />
              <div className="w-3 h-16 bg-slate-400 rounded" />
              <div className="w-3 h-12 bg-slate-300 rounded" />
              <div className="w-3 h-20 bg-slate-500 rounded" />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-1">Zones (Heatmap)</p>
            <div className="h-32 rounded-xl border border-slate-200 grid grid-cols-4 grid-rows-3 gap-1 p-2">
              {Array.from({ length: 12 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded"
                  style={{ backgroundColor: i % 3 === 0 ? '#e5e7eb' : i % 3 === 1 ? '#cbd5f5' : '#94a3b8' }}
                />
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
