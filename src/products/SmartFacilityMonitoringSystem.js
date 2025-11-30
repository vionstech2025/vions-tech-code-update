import React, { useEffect } from "react";
import Footer from "../components/Footer";

const SmartFacilityMonitoringSystem = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="App">
            <div className="container py-5 main-content" style={{ marginTop: "50px" }}>
                <h1>Smart Facility Monitoring System</h1>
                <p className="lead">Your product description here...</p>
                {/* Add your product details */}
            </div>
            <Footer />
        </div>
    );
};

export default SmartFacilityMonitoringSystem;