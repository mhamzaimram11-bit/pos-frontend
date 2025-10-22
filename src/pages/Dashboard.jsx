import React, { useEffect, useState } from "react";
import { TrendingUp, ShoppingBag, Users, BarChart2 } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { getDetails } from "../api/authApi";

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [details, setDetails] = useState({
    totalSalesAmount: 0,
    totalProducts: 0,
    activeUsersLength: 0,
    recentSales: [],
  });

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await getDetails();

        setDetails({
          totalSalesAmount: res.data.totalSalesAmount || 0,
          totalProducts: res.data.totalProducts || 0,
          activeUsersLength: res.data.activeUsersLength || 0,
          recentSales: res.data.recentSales || [],
        });
      } catch (error) {
        console.error("Error fetching dashboard details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <Sidebar />
        <main className="main-content">
          <p>Loading dashboard data...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <main className="main-content">
        <h1 className="welcome">Welcome back 👋</h1>

        <div className="stats-grid">
          <div className="card" onClick={() => navigate("/sales")}>
            <div className="card-header">
              <div>
                <h2 className="card-title">Total Sales</h2>
                <p className="card-value">
                  ${details.totalSalesAmount.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="icon" />
            </div>
          </div>

          <div className="card" onClick={() => navigate("/product")}>
            <div className="card-header">
              <div>
                <h2 className="card-title">Products</h2>
                <p className="card-value">{details.totalProducts}</p>
              </div>
              <ShoppingBag className="icon" />
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <div>
                <h2 className="card-title">Active Cashiers</h2>
                <p className="card-value">{details.activeUsersLength}</p>
              </div>
              <Users className="icon" />
            </div>
          </div>
        </div>

        <div className="table-container">
          <div className="table-header">
            <h2 className="table-title">
              <BarChart2 className="table-icon" /> Recent Sales
            </h2>
            <button className="view-btn" onClick={() => navigate("/sales")}>
              View All
            </button>
          </div>
          <table className="sales-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Seller</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {details.recentSales.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center">
                    No recent sales
                  </td>
                </tr>
              ) : (
                details.recentSales.map((sale) => {
                  const customerName =
                     sale.user?.name || "Unknown";
                  return (
                    <tr key={sale.id}>
                      <td>INV #{sale.id}</td>
                      <td>{customerName}</td>
                      <td className="font-bold">
                        ${sale.totalAmount.toLocaleString()}
                      </td>
                      <td className="status-paid">Paid</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
