import React from "react";
import { Link } from "react-router-dom";
import "./Styles/home.css";

const Home = () => {
  return (
    <div>

      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center text-white">
        <div className="container text-center">
          <h1 className="display-4 fw-bold mb-3">
            Transform Your Space With Artistic Interiors
          </h1>
          <p className="lead mb-4">
            Discover talented interior artists and bring creativity into your home.
          </p>
          <Link to="/artists" className="btn btn-light btn-lg me-3">
            Explore Designers
          </Link>
          <Link to="/register" className="btn btn-outline-light btn-lg">
            Become an Artist
          </Link>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-5">How It Works</h2>
          <div className="row">
            <div className="col-md-4">
              <h5 className="fw-semibold">1. Discover</h5>
              <p>Browse artistic interior designers based on your style & location.</p>
            </div>
            <div className="col-md-4">
              <h5 className="fw-semibold">2. Consult</h5>
              <p>Connect with designers and discuss your vision.</p>
            </div>
            <div className="col-md-4">
              <h5 className="fw-semibold">3. Transform</h5>
              <p>Get your dream interior space designed beautifully.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Designers */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">Featured Designers</h2>
          <div className="row">
            {[1,2,3].map((item) => (
              <div className="col-md-4 mb-4" key={item}>
                <div className="card shadow-sm border-0 designer-card">
                  <img
                    src="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
                    className="card-img-top"
                    alt="Designer"
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">Creative Studio</h5>
                    <p className="card-text text-muted">
                      Specializes in Modern & Thematic Interiors
                    </p>
                    <Link 
                        to={`/artist/${item}`} 
                        className="btn btn-outline-dark btn-sm"
                      >
                        View Profile
                      </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-5">Popular Categories</h2>
          <div className="row">
            <div className="col-md-3 mb-3">
              <div className="category-box">Wall Murals</div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="category-box">Kids Theme Rooms</div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="category-box">Temple Art</div>
            </div>
            <div className="col-md-3 mb-3">
              <div className="category-box">3D Wall Design</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta-section text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold mb-3">Ready To Transform Your Interior?</h2>
          <Link to="/artists" className="btn btn-light btn-lg">
            Get Started
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;