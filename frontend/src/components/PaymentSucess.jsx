import React from "react";
import "../style/PaymentSuccess.css";
import { useLocation } from "react-router-dom";

function PaymentSuccess() {
  const query = new URLSearchParams(useLocation().search);
  const invoiceNo = query.get("receipt");
  const referenceId = query.get("reference");
  const productName = query.get("productName");
  const amount = parseFloat(query.get("amount") || "0");
  const name = query.get("name");
  const method = query.get("method");
  const cart = JSON.parse(query.get("cart") || "[]");

  const date = query.get("date");
  const time = query.get("time");
  console.log(cart.id, "ps");
  return (
    <div className="invoice-container">
      <div className="invoice-box">
        <div className="invoice-header">
          <div>
            <h2>Helping Hands Foundation</h2>
            <p>123 Charity Lane, New Delhi, India</p>
            <p>PAN: ABCDE1234F | 80G Reg. No: 1234/80G/2020-21</p>
          </div>
          <div className="invoice-title">
            <h1>INVOICE</h1>
          </div>
        </div>

        <div className="invoice-info">
          <div>
            <p>
              <strong>Invoice No:</strong> {invoiceNo}
            </p>
            <p>
              <strong>Reference ID:</strong> {referenceId}
            </p>
            <p>
              <strong>Payment Method:</strong> {method}
            </p>
          </div>
          <div>
            <p>
              <strong>Invoice Date:</strong> {date}
            </p>
            <p>
              <strong>Time:</strong> {time}
            </p>
            <p>
              <strong>Billed To:</strong> {name}
            </p>
          </div>
        </div>

        <div className="invoice">
          <h2>Invoice</h2>
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price (Each)</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.quantity}</td>
                  <td>₹{item.price}</td>
                  <td>₹{item.price * item.quantity}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="3">
                  <strong>Total Amount</strong>
                </td>
                <td>
                  <strong>
                    ₹
                    {cart.reduce(
                      (sum, item) => sum + item.price * item.quantity,
                      0
                    )}
                  </strong>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="invoice-notes">
          <p>
            <strong>80G Declaration:</strong> This donation is eligible for tax
            deduction under Section 80G of the Income Tax Act, 1961. No goods or
            services were provided in exchange for this donation.
          </p>
        </div>

        <div className="invoice-footer">
          <p>✅ Payment Successful</p>
          <button onClick={() => window.print()}>Print / Save Invoice</button>
        </div>
      </div>
    </div>
  );
}

export default PaymentSuccess;
