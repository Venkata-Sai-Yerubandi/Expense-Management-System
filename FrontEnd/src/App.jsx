
import { useEffect, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

const API_URL = "http://localhost:5000/api/expenses";

function App() {
    const [expenses, setExpenses] = useState([]);
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Food");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [editingId, setEditingId] = useState(null);

    // Fetch all expenses
    const fetchExpenses = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Failed to fetch expenses");
            }

            setExpenses(data.expenses);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    // Add or update expense
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        const expenseData = {
            title,
            amount: Number(amount),
            category,
            description
        };

        try {
            const response = await fetch(
                editingId ? `${API_URL}/${editingId}` : API_URL,
                {
                    method: editingId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(expenseData)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.errors?.join(", ") || data.message
                );
            }

            setTitle("");
            setAmount("");
            setCategory("Food");
            setDescription("");
            setEditingId(null);

            await fetchExpenses();
        } catch (err) {
            setError(err.message);
        }
    };

    // Edit expense
    const handleEdit = (expense) => {
        setEditingId(expense._id);
        setTitle(expense.title);
        setAmount(expense.amount);
        setCategory(expense.category);
        setDescription(expense.description || "");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Cancel edit
    const handleCancelEdit = () => {
        setEditingId(null);
        setTitle("");
        setAmount("");
        setCategory("Food");
        setDescription("");
        setError("");
    };

    // Delete expense
    const handleDelete = async (id) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            await fetchExpenses();
        } catch (err) {
            setError(err.message);
        }
    };

    // Calculate total amount
    const totalAmount = expenses.reduce(
        (total, expense) => total + expense.amount,
        0
    );

    return (
        <div className="app">
            <Header />

            <main className="container">
                <Summary
                    totalAmount={totalAmount}
                    totalTransactions={expenses.length}
                />

                <ExpenseForm
                    title={title}
                    setTitle={setTitle}
                    amount={amount}
                    setAmount={setAmount}
                    category={category}
                    setCategory={setCategory}
                    description={description}
                    setDescription={setDescription}
                    editingId={editingId}
                    handleSubmit={handleSubmit}
                    handleCancelEdit={handleCancelEdit}
                    error={error}
                />

                <ExpenseList
                    expenses={expenses}
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                />
            </main>
        </div>
    );
}

export default App;
