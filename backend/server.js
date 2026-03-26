import 'dotenv/config';
import dns from 'dns';
dns.setServers(['8.8.8.8']);
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import postRoutes from "./routes/post_routes.js";
import userRoutes from "./routes/user_routes.js";


const app = express();
const PORT = process.env.PORT || 9090;
const MONGODB_URI = process.env.MONGODB_URI;

// Middleware
app.use(cors());
app.use(express.json());

// Main App Routes
app.use("/api/v1/posts", postRoutes);
app.use("/api/v1/users", userRoutes);


// Health check
app.get('/', (req, res) => {
    res.send('MyMedia API is running...');
});

// Database connection
mongoose.connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => {
    console.log('Successfully connected to MongoDB.');
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err.message);
});
