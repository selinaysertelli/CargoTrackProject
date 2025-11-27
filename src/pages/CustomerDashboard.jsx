import { Link } from 'react-router-dom'
import Card from '../components/Card'
import { Table } from '../components/Table'
import { mockShipments } from '../data/mockShipments'

export default function CustomerDashboard() {
  const columns = [
    { header: 'Shipment ID', accessor: 'id' },
    { header: 'Recipient', accessor: 'recipient' },
    { header: 'Status', accessor: 'status' },
    { header: 'Date', accessor: 'date' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Customer Dashboard</h1>
          <p className="text-sm text-slate-500">
            Create new shipments and track your existing ones.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/customer/create-shipment"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700"
          >
            Create Shipment
          </Link>
          <Link
            to="/customer/track"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-slate-100 text-slate-800 text-sm font-medium hover:bg-slate-200"
          >
            Track Parcel
          </Link>
        </div>
      </div>

      <Card>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-700">Recent Shipments</h2>
          <span className="text-xs text-slate-400">Dummy data for prototype</span>
        </div>
        <Table columns={columns} data={mockShipments} />
      </Card>
    </div>
  )
}
