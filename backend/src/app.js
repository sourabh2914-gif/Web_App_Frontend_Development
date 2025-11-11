import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import itemsRoutes from './routes/items.js'
import errorHandler from './middleware/errorHandler.js'

dotenv.config()

const app = express()

app.use(express.json())
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }))

app.use('/api/auth', authRoutes)
app.use('/api/items', itemsRoutes)

app.use((req, res) => res.status(404).json({ message: 'Not Found' }))
app.use(errorHandler)

export default app
