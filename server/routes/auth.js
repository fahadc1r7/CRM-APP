const router = require('express').Router()
const bycrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const makeToken = (user)=> 
    jwt.sign({id:user._id},process.env.JWT_SECRET, {expiresIn:"7d"})

router.post('/register', async(req,res)=>{
    try{
        const {name, email, password} = req.body
        if (!name || !email || !password){
            return res.status(400).json({message:'All fields are required'})
        }
        if (await User.findOne({email})) {
            return res.status(400).json({message:'Email alredy registered'})
        }
        const hashed = await bycrypt.hash(password, 10)
        const user = await User.create({name, email, password:hashed})
        res.status(201).json({
            token:makeToken(user),
            user:{id:user._id, name:user.name, email:user.email}
        })
    }catch (err){
        res.status(500).json({message:err.message})
    }
})

router.post('/login', async(req, res)=>{
    try{
        const {email, password}= req.body
        const user = await User.findOne({email: email?.toLowerCase()})
        if (!user || !(await bycrypt.compare(password,user.password))){
            return res.status(401).json({message:'Invalid email or password'})
        }
        res.json({
            token:makeToken(user),
            user: {id:user._id, name:user.name, email:user.email}
        })
    } catch(err){
        res.status(500).json({message:err.message})
    }
})

module.exports = router