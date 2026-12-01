import express from "express"
import { getAllCars } from "../controller/carController.js"
const carRouter =express.Router()

carRouter.get("/", getAllCars)
export default carRouter