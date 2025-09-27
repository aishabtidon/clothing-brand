// src/pages/InterestCalculator.js
import React, { Component } from "react";

/**
 * Non-compounding interest calculator at 20%
 * - Asks for a shopping total and number of months
 * - Shows monthly payment and total paid
 * - Simple interest: total = principal + principal*0.20
 */
export default class InterestCalculator extends Component {
  constructor(props) {
    super(props);
    this.state = { amount: "", months: "", monthly: null, total: null, error: "" };
  }

  calculate = (e) => {
    e.preventDefault();
    const amount = Number(this.state.amount);
    const months = Number(this.state.months);

    if (!amount || amount <= 0 || !months || months <= 0) {
      this.setState({ error: "Please enter a valid amount and months." });
      return;
    }

    const total = amount * 1.2; // 20% simple interest overall
    const monthly = total / months;

    this.setState({
      error: "",
      total: total.toFixed(2),
      monthly: monthly.toFixed(2)
    });
  };

  render() {
    const { amount, months, monthly, total, error } = this.state;

    return (
      <section className="panel">
        <h2>Interest Calculator</h2>
        <p>20% non-compounding interest over a chosen number of months.</p>

        <form onSubmit={this.calculate} className="form-grid">
          <label>
            Shopping Total
            <input
              type="number"
              value={amount}
              onChange={(e) => this.setState({ amount: e.target.value })}
              placeholder="e.g. 250"
              min="1"
              step="0.01"
              required
            />
          </label>

          <label>
            Months
            <input
              type="number"
              value={months}
              onChange={(e) => this.setState({ months: e.target.value })}
              placeholder="e.g. 6"
              min="1"
              required
            />
          </label>

          <button className="btn" type="submit">Calculate</button>
        </form>

        {error && <p className="error">{error}</p>}

        {monthly && total && (
          <div className="result">
            <p><strong>Monthly payment:</strong> ${monthly}</p>
            <p><strong>Total paid:</strong> ${total}</p>
          </div>
        )}
      </section>
    );
  }
}
