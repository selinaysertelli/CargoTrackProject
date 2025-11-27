import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

export default function CourierLoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!username || !password) {
      setError('Please fill in both fields.')
      return
    }
    setError('')
    navigate('/courier/dashboard')
  }

  return (
    <div className="flex items-center justify-center">
      <Card className="w-full max-w-md">
        <h1 className="text-xl font-semibold mb-2 text-slate-800">Courier Login</h1>
        <p className="text-sm text-slate-500 mb-4">
          View your daily delivery list and optimized routes.
        </p>
        <form className="space-y-3" onSubmit={handleSubmit}>
          <Input
            label="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            label="Password"
            required
            type="password"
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
