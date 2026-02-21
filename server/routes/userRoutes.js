import express from "express"
import { getUserData, login, register } from "../controller/userController.js"
import { auth } from "../middlewares/auth.js"
const userRouter = express.Router()

userRouter.post('/register', register)
userRouter.post('/login', login)
userRouter.get('/profile', auth, getUserData)
export default userRouter