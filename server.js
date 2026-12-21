
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");

// Import Medicine Routes
const medicineRoutes = require("./routes/medicineRoutes");

// Load environment variables
dotenv.config({
    path: path.join(__dirname, ".env")
});

// Check environment variables
console.log("PORT:", process.env.PORT);
console.log("Mongo URI loaded:", !!process.env.MONGO_URI);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
connectDB();

// Home API
app.get("/", (req, res) => {
    res.send("Medicine Management Backend Running!");
});

// Test API
app.get("/api/test", (req, res) => {
    res.json({
        message: "API Working Successfully!"
    });
});

// Medicine Routes
app.use("/api/medicines", medicineRoutes);

// Server port
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
