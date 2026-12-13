import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses, handleEdit, handleDelete }) {
    return (
        <section className="expense-section">
            <h2>Recent Expenses</h2>

            {expenses.length === 0 ? (
                <p>No expenses found. Add your first expense!</p>
            ) : (
                <div className="expense-list">
                    {expenses.map((expense) => (
                        <ExpenseItem
                            key={expense._id}
                            expense={expense}
                            handleEdit={handleEdit}
                            handleDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default ExpenseList;
