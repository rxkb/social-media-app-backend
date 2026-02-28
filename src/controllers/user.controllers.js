const User = require('../models/user.models')

//create user
const createUser = async (req,res) => { 
    try{

    const {username, email, fullname,bio, profilePic} = req.body

    await User.create({username,email,fullname,bio,profilePic})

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

//read user
const fetchUser = async (req,res) => {
    try{
        const users = await User.find()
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

//update user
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

//delete user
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

module.exports = {createUser, fetchUser, updateUser, deleteUser}
