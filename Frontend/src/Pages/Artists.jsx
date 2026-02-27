import React from "react";
import { Link } from "react-router-dom";
import "./Styles/Artists.css";

const Artists = () => {
  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-5">Explore Designers</h2>

      <div className="row">
        {[1,2,3,4,5,6].map((item) => (
          <div className="col-md-4 mb-4" key={item}>
            <div className="card shadow-sm border-0 artist-card">
              <img
                src="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
                className="card-img-top"
                alt="Artist"
              />
              <div className="card-body">
                <h5 className="card-title">Creative Studio</h5>
                <p className="text-muted">
                  Specialization: Modern & Thematic Interiors
                </p>
                <p className="small">⭐ 4.8 | 25 Projects</p>
                <Link to={`/artist/${item}`} className="btn btn-dark btn-sm">
                  View Profile
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Artists;