import React from "react";
import "./Styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-page py-5">
      <div className="container">
        <h2 className="fw-bold text-center mb-5">Contact Us</h2>

        <div className="row">
          <div className="col-md-6 mb-4">
            <h5>Get in Touch</h5>
            <p>Email: support@artspace.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Location: Hyderabad, India</p>
          </div>

          <div className="col-md-6">
            <form className="shadow p-4 bg-white rounded">
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input type="text" className="form-control" />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="4"></textarea>
              </div>

              <button type="submit" className="btn btn-dark w-100">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;