const express = require('express')

const router = express.Router()

const {authentificated} = require('../middlewares/auth.middlewares.js')

const {isOwner} = require('../middlewares/auth.middlewares.js')

const {signUpUser, fetchUser, signInUser,updateUser, deleteUser} = require('../controllers/user.controllers.js')

router.get('/users',authentificated,fetchUser)

router.post('/users/signup',signUpUser)

router.post('/users/signin',signInUser)

router.patch('/users/:id',authentificated,isOwner,updateUser)

router.delete('/users/:id',authentificated,isOwner,deleteUser)

module.exports = router

