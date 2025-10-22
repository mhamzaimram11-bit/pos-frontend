import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "../styles/theme.css";
import { AuthContext } from "../context/AuthContext";
import {
  FiBarChart2,
  FiBox,
  FiHome,
  FiLogOut,
  FiSettings,
  FiShoppingCart,
} from "react-icons/fi";

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);

  const menuItems = [
    { name: "Dashboard", icon: <FiHome />, path: "/dashboard" },
    { name: "Products", icon: <FiBox />, path: "/product" },
    { name: "Sales", icon: <FiShoppingCart />, path: "/sales" },
    { name: "Reports", icon: <FiBarChart2 />, path: "/reports" },
    { name: "Settings", icon: <FiSettings />, path: "/settings" },
    { name: "Logout", icon: <FiLogOut />, action: logout },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">POS</div>

      <nav className="sidebar-nav">
        {menuItems.map((item, idx) => {
          if (item.action) {
            return (
              <div
                key={idx}
                className="nav-item"
                onClick={item.action}
                style={{
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {item.icon}
                {item.name}
              </div>
            );
          }

          return (
            <Link
              key={idx}
              to={item.path}
              className="nav-item"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom-footer">
        <img
          src={user?.profileImage || "./default-profile.png"}
          alt={user?.name || "User"}
          className="logger-pic"
        />
        <div>
          <p className="logger-name">{user?.name}</p>
          <p className="logger-email">{user?.email}</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
