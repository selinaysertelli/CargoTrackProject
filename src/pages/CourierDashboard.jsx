import { useState } from 'react'
import Card from '../components/Card'
import { Table } from '../components/Table'
import { mockDeliveries } from '../data/mockDeliveries'
import Button from '../components/Button'
import { Link } from 'react-router-dom'

export default function CourierDashboard() {
  const [view, setView] = useState('desktop')

  const columns = [
    { header: 'Shipment ID', accessor: 'id' },
    { header: 'Recipient', accessor: 'recipient' },
    { header: 'Address', accessor: 'address' },
    { header: 'Status', accessor: 'status' },
  ]

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Courier Dashboard</h1>
          <p className="text-sm text-slate-500">
            Review your daily deliveries and start your route.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setView('desktop')}>
            Desktop Table
          </Button>
          <Button variant="secondary" onClick={() => setView('mobile')}>
            Mobile Cards
          </Button>
          <Link
            to="/courier/route"
            className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium shadow hover:bg-blue-700"
          >
            Start Route
          </Link>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h2 className="text-sm font-semibold text-slate-700 mb-2">Desktop View</h2>
          <Table columns={columns} data={mockDeliveries} />
        </Card>
        <Card>
          <h2 className="text-sm font-semibold text-slate-700 mb-2">Mobile View</h2>
          <div className="space-y-3">
            {mockDeliveries.map((d) => (
              <div
                key={d.id}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm"
              >
                <p className="font-semibold text-slate-800">{d.id}</p>
                <p className="text-xs text-slate-600">Recipient: {d.recipient}</p>
                <p className="text-xs text-slate-600">Address: {d.address}</p>
                <p className="text-xs font-medium text-blue-600 mt-1">{d.status}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
