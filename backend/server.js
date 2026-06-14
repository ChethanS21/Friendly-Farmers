// import express from 'express';
// import cors from 'cors';
// import 'dotenv/config';
// import { createServer } from 'http';
// import { Server } from 'socket.io';

// import connectDB from './config/mongodb.js';
// import connectCloudinary from './config/cloudinary.js';

// import userRouter from './routes/userRoute.js';
// import productRouter from './routes/productRoute.js';
// import cartRouter from './routes/cartRoute.js';
// import orderRouter from './routes/orderRoute.js';
// import deliveryPartnerRoutes from './routes/deliveryPartnerRoutes.js';
// import reviewRoutes from './routes/reviewRoutes.js'; // ✅ Added review routes

// // App config
// const app = express();
// const port = process.env.PORT || 4000;

// // Create HTTP server and Socket.IO instance
// const httpServer = createServer(app);
// const io = new Server(httpServer, {
//   cors: {
//     origin: '*', // ✅ Replace with frontend URL in production
//     methods: ['GET', 'POST']
//   }
// });

// // Connect to MongoDB and Cloudinary
// connectDB();
// connectCloudinary();

// // Middlewares
// app.use(express.json());
// app.use(cors());

// // API endpoints
// app.use('/api/user', userRouter);
// app.use('/api/product', productRouter);
// app.use('/api/cart', cartRouter);
// app.use('/api/order', orderRouter);
// app.use('/api/delivery', deliveryPartnerRoutes);
// app.use('/api/reviews', reviewRoutes); // ✅ Review endpoint

// // Test route
// app.get('/', (req, res) => {
//   res.send('API Working');
// });

// // Socket.IO functionality
// io.on('connection', (socket) => {
//   console.log('A user connected:', socket.id);

//   socket.on('sendMessage', ({ sender, receiver, message }) => {
//     console.log(`Message from ${sender} to ${receiver}: ${message}`);
//     io.emit('receiveMessage', { sender, receiver, message });
//   });

//   socket.on('disconnect', () => {
//     console.log('User disconnected:', socket.id);
//   });
// });

// // Start server
// httpServer.listen(port, () => {
//   console.log('Server started on PORT :' + port);
// });

import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { createServer } from 'http';
import { Server } from 'socket.io';

import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';

import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import cartRouter from './routes/cartRoute.js';
import orderRouter from './routes/orderRoute.js';
import deliveryPartnerRoutes from './routes/deliveryPartnerRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';
import farmerRoutes from './routes/FarmerRoutes.js'; // ✅ Import Farmer Routes

// App config
const app = express();
const port = process.env.PORT || 4000;

// Create HTTP server and Socket.IO instance
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Connect to MongoDB and Cloudinary
connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());

// API endpoints
app.use('/api/user', userRouter);
app.use('/api/product', productRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);
app.use('/api/delivery', deliveryPartnerRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/farmer', farmerRoutes); // ✅ Farmer route registered

// Test route
app.get('/', (req, res) => {
  res.send('API Working');
});

// Socket.IO functionality
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  socket.on('sendMessage', ({ sender, receiver, message }) => {
    console.log(`Message from ${sender} to ${receiver}: ${message}`);
    io.emit('receiveMessage', { sender, receiver, message });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Start server
httpServer.listen(port, () => {
  console.log('Server started on PORT :' + port);
});
