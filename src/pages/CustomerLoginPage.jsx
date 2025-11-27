import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

export default function CustomerLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please fill in both email and password.')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    navigate('/customer/dashboard')
  }

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-md">
        <h1 className="text-xl font-semibold mb-2 text-slate-800">Customer Login</h1>
        <p className="text-sm text-slate-500 mb-4">
          Sign in to create shipments and track your parcels.
        </p>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <Input
            label="Email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            helperText="Minimum 6 characters."
          />
          {error && <p className="text-xs text-red-500">{error}</p>}
          <Button type="submit" className="w-full mt-2">
            Login
          </Button>
        </form>
      </Card>
    </div>
  )
}
