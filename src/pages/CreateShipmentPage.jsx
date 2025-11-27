import { useState } from 'react'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

export default function CreateShipmentPage() {
  const [form, setForm] = useState({
    senderName: '',
    senderAddress: '',
    senderPhone: '',
    recipientName: '',
    recipientAddress: '',
    recipientPhone: '',
    packageType: '',
    weight: '',
  })
  const [errors, setErrors] = useState({})
  const [barcode, setBarcode] = useState('')
  const [confirmed, setConfirmed] = useState(false)

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const validate = () => {
    const newErrors = {}
    const required = [
      'senderName',
      'senderAddress',
      'senderPhone',
      'recipientName',
      'recipientAddress',
      'recipientPhone',
      'packageType',
      'weight',
    ]
    required.forEach((f) => {
      if (!form[f]) newErrors[f] = 'Required'
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleGenerateBarcode = () => {
    if (!validate()) return
    const id = 'CT-' + Math.floor(Math.random() * 90000 + 10000)
    setBarcode(id)
    setConfirmed(false)
  }

  const handleConfirm = () => {
    if (!barcode) return
    setConfirmed(true)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-slate-800">Create Shipment</h1>
      <Card className="space-y-4">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-700">Sender Information</h2>
            <Input
              label="Name"
              required
              value={form.senderName}
              onChange={(e) => updateField('senderName', e.target.value)}
              error={errors.senderName}
            />
            <Input
              label="Address"
              required
              value={form.senderAddress}
              onChange={(e) => updateField('senderAddress', e.target.value)}
              error={errors.senderAddress}
            />
            <Input
              label="Phone"
              required
              value={form.senderPhone}
              onChange={(e) => updateField('senderPhone', e.target.value)}
              error={errors.senderPhone}
            />
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-700">Recipient Information</h2>
            <Input
              label="Recipient Name"
              required
              value={form.recipientName}
              onChange={(e) => updateField('recipientName', e.target.value)}
              error={errors.recipientName}
            />
            <Input
              label="Recipient Address"
              required
              value={form.recipientAddress}
              onChange={(e) => updateField('recipientAddress', e.target.value)}
              error={errors.recipientAddress}
            />
            <Input
              label="Recipient Phone"
              required
              value={form.recipientPhone}
              onChange={(e) => updateField('recipientPhone', e.target.value)}
              error={errors.recipientPhone}
            />
          </div>
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-700">Package Details</h2>
            <Input
              label="Package Type"
              required
              value={form.packageType}
              onChange={(e) => updateField('packageType', e.target.value)}
              error={errors.packageType}
            />
            <Input
              label="Weight (kg)"
              required
              type="number"
              value={form.weight}
              onChange={(e) => updateField('weight', e.target.value)}
              error={errors.weight}
            />
            <p className="text-xs text-slate-500">
              Please fill all required fields before generating a barcode.
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-3">
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-1">Step 1 — Generate Barcode</p>
              <Button onClick={handleGenerateBarcode}>Generate Barcode</Button>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-600 mb-1">Step 2 — Confirm Shipment</p>
              <Button variant="secondary" onClick={handleConfirm} disabled={!barcode}>
                Confirm Shipment
              </Button>
            </div>
          </div>
          <div className="text-sm text-slate-700">
            {barcode ? (
              <div className="space-y-1">
                <p>
                  <span className="font-semibold">Shipment ID:</span> {barcode}
                </p>
                <div className="inline-flex items-center justify-center rounded-lg border border-slate-400 px-4 py-2 text-xs tracking-[0.3em]">
                  ▓ ▓ ▓ ▓ ▓ ▓ ▓ ▓
                </div>
                {confirmed && (
                  <p className="text-xs text-green-600">Shipment created successfully (mock).</p>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No barcode yet.</p>
            )}
          </div>
        </div>
      </Card>
    </div>
  )
}
