import React, { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import InvoiceDocument from "../components/InvoiceDocument";
import InvoiceView from "../components/InvoiceView";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { FiDownload, FiEye } from "react-icons/fi";
import "../styles/sales.css";
import { getAllSales } from "../api/salesApi";
import NoDataPage from "../components/nodata";
import Pagination from "../components/Pagination";

export default function Sales() {
  const [openMenu, setOpenMenu] = useState(null);
  const [salesData, setSalesData] = useState([]);
  const [previewInvoice, setPreviewInvoice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 11;
  const dropdownRefs = useRef([]);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = salesData.slice(indexOfFirstItem, indexOfLastItem);

  useEffect(() => {
    const fetchSales = async () => {
      try {
        const res = await getAllSales();

        const formatted = res.map((sale) => {
          const items = Array.isArray(sale.data?.item) ? sale.data.item : [];
          const dateObj = items[0] ? new Date(items[0]?.createdAt) : null;

          const formattedDate = dateObj
            ? `${String(dateObj.getDate()).padStart(2, "0")}-${String(
                dateObj.getMonth() + 1
              ).padStart(2, "0")}-${dateObj.getFullYear()}`
            : "-";

          return {
            invoice: sale.data?.saleId || "N/A",
            date: formattedDate,
            seller: sale.data?.user?.name || "Unknown",
            items: items.length,
            price: sale.data?.lineTotal || 0,
            status: "Paid",
            raw: sale,
          };
        });

        setSalesData(formatted);
      } catch (err) {
        console.error("Error fetching sales:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSales();
  }, []);

  const handleView = (sale) => setPreviewInvoice(sale.raw);
  const closePreview = () => setPreviewInvoice(null);

  const toggleMenu = (index) => setOpenMenu(openMenu === index ? null : index);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        openMenu !== null &&
        dropdownRefs.current[openMenu] &&
        !dropdownRefs.current[openMenu].contains(event.target)
      ) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openMenu]);


  return (
    <div className="dashboard-container">
      <Sidebar />

      {loading ? (
        <div className="product-grid">
          {[...Array(6)].map((_, idx) => (
            <div key={idx} className="product-card skeleton">
              <div className="skeleton-img"></div>
              <div className="skeleton-text short"></div>
              <div className="skeleton-text"></div>
            </div>
          ))}
        </div>
      ) : salesData.length === 0 ? (
        <NoDataPage />
      ) : (
        <main className="main-content">
          <h1 className="page-title">Sales</h1>

          <table className="sales-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Date</th>
                <th>Seller</th>
                <th>Items</th>
                <th>Total Price</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((sale, idx) => (
                <tr key={idx}>
                  <td>INV # {sale.invoice}</td>
                  <td>{sale.date}</td>
                  <td>{sale.seller}</td>
                  <td>{sale.items}</td>
                  <td>${sale.price.toLocaleString()}</td>
                  <td>
                    <span
                      className={`status-badge ${
                        sale.status === "Paid"
                          ? "status-paid"
                          : sale.status === "Cancelled"
                          ? "status-cancelled"
                          : "status-pending"
                      }`}
                    >
                      {sale.status}
                    </span>
                  </td>
                  <td className="action-cell">
                    <div
                      className="dropdown"
                      ref={(el) => (dropdownRefs.current[idx] = el)}
                    >
                      <button
                        className="menu-btn"
                        onClick={() => toggleMenu(idx)}
                      >
                        ⋮
                      </button>
                      <div
                        className={`dropdown-menu ${
                          openMenu === idx ? "open" : ""
                        }`}
                      >
                        <button
                          className="dropdown-btn"
                          onClick={() => handleView(sale)}
                        >
                          <FiEye style={{ marginRight: "6px" }} /> View
                        </button>
                        <PDFDownloadLink
                          document={<InvoiceDocument invoice={sale.raw} />}
                          fileName={`invoice-${sale.invoice}.pdf`}
                        >
                          {() => (
                            <button className="dropdown-btn">
                              <FiDownload style={{ marginRight: "6px" }} />
                              {"Download"}
                            </button>
                          )}
                        </PDFDownloadLink>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            <Pagination
            currentPage={currentPage}
            totalItems={salesData.length}
            itemsPerPage={itemsPerPage}
            onPageChange={(page) => setCurrentPage(page)}
          />
          </table>

          {previewInvoice && (
            <div className="modal-backdrop">
              <InvoiceView
                invoice={previewInvoice}
                closePreview={closePreview}
              />
            </div>
          )}

          
        </main>
      )}
    </div>
  );
}
