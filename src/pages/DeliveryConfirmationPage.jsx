import { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'

export default function DeliveryConfirmationPage() {
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-lg space-y-4 text-center">
        <div className="mx-auto h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-2xl">
          ✓
        </div>
        <h1 className="text-xl font-semibold text-slate-800">Delivered Successfully</h1>
        <p className="text-sm text-slate-500">
          Your shipment has been delivered. Please rate your experience.
        </p>
        <form onSubmit={handleSubmit} className="space-y-3 text-left">
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-1">Rating</p>
            <div className="flex gap-1 text-xl">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className={'px-1 ' + (star <= rating ? 'text-yellow-400' : 'text-slate-300')}
                >
                  ★
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-600 mb-1">Feedback (optional)</p>
            <textarea
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
            />
          </div>
          <Button type="submit" className="w-full">
            Submit Feedback
          </Button>
          {submitted && (
            <p className="text-xs text-green-600 mt-1">Thank you for your feedback!</p>
          )}
        </form>
      </Card>
    </div>
  )
}
