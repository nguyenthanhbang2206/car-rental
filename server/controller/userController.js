import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
const generateToken = (userId)=>{
    const payload = userId
    return jwt.sign(payload, process.env.JWT)
}
export const register = async (req, res)=>{
    try {
        const {name, email, password} = req.body 
        
        
        if(!name || !email || !password || password.length < 8 ){
            return res.json({success: false, message: 'All field are required'})
        }
        const userExist = await User.findOne({email})
        if(userExist){
            return res.json({success: false, message: 'Email already exist'})
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        const newUser = await User.create({name, email, password: hashedPassword})
        const token = generateToken(newUser._id.toString())
        return res.json({success: true, token})
    } catch (error) {
        return res.json({success: false, message: error.message})        
    }
}
export const login = async(req, res)=> {
    try {
        const {email, password} = req.body
        const user = await User.findOne({email})
        if(!user){
            return res.json({success: false, message: 'User not exist'})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.json({success: false, message: 'Account not exist'})
        }
        const token = generateToken(user._id.toString())
        return res.json({success: true, token})
    } catch (error) {
        return res.json({success: false, message: error.message})        
        
    }
}

export const getUserData = async(req, res)=>{
    try {
        const {user} = req
        res.json({success: true, user})
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}
