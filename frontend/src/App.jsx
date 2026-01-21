import React, { useState, useEffect } from "react";
import api from "../api";

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [formData, setFormData] = useState({
    amount: "",
    category: "",
    description: "",
    is_income: false,
    date: "",
  });


  const fetchTransaction = async () => {
    const response = await api.get("/transactions/");
    setTransactions(response.data);
  };

  useEffect(() => {
    fetchTransaction();
  }, []);

  const handleInputChange = (event) => {
    const { name, type, value, checked } = event.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleFormSubmit = async (event) => {
    event.preventDefault();
    await api.post("/transaction/", formData);
    fetchTransaction();
    setFormData({
      amount: "",
      category: "",
      description: "",
      is_income: false,
      date: "",
    });
  };

  // Inline styles for strict 20%-60%-20% layout
  const appStyle = {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
  };

  const headerStyle = {
    flex: "0 0 2%",
    backgroundColor: "#f5a623",
  };

  const contentStyle = {
    flex: "0 0 90%",
    maxHeight: "80%",
    overflowY: "auto",
    padding: "1rem",
    backgroundColor: "#50e3c2",
  };

  const footerStyle = {
    flex: "0 0 10%",
    backgroundColor: "#4a90e2",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div style={appStyle}>

      <header style={headerStyle}>
        <h3 className="text-white">Finance App</h3>
      </header>

      <main style={contentStyle}>
        <div className="container-fluid">
          <div className="row">

            <div className="col-lg-4 mb-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title mb-3">Add Transaction</h5>
                  <form onSubmit={handleFormSubmit}>
                    <div className="mb-3">
                      <label className="form-label">Amount</label>
                      <input
                        type="number"
                        step="0.01"
                        name="amount"
                        className="form-control"
                        value={formData.amount}
                        onChange={handleInputChange}
                        placeholder="e.g., 100.50"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <input
                        type="text"
                        name="category"
                        className="form-control"
                        value={formData.category}
                        onChange={handleInputChange}
                        placeholder="e.g., Groceries"
                        required
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Description</label>
                      <input
                        type="text"
                        name="description"
                        className="form-control"
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Optional"
                      />
                    </div>

                    <div className="mb-3 form-check">
                      <input
                        type="checkbox"
                        name="is_income"
                        className="form-check-input"
                        checked={formData.is_income}
                        onChange={handleInputChange}
                      />
                      <label className="form-check-label">Income?</label>
                    </div>

                    <div className="mb-3">
                      <label className="form-label">Date</label>
                      <input
                        type="date"
                        name="date"
                        className="form-control"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                      Add Transaction
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Transactions Table */}
            <div className="col-lg-8">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title mb-3">Transactions</h5>
                  {transactions.length === 0 ? (
                    <p className="text-muted">No transactions yet.</p>
                  ) : (
                    <div className="table-responsive">
                      <table className="table table-striped table-hover align-middle">
                        <thead className="table-primary">
                          <tr>
                            <th>Amount</th>
                            <th>Category</th>
                            <th>Description</th>
                            <th>Income</th>
                            <th>Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.map((transaction) => (
                            <tr key={transaction.id}>
                              <td>
                                {transaction.is_income ? (
                                  <span className="text-success">
                                    {transaction.amount} Rs
                                  </span>
                                ) : (
                                  <span className="text-danger">
                                    {transaction.amount} Rs
                                  </span>
                                )}
                              </td>
                              <td>{transaction.category}</td>
                              <td>{transaction.description || "-"}</td>
                              <td>{transaction.is_income ? "Yes" : "No"}</td>
                              <td>{transaction.date}</td>
                            
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer style={footerStyle}>
        &copy; {new Date().getFullYear()} Finance App. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
