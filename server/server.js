import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import connectDB from './config/db.js';
import userRouter from './routes/userRoutes.js';
import ownerRouter from './routes/OwnerRoutes.js'; 

// initialize express app
const app = express();
// middleware
app.use(cors());
app.use(express.json());
connectDB();

app.get('/', (req, res) => {
  res.send("Server is running!");
});

app.use('/api/user',userRouter);
app.use('/api/owner',ownerRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});