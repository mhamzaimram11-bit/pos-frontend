import React from "react";
import "../styles/invoiceView.css";

const InvoiceView = ({ invoice, closePreview }) => {
  const data = invoice.data || {};
  const items = Array.isArray(data.item) ? data.item : [];

  return (
    <div className="invoice-preview">

      <button className="closed-btn" onClick={closePreview}>X</button>

      <div className="invoice-header">
        <h2>Invoice #{data.saleId}</h2>
        <p>Date: {new Date(data?.createdAt || Date.now()).toLocaleString()}</p>
        <p>Seller: {data.user?.name || "Unknown"}</p>
        <p>Email: {data.user?.email || "-"}</p>
      </div>

      <table className="invoice-items">
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx}>
              <td>{item.name}</td>
              <td>{item.quantity}</td>
              <td>${item.lineTotal}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="invoice-total">
        <p>Total: ${data.lineTotal || 0}</p>
        <p>Status: Paid</p>
      </div>
    </div>
  );
};

export default InvoiceView;
