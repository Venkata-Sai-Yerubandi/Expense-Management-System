function Summary({ totalAmount, totalTransactions }) {
    return (
        <section className="summary">
            <div className="summary-card">
                <h3>Total Expenses</h3>
                <h2>₹{totalAmount.toFixed(2)}</h2>
            </div>

            <div className="summary-card">
                <h3>Total Transactions</h3>
                <h2>{totalTransactions}</h2>
            </div>
        </section>
    );
}

export default Summary;