const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Expense title is required"],
        trim: true,
        minlength: [2, "Title must contain at least 2 characters"],
        maxlength: [100, "Title cannot exceed 100 characters"]
    },

    amount: {
        type: Number,
        required: [true, "Expense amount is required"],
        min: [0.01, "Amount must be greater than zero"]
    },

   category: {
    type: String,
    required: [true, "Expense category is required"],
    enum: [
        "Food",
        "Travel",
        "Bills",
        "Entertainment",
        "Shopping",
        "Healthcare",
        "Education",
        "Rent",
        "Other"
    ],
    trim: true
},

    date: {
        type: Date,
        default: Date.now
    },

    description: {
        type: String,
        trim: true,
        maxlength: [500, "Description cannot exceed 500 characters"]
    }
});

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;
