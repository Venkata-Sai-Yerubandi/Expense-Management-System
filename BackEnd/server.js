const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const expenseRoutes = require("./routes/expenseRoutes");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/expenses", expenseRoutes);
// Test API
app.get("/", (req, res) => {
    res.send("Expense Management API is running!");
});

// Start server
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Failed:", error.message);
    });

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
