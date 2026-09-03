const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require('./src/config/db');
const carRoutes = require('./src/routes/carRoutes');
const authRoutes = require('./src/routes/authRoutes')
const bookingRoutes= require('./src/routes/bookingRoutes')
const globalRoutes = require('./src/routes/globalRoutes');
const contactRoutes = require('./src/routes/contactRoutes');
const seoRoutes = require('./src/routes/seoRoutes');
const blogRoutes = require('./src/routes/blogRoutes');
const reviewRoutes = require('./src/routes/reviewRoutes');
const uploadRoutes = require('./src/routes/uploadRoutes');
const tourPackageRoutes = require('./src/routes/tourPackageRoutes');
const tourRoutes = require('./src/routes/tourRoutes');
const cors = require('cors');

// Database connect karo

// Database connect karo
connectDB();

// Express app banao
const app = express();

// Enable CORS
const corsOptions = {
  origin: [
    'http://localhost:3000', 
    'https://parthcarrental.com', 
    'https://www.parthcarrental.com', 
    process.env.FRONTEND_URL
  ].filter(Boolean),
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

// JSON data samajhne ke liye
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/cars',carRoutes);
app.use('/api/auth',authRoutes)
app.use('/api/bookings',bookingRoutes)
app.use('/api/global', globalRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/seo', seoRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/tour-packages', tourPackageRoutes);
app.use('/api/tours', tourRoutes);

// Test route - browser mein check karne ke liye
app.get('/',(req,res)=>{
    res.json({
        message:'Car Rental Backend '
    });
});  

// Server start karo
const PORT = process.env.PORT 

app.listen(PORT,()=>{
    console.log(`Serving running ${PORT}`)
});