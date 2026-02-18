
import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectDB from './config/db.js'
import userRouter from './routes/userRoutes.js'

const app = express()
await connectDB

app.use(cors())
app.use(express.json())


app.use('/user', userRouter)

const PORT = process.env.PORT || 3000

app.listen(PORT, ()=>console.log('server running'))