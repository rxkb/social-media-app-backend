const {fetchComments, createComments,updateComments,deleteComments} = require('../controllers/comment.controller.js')

const express = require('express')

const router = express.Router()

router.get('/comments', fetchComments) 

router.post('/comments',createComments)  

router.delete('/comments/:id',deleteComments)  

router.patch('/comments/:id',updateComments) 

module.exports = router