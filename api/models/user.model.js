import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        min:3
    },
    email:{
        type:email,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        min:8
    },
    phone:{
        type:String,
        required:true,
        unique:true
    }

},{timestamps:true})

export const user = mongoose.model("User","userSchema") 