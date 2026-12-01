
import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './config/db.js'
import userRouter from './routes/userRoutes.js'
import ownerRouter from './routes/ownerRoutes.js'
import connectCloudinary from './config/cloudinary.js'
import bookingRouter from './routes/bookingRoutes.js'
import carRouter from './routes/carRoutes.js'

const app = express()

await connectCloudinary()
await connectDB()

app.use(cors())
app.use(express.json())


app.use('/api/users', userRouter)
app.use('/api/owners', ownerRouter)
app.use('/api/bookings', bookingRouter)
app.use('/api/cars', carRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>console.log('server running'))