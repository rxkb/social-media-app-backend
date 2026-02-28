const Post = require('../models/post.models.js')

const fetchPosts = async (req,res) => {
    
    try{

    const {id} = req.query 

    const posts = await Post.find({author:id})

    res.json({
        status:'success',
        data:posts
    })
    
    }catch(error){
        res.status(500).json({
            status:'failed',
            error
        })
    }
}

const createPost = async (req,res) => {

    try{
        const {author,content} = req.body 

        await Post.create({author,content})

        res.json({
            status:'success',
            message:'Post created successfully'
        })

    }catch(error){
        res.status(500).json({
            status:'failed',
            error
        })
    }
}

const updatePost = async (req,res) => {

    try{
        const {id} = req.params 

        const {content} = req.body

        await Post.findByIdAndUpdate(id,{content})

        res.json({
            status:'success',
            message:'Post updated successfully'
        })

    }catch(error){
        res.status(500).json({
            status:'failed',
            error
        })
    }
}

const deletePost = async (req,res) => {

    try{

      const {id} = req.params 
      
      await Post.findByIdAndDelete(id)

      res.json({

        status:'success',
        message:'Post deleted successfully'

      })

    }catch(error){

        res.status(500).json({

        status:'failed',
        error
        })

    }

}

const likePost = async (req,res) =>{

    try{
    
    const {id} = req.params 

    const {userId} = req.body

    const post = await Post.findById(id)

    if(!post){
        res.status(400).json({
            status:'FAILED',
            message:'Post not found'
        })
    }

    const alreadyLiked = post.some(id => id.toString() == userId)
    
    if(!alreadyLiked){

        post.likes.push(userId)

    }else{

        post.likes.filter(id => id.toString() != userId)

    }   

    await post.save() 

    res.json({
        status:'SUCCESS',
        message:`Post ${ alreadyLiked ? 'unliked': 'liked'} successfully`
    })

    } catch(error){
        res.status(500).json({
            status:'Failed',
            error
        })
    }
}

module.exports = {fetchPosts,createPost,updatePost,deletePost,likePost}

