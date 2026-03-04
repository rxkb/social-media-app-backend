const User = require('../models/user.models')

const bcrypt = require('bcrypt') 

const jwt = require('jsonwebtoken')

const dotenv = require('dotenv') 

dotenv.config()

const signUpUser = async (req,res) => { 
    try{

    const {username, email, password,fullname,bio, profilePic} = req.body

    const encryptedPassword = await bcrypt.hash(password,10)

    await User.create({username,email,password:encryptedPassword,fullname,bio,profilePic})

    res.json({
        status:'OK',
        message:'user created'
    })

    }catch(error){
        res.status(500).json({
            status:'failed',
            error_message:error
        })
    }
}

const signInUser = async (req,res) => {

    try{
        const {email, password} = req.body 

        const user = await User.findOne({email})

        if(!user){
            return res.status(401).json({
                status:'FAILED',
                message:'Invalid credentials'
            })
        }

        const checkPwd = await bcrypt.compare(password, user.password) 

        if(!checkPwd){
            return res.json({
                status:'FAILED',
                message:'Invalid credentials'
            })
        }

        const {_id} = user

        const token = await jwt.sign({_id},process.env.JWT_KEY,{expiresIn: 24*60*60})

        res.json({
            status:'SUCCESS',
            message:'User logged successfully',
            token
        })

    }catch(error){

        res.status(500).json({ 
            status:'Failed',
            error 
        })

    }

}


const fetchUser = async (req,res) => {
    try{
        const users = await User.find().select('username fullname bio profilePic -_id')
        res.json({
            status:'success',
            data:users
        })
    }catch(error){
        console.log(error)
        res.status(500).json({
            status:'failed'
        })
    }
}


const updateUser = async (req,res) => {

    try{

    const {id} = req.params

    const {fullname,bio} = req.body

    await User.findByIdAndUpdate(id,{fullname,bio})

    res.json({
        status:'success',
        message:'User updated successfully'
    })  
    
    }catch(error){
        console.log(error)
        res.status(500).json({
            status:'failed'
        })
    }  

}


const deleteUser = async (req,res) => {
    
    try{
        const {id} = req.params
        await User.findByIdAndDelete(id)
        res.json({
            status:'OK',
            message:'User deleted successfuly'
        })
    }catch(error){
        console.log(error)
        res.status(500).json({
            status:'failed'
        })
    }

}

module.exports = {signUpUser, fetchUser, signInUser,updateUser, deleteUser}
