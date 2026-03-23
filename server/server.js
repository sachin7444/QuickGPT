import express from 'express'
import cors from 'cors'
import connectDB from './configs/db.js'
import userRouter from './routes/userRoutes.js' 
import mongoose from "mongoose";
import 'dotenv/config'
import chatRouter from './routes/ChatRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import creditRouter from './routes/creditRoutes.js';
import { stripeWebhooks } from './controllers/webhooks.js';

const app = express();

// SHOULD BE:
try {
  await connectDB()
} catch (error) {
  console.error('Database connection failed:', error)
  process.exit(1)  // Exit if DB fails
}

//Stripe Webhooks
app.post('/api/stripe', express.raw({type: 'application/json'}),
stripeWebhooks)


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


const server = app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`)
  } else {
    console.error('Server error:', err)
  }
  process.exit(1)
})