const express = require('express')

const router = express.Router()

const {fetchPosts,createPost,updatePost,deletePost,likePost,fetchAllPosts} = require('../controllers/post.controllers.js')

const {authentificated,isPostOwner} = require('../middlewares/auth.middlewares.js')

router.get('/posts',authentificated,fetchPosts)

router.get('/posts/all',authentificated,fetchAllPosts)

router.post('/posts',authentificated,createPost) 

router.patch('/posts/:id',authentificated,isPostOwner,updatePost)  

router.delete('/posts/:id',authentificated,isPostOwner,deletePost) 

router.post('/posts/like/:id',authentificated,likePost)

module.exports = router 