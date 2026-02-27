import React from "react";
import "./Styles/About.css";

const About = () => {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero text-white d-flex align-items-center">
        <div className="container text-center">
          <h1 className="fw-bold display-5">About ArtSpace</h1>
          <p className="lead">
            Empowering artistic interior designers and transforming spaces beautifully.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h3 className="fw-bold mb-3">Our Mission</h3>
              <p>
                ArtSpace connects creative interior artists with people who want
                unique, aesthetic transformations in their homes and offices.
                We focus purely on artistic excellence and professional discovery.
              </p>
            </div>
            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6"
                alt="Interior"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h3 className="fw-bold mb-4">Why Choose Us?</h3>
          <div className="row">
            <div className="col-md-4">
              <h5>Verified Designers</h5>
              <p>Only professional artistic creators are approved.</p>
            </div>
            <div className="col-md-4">
              <h5>Transparent Pricing</h5>
              <p>Clear consultation and pricing process.</p>
            </div>
            <div className="col-md-4">
              <h5>Creative Excellence</h5>
              <p>Focused purely on aesthetic interior transformations.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;