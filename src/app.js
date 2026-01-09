import express, { urlencoded } from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express()

app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}))
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get('/health',(req, res) => {
    res.status(200).json({status:'ok',message: 'server is running.'});
})

app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use(errorHandler);

export default app;
