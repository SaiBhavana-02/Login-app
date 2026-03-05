import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    const savedUsername = localStorage.getItem('username')
    if (savedUsername) {
      setUsername(savedUsername)
    }
  }, [])

  const handleLogin = async e => {
    e.preventDefault()
    setError('')

    try {
      const response = await axios.post('https://login-app-kqnu.onrender.com/login', {
        username,
        password,
      })

      if (response.status === 200) {
        localStorage.setItem('username', username)
        navigate('/welcome')
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message)
      } else {
        setError('Server not reachable')
      }
    }
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: '10px' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        <div style={{ marginTop: '15px' }}>
          <button type="submit">Login</button>
        </div>
      </form>

      {error && (
        <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>
      )}
    </div>
  )
}

export default Login