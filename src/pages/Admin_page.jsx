import React from "react";
import { Link } from "react-router-dom";
import "../style/admin.css";

const Admin_page = () => {
  return (
    <div className="admin-container">

      {/* Sidebar */}
      <div className="admin-sidebar">
        <h2>Admin</h2>
        <ul>
          <li><Link to="/admin">Dashboard</Link></li>
          <li><Link to="/admin/products">Products</Link></li>
          <li>Users</li>
          <li>Orders</li>
          <li>Logout</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="admin-main">

        <div className="topbar">
          <h2>Admin Dashboard</h2>
          <input type="text" placeholder="Search..." />
        </div>

        {/* Dashboard Cards */}
        <div className="cards">
          <div className="card">Total Users: 120</div>
          <div className="card">Total Orders: 80</div>
          <div className="card">Total Products: 50</div>
          <div className="card">Revenue: $5400</div>
        </div>

      </div>
    </div>
  );
};

export default Admin_page;
