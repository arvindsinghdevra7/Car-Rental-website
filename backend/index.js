const express = require("express");
const dotenv = require("dotenv");

// .env file load karo
dotenv.config();

// Express app banao
const app = express();

// JSON data samajhne ke liye
app.use(express.json());

app.get('/',(req,res)=>{
    res.json({
        message:'Car Rental Backend '
    });
});

const PORT = process.env.PORT 

app.listen(PORT,()=>{
    console.log(`Serving running ${PORT}`)
});