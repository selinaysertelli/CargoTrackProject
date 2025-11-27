import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

export default function ManagerLoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Please fill in all fields.')
      return
    }
    setError('')
    navigate('/manager/dashboard')
  }

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-md">
        <h1 className="text-xl font-semibold mb-2 text-slate-800">Manager Login</h1>
        <p className="text-sm text-slate-500 mb-4">
          Access KPIs, analytics and workforce planning tools.
        </p>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <Input
            label="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
