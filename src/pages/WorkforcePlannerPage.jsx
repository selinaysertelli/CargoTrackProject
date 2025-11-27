import Card from '../components/Card'
import Button from '../components/Button'

const mockCouriers = [
  { name: 'Courier A', load: '12 stops' },
  { name: 'Courier B', load: '8 stops' },
  { name: 'Courier C', load: '15 stops' },
]

export default function WorkforcePlannerPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-slate-800">Workforce Planner</h1>
      <p className="text-sm text-slate-500">
        Adjust courier assignments based on delayed zones and workload.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <p className="text-xs font-semibold text-slate-600 mb-2">Delayed Shipment Zones</p>
          <div className="h-64 rounded-2xl border border-dashed border-slate-300 flex items-center justify-center text-xs text-slate-400">
            Map placeholder with highlighted zones
          </div>
        </Card>
        <Card>
          <p className="text-xs font-semibold text-slate-600 mb-2">Current Courier Load</p>
          <div className="space-y-2">
            {mockCouriers.map((c) => (
              <div
                key={c.name}
                className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs"
              >
                <span className="font-medium text-slate-700">{c.name}</span>
                <span className="text-slate-500">{c.load}</span>
              </div>
            ))}
          </div>
          <Button className="w-full mt-3" variant="secondary">
            Save Updated Plan (Mock)
          </Button>
        </Card>
      </div>
    </div>
  )
}
