import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    car: {type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Car'},
    user: {type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User'},
    owner: {type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User'},
    pickupDate: {type: Date, required: true},
    returnDate: {type: Date, required: true},
    price: {type: Number, required: true},
    status : {type: String, enum: ['cancelled', 'pending', 'confirmed'], default: 'pending'}
}, {timestamps: true})
const Booking = mongoose.model('Booking',bookingSchema)
export default Booking