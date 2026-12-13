function ExpenseForm({
    title,
    setTitle,
    amount,
    setAmount,
    category,
    setCategory,
    description,
    setDescription,
    editingId,
    handleSubmit,
    handleCancelEdit,
    error
}) {
    return (
        <section className="form-section">
            <h2>{editingId ? "Edit Expense" : "Add New Expense"}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Expense title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Amount (₹)"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0.01"
                    step="0.01"
                    required
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {[
                        "Food",
                        "Travel",
                        "Bills",
                        "Entertainment",
                        "Shopping",
                        "Healthcare",
                        "Education",
                        "Rent",
                        "Other"
                    ].map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <input
                    type="text"
                    placeholder="Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">
                    {editingId ? "Update Expense" : "Add Expense"}
                </button>

                {editingId && (
                    <button type="button" onClick={handleCancelEdit}>
                        Cancel
                    </button>
                )}
            </form>

            {error && <p className="error">{error}</p>}
        </section>
    );
}

export default ExpenseForm;