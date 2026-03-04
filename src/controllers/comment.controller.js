const Comment = require('../models/comment.models.js')

const User = require('../models/user.models.js')

const Post = require('../models/post.models.js')

const fetchComments = async (req,res) => {

    try{

    const {post} = req.query 

    const  comment = await Comment.find({post}).populate('post','author content').populate('author','username')

    res.json({
        status:'success',
        data: comment 
    })

    }catch(error){

    res.status(500).json({
        status:'Failed',
        error
    })

    }

}

const createComments = async (req,res) =>{     
   
    try{

        const {post,content} = req.body

        const author = req._id
        
        const userExist = await User.findById(author)
        
        if(!userExist){
            return res.status(400).json({
                status:'Failed',
                message:'User doesn\'t exist.'
            })
        }

        const postExist = await Post.findById(post) 

        if(!postExist){
            return res.status(400).json({
                status:'Failed',
                message:'Post doesn\'t exist.'
            })
        }

        await Comment.create({post,author,content}) 
        
        return res.json({
            status:'success',
            message:'Comment created successfully'
        })

    }catch(error){

        return res.status(500).json({
            status:'FAILED',
            error
        })
   
    }
}

const deleteComments = async (req,res) =>{

    try{

      const {id} = req.params 
      
      await Comment.findByIdAndDelete(id)  

      res.json({
        status:'success',
        message:'Comment deleted successfully.'
      })

    }catch(error){
        
     res.status(500).json({
        status:'failed',
        error 
     })   

    }

}

const updateComments = async (req,res) => {
   
    try{

    const {id} = req.params
    
    const {content} = req.body 
    
    await Comment.findByIdAndUpdate(id,{content})
    
    res.json({
        status:'success',
        message:'Comment updated successfully'
    })

    }catch(error){

    res.status(500).json({
        status:'Failed',
        error
    })    

    }
}

module.exports = {fetchComments, createComments,updateComments,deleteComments}