import React from "react";
import App from "./production/App.jsx"; // adjust if renamed

const ProductionDashboard = () => {
  return (
    <div style={{ padding: "20px", backgroundColor: "#0d0d0d", minHeight: "100vh" }}>
      <App />
    </div>
  );
};

export default ProductionDashboard;
