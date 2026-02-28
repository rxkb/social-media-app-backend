const express = require('express')

const app = express()

const mongoose = require('mongoose')

const dotenv = require('dotenv')

dotenv.config() 

app.use(express.urlencoded({ extended: false }))

const userRouter = require('./src/routes/user.routes.js')

const postRouter = require('./src/routes/post.routes.js')

const commentRouter = require('./src/routes/comment.routes.js')

app.get('/',(req,res) => {
    res.json({
        message: 'SOCIAL MEDIA APP',
        date: new Date()
    })
})

app.use('', userRouter)

app.use('', postRouter)

app.use('',commentRouter)

mongoose.connect(process.env.MONGODB_URL)
.then(() =>{
    console.log('MongoDB connection: DONE')
    app.listen(process.env.PORT, ()=>{
    console.log(`Your server is ready on http://localhost:${process.env.PORT}`)
    })
}    
)
