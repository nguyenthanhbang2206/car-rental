import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import { v2 as cloudinary } from "cloudinary";

export const changeRoleToOwner = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    await User.findByIdAndUpdate(req.user._id, { role: "owner" });
    res.json({ success: true, message: "You can add car now" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const addCar = async (req, res) => {
  try {
    const imageFile = req.file;
    const { _id } = req.user;
    if (!imageFile) {
      return res.json({
        success: false,
        message: "Thumbnail not attached",
      });
    }
    const imageUpload = await cloudinary.uploader.upload(imageFile.path);
    const carData = await JSON.parse(req.body.carData);
    const newCar = await Car.create({
      ...carData,
      owner: _id,
      image: imageUpload.secure_url,
    });
    await newCar.save();
    res.json({ success: true, message: "Car added" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getCarsOfOwner = async (req, res) => {
  try {
    const cars = await Car.find({ owner: req.user._id });
    res.json({ success: true, message: cars });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
// toggle available
export const toggleAvailable = async (req, res) => {
  try {
    const userId = req.user._id;
    const { carId } = req.params;
    const car = await Car.findById(carId);
    if (car.owner.toString() !== userId.toString()) {
      return res.json({
        success: false,
        message: "You can not update this car",
      });
    }
    car.isAvaliable = !car.isAvaliable;
    await car.save();
    res.json({ success: true, message: "Update successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const deleteCar = async (req, res) => {
  try {
    const { _id } = req.user;
    const car = await Car.findById(req.params.carId);
    if (car.owner.toString() !== _id.toString()) {
      return res.json({
        success: false,
        message: "Not authorized",
      });
    }
    car.owner = null;
    car.isAvaliable = false;
    await car.save();
    res.json({ success: true, message: "delete successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const getDashboardData = async (req, res) => {
  try {
    const { _id, role } = req.user;
    if (role !== "owner") {
      return res.json({ success: false, message: "Unauthorized" });
    }
    const cars = await Car.find({ owner: _id });
    const bookings = await Booking.find({ owner: _id })
      .populate("car")
      .sort({ createdAt: -1 });

    const pendingBookings = await Booking.find({
      owner: _id,
      status: "pending",
    });
    const completedBookings = await Booking.find({
      owner: _id,
      status: "confirmed",
    });
    const monthlyRevenue = bookings
      .slice()
      .filter((booking) => booking.status === "confirmed")
      .reduce((acc, booking) => acc + booking.price, 0);
    const dashboardData = {
      totalCars: cars.length,
      totalBookings: bookings.length,
      pendingBookings: pendingBookings.length,
      completedBookings: completedBookings.length,
      recentBookings: bookings.slice(0, 3),
      monthlyRevenue,
    };
    res.json({success: true, dashboardData})
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
