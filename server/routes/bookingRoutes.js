import express from "express"
import { booking, changeBookingStatus, getAvailableCars, getOwnerBookings, getUserBookings } from "../controller/bookingController.js"
import { auth } from "../middlewares/auth.js"
const bookingRouter = express.Router()

bookingRouter.post("/check-availability", getAvailableCars)
bookingRouter.post('/', auth, booking)
bookingRouter.get('/users', auth , getUserBookings)
bookingRouter.get('/owners', auth , getOwnerBookings)
bookingRouter.put('/:bookingId/status', auth , changeBookingStatus)
export default bookingRouter