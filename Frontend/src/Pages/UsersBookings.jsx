import React from "react";

function UsersBookings() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">My Bookings</h2>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row align-items-center">

            <div className="col-md-3">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                alt="Design"
                className="img-fluid rounded"
              />
            </div>

            <div className="col-md-6">
              <h5 className="fw-bold">Creative Studio</h5>
              <p className="text-muted mb-1">
                Booking Date: 20 March 2026
              </p>
              <span className="badge bg-warning text-dark">
                Pending
              </span>
            </div>

            <div className="col-md-3 text-md-end mt-3 mt-md-0">
              <button className="btn btn-outline-danger btn-sm">
                Cancel
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Example Completed Booking */}
      <div className="card shadow-sm border-0">
        <div className="card-body">
          <div className="row align-items-center">

            <div className="col-md-3">
              <img
                src="https://images.unsplash.com/photo-1615874959474-d609969a20ed"
                alt="Design"
                className="img-fluid rounded"
              />
            </div>

            <div className="col-md-6">
              <h5 className="fw-bold">Modern Interiors</h5>
              <p className="text-muted mb-1">
                Booking Date: 10 January 2026
              </p>
              <span className="badge bg-success">
                Completed
              </span>
            </div>

            <div className="col-md-3 text-md-end mt-3 mt-md-0">
              <button className="btn btn-dark btn-sm">
                Leave Review
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default UsersBookings;