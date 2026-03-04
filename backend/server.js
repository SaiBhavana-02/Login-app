require('dotenv').config()
const express = require('express')
const cors = require('cors')
const rateLimit = require('express-rate-limit')

const app = express()

app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 5000

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many login attempts. Try again later.' },
})

const USER = {
  username: 'admin',
  password: 'admin',
}

app.post('/login', loginLimiter, (req, res) => {
  const { username, password } = req.body

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required' })
  }

  if (username === USER.username && password === USER.password) {
    return res.status(200).json({
      message: 'Login successful',
      username: USER.username,
    })
  }

  return res.status(401).json({ message: 'Invalid credentials' })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})