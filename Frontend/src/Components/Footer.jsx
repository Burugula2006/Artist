import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light mt-5 pt-5">
      <div className="container">
        <div className="row">

          {/* Brand Section */}
          <div className="col-md-6 mb-4">
            <h3 className="fw-bold mb-3">ArtSpace</h3>
            <p className="text-secondary">
              Connecting artistic interior designers with dream spaces.
              Discover, consult, and transform your interiors beautifully.
            </p>
          </div>

          {/* Legal Section */}
          <div className="col-md-6 mb-4">
            <h5 className="fw-semibold mb-3">Legal & Support</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/terms" className="text-secondary text-decoration-none footer-link">
                  Terms & Conditions
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/privacy" className="text-secondary text-decoration-none footer-link">
                  Privacy Policy
                </Link>
              </li>
              <li className="mb-2">
                <Link to="/refund-policy" className="text-secondary text-decoration-none footer-link">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-secondary text-decoration-none footer-link">
                  Support
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center py-3 small text-secondary">
          © {new Date().getFullYear()} ArtSpace. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;