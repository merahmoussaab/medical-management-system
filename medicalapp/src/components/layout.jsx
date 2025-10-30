import React from "react";
import Sidebar from "./sidebar";
import "../main.css";

function Layout({ role, children }) {
  return (
    <div className="layout">
      <Sidebar role={role} />
      <div className="content-area">
        {children}
      </div>
    </div>
  );
}

export default Layout;
