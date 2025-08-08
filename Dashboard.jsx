import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserList from "./UserList"; // Corrected import path for UserList
import "../Components/Dashboard.css";

const Dashboard = () => {
  const [notificationsOn, setNotificationsOn] = useState(false);
  const [activePage, setActivePage] = useState(""); // Track the active page
  const [dropdownStates, setDropdownStates] = useState({
    resources: false,
    masters: false,
    purchaseRequest: false,
    ginEntry: false,
    reports: false,
  });
  const navigate = useNavigate(); // Hook to navigate to different pages

  const toggleNotifications = () => {
    setNotificationsOn(!notificationsOn);
  };

  const toggleDropdown = (key) => {
    setDropdownStates((prevState) => ({
      ...prevState,
      [key]: !prevState[key],
    }));
  };

  const renderMainContent = () => {
    switch (activePage) {
      case "userList":
        return <UserList />;
      case "girlsMess":
        return <div>Girls Mess Content</div>;
      case "boysMess":
        return <div>Boys Mess Content</div>;
      case "dayScholarMess":
        return <div>Day Scholar Mess Content</div>;
      default:
        return <div>Welcome to the Dashboard!</div>;
    }
  };

  return (
    <div className="container">
      {/* Navbar */}
      <div className="navbar">
        <input type="text" placeholder="Search" className="search-bar" />
        <div className="icons">
          <div
            className="notification-icon"
            onClick={toggleNotifications}
            style={{
              backgroundColor: notificationsOn ? "#ff1744" : "#ffffff",
            }}
          ></div>
          <div
            className="user-icon"
            onClick={() => alert("User profile clicked!")}
          ></div>
        </div>
      </div>

      {/* Layout */}
      <div style={{ display: "flex", height: "100vh" }}>
        {/* Sidebar */}
        <div className="sidebar" style={{ width: "250px", backgroundColor: "#f4f4f4" }}>
          <div className="sidebar-item" onClick={() => setActivePage("")}>
            <span>Resources</span>
          </div>

          <div className="sidebar-item dropdown" onClick={() => toggleDropdown("masters")}>
            <span>Masters</span>
            <span className="dropdown-btn">{dropdownStates.masters ? "v" : ">"}</span>
          </div>
          {dropdownStates.masters && (
            <div className="dropdown-sub-content">
              <a href="#">Item Master</a>
              <a href="#">Supplier Master</a>
            </div>
          )}

          <div className="sidebar-item dropdown" onClick={() => toggleDropdown("purchaseRequest")}>
            <span>Purchase Request</span>
            <span className="dropdown-btn">{dropdownStates.purchaseRequest ? "v" : ">"}</span>
          </div>
          {dropdownStates.purchaseRequest && (
            <div className="dropdown-sub-content">
              <a href="#" onClick={() => setActivePage("girlsMess")}>
                Girls Mess
              </a>
              <a href="#" onClick={() => setActivePage("boysMess")}>
                Boys Mess
              </a>
              <a href="#" onClick={() => setActivePage("dayScholarMess")}>
                Day Scholar Mess
              </a>
            </div>
          )}

          <div className="sidebar-item dropdown" onClick={() => toggleDropdown("reports")}>
            <span>Reports</span>
            <span className="dropdown-btn">{dropdownStates.reports ? "v" : ">"}</span>
          </div>
          {dropdownStates.reports && (
            <div className="dropdown-sub-content">
              <a href="#">New Report</a>
              <a href="#">Review Report</a>
            </div>
          )}

          <div className="sidebar-item" onClick={() => setActivePage("userList")}>
            <span>User List</span>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="main-content" style={{ flex: 1, padding: "20px" }}>
          {renderMainContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
