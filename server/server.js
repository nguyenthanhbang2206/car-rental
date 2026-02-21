
import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './config/db.js'
import userRouter from './routes/userRoutes.js'
import ownerRouter from './routes/ownerRoutes.js'
import connectCloudinary from './config/cloudinary.js'
import bookingRouter from './routes/bookingRoutes.js'

const app = express()

await connectCloudinary()
await connectDB()

app.use(cors())
app.use(express.json())


app.use('/api/user', userRouter)
app.use('/api/owner', ownerRouter)
app.use('/bookings', bookingRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>console.log('server running'))