const express = require('express')

const router = express.Router()

const {createUser, fetchUser, updateUser, deleteUser} = require('../controllers/user.controllers.js')

router.get('/users',fetchUser)

router.post('/users',createUser)

router.patch('/users/:id',updateUser)

router.delete('/users/:id',deleteUser)

module.exports = router

