import express from 'express'
import env from 'dotenv'
import { dbConnection } from './config/dbConnection.js'
env.config()
import authRouter from  "./routes/auth.routes.js"
const PORT = process.env.PORT
const app = express()
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use('/api/v1/auth', authRouter);

app.listen(PORT, async ()=>{
    console.log('server is running on PORT',PORT);
    await dbConnection();
})