const express = require('express')

const router = express.Router()

const {fetchPosts,createPost,updatePost,deletePost,likePost} = require('../controllers/post.controllers.js')

router.get('/posts',fetchPosts)

router.post('/posts',createPost) 

router.patch('/posts/:id',updatePost)  

router.delete('/posts/:id',deletePost) 

router.post('/posts/like/:id',likePost)

module.exports = router 