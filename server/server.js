import express from 'express'
import cors from 'cors'
import connectDB from './configs/db.js'
import userRouter from './routes/userRoutes.js' 
import mongoose from "mongoose";
import 'dotenv/config'
import chatRouter from './routes/ChatRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import creditRouter from './routes/creditRoutes.js';
import { striperWebhooks } from './controllers/webhooks.js';

const app = express();
await connectDB()

//Stripe Webhooks
app.post('/api/stripe', express.raw({type: 'application/json'}),
striperWebhooks)


//Middleware
app.use(cors())
app.use(express.json())

//Routes
app.get('/', (req,res) => res.send('Server is Live')) 
app.use('/api/user',userRouter);
app.use('/api/chat', chatRouter)
app.use('/api/message', messageRouter)
app.use('/api/credit', creditRouter)

const PORT = process.env.PORT  || 3000

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))