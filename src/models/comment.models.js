const Post = require('./post.models.js')

const User = require('./user.models.js')

const mongoose = require('mongoose')

const commentSchema = mongoose.Schema({

post:{
    type:mongoose.Schema.Types.ObjectId,
    ref:Post,
    required: true
},

author:{
    type:mongoose.Schema.Types.ObjectId,
    ref:User,
    required: true
},

content:{
    type:String,
    minLength: 3,
    required: true
}

},
{timestamps:true}
)

const Comment = mongoose.model('Comment', commentSchema) 
 
module.exports = Comment





