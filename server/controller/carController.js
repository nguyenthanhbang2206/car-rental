import Car from "../models/Car.js";

export const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find({isAvaliable: true})
    res.json({success: true, cars})
  } catch (error) {
    res.json({success: false, message: error.message})
  }
};
