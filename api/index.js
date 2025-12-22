import express from 'express'
import env from 'dotenv'
env.config()

const PORT = process.env.PORT
const app= express()

app.use('/',(req,res)=>{
    res.send('hello from server')
})

app.listen(PORT,()=>{
    console.log('server is running on PORT',PORT)
})