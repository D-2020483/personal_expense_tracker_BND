import express from 'express';
import connectDB from './config/db.js';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import expenseRoutes from './routes/expenseRoutes.js';
import dotenv from 'dotenv';


dotenv.config();

const app = express();


//middlewares
app.use(cors());
app.use(express.json());

//connect to db
connectDB();

//authentication routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

const port = process.env.PORT || 3000;


app.listen(port, () => console.log(`Server running on port ${port}`));