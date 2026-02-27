import React from "react";
import "./Styles/UsersProfile.css";
function UsersProfile() {
  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">My Profile</h2>

      <div className="card shadow-sm border-0">
        <div className="card-body">

          <div className="row">
            
            {/* Profile Image */}
                        {/* Profile Image */}
            <div className="col-md-4 mb-4">
              <div className="d-flex flex-column align-items-center">

                <img
                  src="https://images.unsplash.com/photo-1527980965255-d3b416303d12"
                  alt="Profile"
                  className="rounded-circle profile-img shadow"
                />

                <button className="ChangePhotoBtn">
                  Change Photo
                </button>

              </div>
            </div>

            {/* Profile Details */}
            <div className="col-md-8">
              <form>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Rahul Sharma"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    defaultValue="rahul@email.com"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="+91 9876543210"
                  />
                </div>

                <button type="submit" className="btn btn-dark">
                  Save Changes
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default UsersProfile;