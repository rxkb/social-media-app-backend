const jwt = require('jsonwebtoken')

const dotenv = require('dotenv')

const Post = require('../models/post.models.js')

const Comment = require('../models/comment.models.js')

dotenv.config()

const authentificated = async (req,res,next) => {

    try{

     const {token} = req.headers  
     
     const {_id} =  jwt.verify(token,process.env.JWT_KEY)

     req._id = _id

     next()

    }catch(error){    

       return res.status(401).send('Authentication failed.')
        
    }
} 

const isOwner = (req,res,next) => {

if(req._id != req.params.id){

    return res.status(403).send('Authorization failed.')

}   

next() 

}

const isPostOwner = async (req,res,next) => {

    try{

    const {_id, author} = await Post.findById(req.params.id) 

    if(_id != req.params.id || author != req._id){

        return res.status(403).send('You\'re not the owner.')

    }

    next()

    }catch(error){

        console.log(error)

    }

}

const isCommentOwner = async (req,res,next) => {

try{

const comment = await Comment.findById(req.params.id)

if(!comment){

    return res.status(404).send('Unavailable comment.')

}

if(comment.author != req._id){

    return res.status(403).send('You\'re not allowed to update this post.')

}

next()

}catch(error){

    res.send(error.message) 

}

}

const isCommentOwnerOrPostOwner = async (req,res,next) => {

  try{

    
    const comment = await Comment.findById(req.params.id) 

    const post = await Post.findById(comment.post) 

    const author = req._id

    if(comment.author != author && post.author != author ){

        return res.status(403).send(' You\'re not the comment or post owner.')

    }
    
    next()

  } catch(error){
    console.log(error)
  } 
}

module.exports = {authentificated, isOwner, isPostOwner, isCommentOwner,isCommentOwnerOrPostOwner }