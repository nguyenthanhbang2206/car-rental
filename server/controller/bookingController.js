import Booking from "../models/Booking.js";
import Car from "../models/Car.js";

// check time
export const checkAvailable = async (car, pickupDate, returnDate) => {
  const bookings = await Booking.find({
    car,
    pickupDate: { $lte: returnDate },
    returnDate: { $gte: pickupDate },
  });
  return bookings.length === 0;
};

export const getAvailableCars = async (req, res) => {
  try {
    const { location, pickupDate, returnDate } = req.body;
    const cars = await Car.find({ location, isAvaliable: true });
    const availablePromises = cars.map(async (car) => {
      const isAvailable = await checkAvailable(car._id, pickupDate, returnDate);
      return { ...car._doc, isAvaliable: isAvailable };
    });
    let availableCars = await Promise.all(availablePromises);
    availableCars = availableCars.filter((car) => car.isAvaliable === true);
    res.json({ success: true, availableCars });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const booking = async (req, res) => {
  try {
    const userId = req.user._id;
    const { pickupDate, returnDate, car } = req.body;

    const isAvailable = await checkAvailable(car, pickupDate, returnDate);
    if (!isAvailable) {
      return res.json({ success: false, message: "Car is not available" });
    }
    const carData = await Car.findById(car);
    if (!carData) {
      return res.json({ success: false, message: "Car is not found" });
    }
    const picked = new Date(pickupDate);
    const returned = new Date(returnDate);
    const numberOfDays = Math.ceil((returned - picked) / (1000 * 60 * 60 * 24));
    const price = numberOfDays * carData.pricePerDay;
    const newBooking = await Booking.create({
      owner: carData.owner,
      user: userId,
      pickupDate,
      returnDate,
      price,
      car: carData
    });
    await newBooking.save();
    res.json({ success: true, message: "Car booked" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.user._id;
    const bookings = await Booking.find({ user: userId })
      .populate("car")
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getOwnerBookings = async (req, res) => {
  try {
    if (req.user.role !== "owner") {
      return res.json({ success: false, message: "Unauthorized" });
    }
    const bookings = await Booking.find({ owner: req.user._id })
      .populate("car user")
      .select("-user.password")
      .sort({ createdAt: -1 });
    res.json({ success: true, bookings });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const changeBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { bookingId } = req.params;
    if (req.user.role !== "owner") {
      return res.json({ success: false, message: "Unauthorized" });
    }
    const booking = await Booking.findById(bookingId);
    if (req.user._id.toString() !== booking.owner._id.toString()) {
      return res.json({ success: false, message: "Unauthorized" });
    }
    booking.status = status;
    await booking.save()
    res.json({ success: true, message: "change status successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
