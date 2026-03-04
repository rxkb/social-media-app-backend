const {fetchComments, createComments,updateComments,deleteComments} = require('../controllers/comment.controller.js')

const {authentificated, isCommentOwner, isCommentOwnerOrPostOwner} = require('../middlewares/auth.middlewares.js')

const express = require('express')

const router = express.Router()

router.get('/comments',authentificated,fetchComments) 

router.post('/comments',authentificated,createComments)  

router.delete('/comments/:id',authentificated,isCommentOwnerOrPostOwner,deleteComments)  

router.patch('/comments/:id',authentificated,isCommentOwner,updateComments) 

module.exports = router