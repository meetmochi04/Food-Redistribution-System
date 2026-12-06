const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const foodRoutes = require("./routes/foodRoutes");
const requestRoutes=require("./routes/requestRoutes");
const adminRoutes=require("./routes/adminRoutes");


const app = express();

// Middleware
// Middleware
app.use(cors());
app.use(express.json());



// Test Route
app.get("/", (req, res) => {
    res.send("Food Waste Redistribution API Running");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/food", foodRoutes);
app.use("/api/request",requestRoutes);
app.use("/api/admin",adminRoutes);
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("MongoDB Connected");

    app.listen(process.env.PORT || 5000, () => {
        console.log(
            `Server running on port ${process.env.PORT}`
        );
    });

})
.catch((error) => {
    console.log(error);
});