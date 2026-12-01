
import express from "express"
import { auth } from "../middlewares/auth.js"
import { addCar, changeRoleToOwner, deleteCar, getCarsOfOwner, getDashboardData, toggleAvailable } from "../controller/ownerController.js"
import upload from "../middlewares/multer.js"
const ownerRouter = express.Router()

ownerRouter.put("/role", auth, changeRoleToOwner)
ownerRouter.post("/cars",upload.single('image') , auth, addCar)
ownerRouter.get('/cars', auth, getCarsOfOwner)
ownerRouter.put('/cars/:carId/toggle-available', auth, toggleAvailable)
ownerRouter.delete('/cars/:carId', auth, deleteCar)
ownerRouter.get('/dashboard', auth, getDashboardData)
export default ownerRouter