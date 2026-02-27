import React from "react";
import { useParams } from "react-router-dom";
import './Styles/ArtistPortfolio.css' 
const ArtistPortfolio = () => {
  const { id } = useParams();

  return (
    <div className="container py-5">

      {/* Profile Header */}
      <div className="row align-items-center mb-5">
        <div className="col-md-4 text-center">
          <img
            src="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
            alt="Artist"
            className="img-fluid rounded-circle shadow profile-img"
          />
        </div>

        <div className="col-md-8">
          <h2 className="fw-bold">Creative Studio</h2>
          <p className="text-muted mb-2">
            Specialization: Modern & Thematic Interiors
          </p>

          <p>
            We create aesthetic and artistic interior transformations
            tailored to your personal style and vision.
          </p>

          <div className="d-flex gap-4 mb-3">
            <div>
              <strong className="text-warning">★ 4.8</strong>
              <div className="small text-muted">Rating</div>
            </div>
            <div>
              <strong>25+</strong>
              <div className="small text-muted">Projects</div>
            </div>
            <div>
              <strong>5 Years</strong>
              <div className="small text-muted">Experience</div>
            </div>
          </div>

          <button className="btn btn-dark btn-lg">
            Book Consultation
          </button>
        </div>
      </div>

      {/* Portfolio Section */}
      <div className="mb-5">
        <h4 className="fw-bold mb-4">Portfolio</h4>
        <div className="row">
          {[1,2,3,4,5,6].map((item) => (
            <div className="col-md-4 mb-4" key={item}>
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                alt="Design"
                className="img-fluid rounded shadow-sm portfolio-img"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div>
        <h4 className="fw-bold mb-4">Client Reviews</h4>

        <div className="card shadow-sm mb-3">
          <div className="card-body">
            <h6 className="fw-bold mb-1">Rahul Sharma</h6>
            <p className="text-warning mb-1">★ 5.0</p>
            <p className="mb-0">
              Amazing transformation! Very professional and creative.
            </p>
          </div>
        </div>

        <div className="card shadow-sm">
          <div className="card-body">
            <h6 className="fw-bold mb-1">Priya Verma</h6>
            <p className="text-warning mb-1">★ 4.7</p>
            <p className="mb-0">
              Loved the theme design for my kid’s room.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ArtistPortfolio;