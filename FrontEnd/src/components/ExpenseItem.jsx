function ExpenseItem({ expense, handleEdit, handleDelete }) {
    return (
        <div className="expense-card">
            <div>
                <h3>{expense.title}</h3>
                <p>{expense.category}</p>
                <p>{new Date(expense.date).toLocaleDateString()}</p>
                <small>{expense.description}</small>
            </div>

            <div className="expense-actions">
                <strong>₹{expense.amount.toFixed(2)}</strong>

                <button onClick={() => handleEdit(expense)}>
                    Edit
                </button>

                <button
                    className="delete-button"
                    onClick={() => handleDelete(expense._id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

export default ExpenseItem;