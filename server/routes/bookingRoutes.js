import express from "express"
import { booking, changeBookingStatus, checkAvailable, getOwnerBookings, getUserBookings } from "../controller/bookingController"
import { auth } from "../middlewares/auth"
const bookingRouter = express.Router()
bookingRouter.post("/check-availability", checkAvailable)
bookingRouter.post('/', auth, booking)
bookingRouter.get('/users', auth , getUserBookings)
bookingRouter.get('/owners', auth , getOwnerBookings)
bookingRouter.put('/:bookingId', auth , changeBookingStatus)
export default bookingRouter