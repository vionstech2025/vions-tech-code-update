import React, { useEffect } from "react";
import Footer from "../components/Footer";

const SmartEnergyMonitoringSystem = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="App">
      <div className="container py-5 main-content" style={{ marginTop: "50px" }}>
        <h1>Smart Energy Monitoring Devices</h1>
        <p className="lead">Your product description here...</p>
        {/* Add your product details */}
      </div>
      <Footer />
    </div>
  );
};

export default SmartEnergyMonitoringSystem;