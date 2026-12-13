const express = require("express");
const router = express.Router();

const Expense = require("../models/expense");


function handleExpenseError(error, res) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            message: "Please check your expense details",
            errors: Object.values(error.errors).map(
                (item) => item.message
            )
        });
    }

    if (error.name === "CastError") {
        return res.status(400).json({
            message: "Invalid expense ID or data format"
        });
    }

    return res.status(500).json({
        message: "Something went wrong on the server"
    });
}


// Add a new expense
router.post("/", async (req, res) => {
    try {
        const { title, amount, category, date, description } = req.body;

        const newExpense = new Expense({
            title,
            amount,
            category,
            date,
            description
        });

        const savedExpense = await newExpense.save();

        res.status(201).json({
            message: "Expense added successfully",
            expense: savedExpense
        });

    } catch (error) {
    return handleExpenseError(error, res);
}
});

// Get all expenses
router.get("/", async (req, res) => {
    try {
        const expenses = await Expense.find();

        res.status(200).json({
            message: "Expenses fetched successfully",
            expenses: expenses
        });

    } catch (error) {
    return handleExpenseError(error, res);
}
});

 // Get a single expense by ID
router.get("/:id", async (req, res) => {
    try {
        const expense = await Expense.findById(req.params.id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense fetched successfully",
            expense: expense
        });

    } catch (error) {
    return handleExpenseError(error, res);
}
});


 // Update an expense
router.put("/:id", async (req, res) => {
    try {
        const updatedExpense = await Expense.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense updated successfully",
            expense: updatedExpense
        });

    } catch (error) {
    return handleExpenseError(error, res);
}
});

 // Delete an expense
router.delete("/:id", async (req, res) => {
    try {
        const deletedExpense = await Expense.findByIdAndDelete(
            req.params.id
        );

        if (!deletedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully",
            expense: deletedExpense
        });

    } catch (error) {
    return handleExpenseError(error, res);
}
});


module.exports = router;