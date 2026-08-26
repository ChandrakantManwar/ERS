import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserData() {
  const navigate = useNavigate();

  const [data, setData] = useState([]);

  function goBack() {
    navigate("/");
  }

  function callBackend() {
    axios
      .get("/bank/getAllUsers")
      .then((response) => {
        console.log(response.data);
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    callBackend();
  }, []);

  return (
    <div className="" style={{ background: "#717b9e", height: "100vh" }}>
      {/* Header */}
      <div className="position-relative text-center py-3">
        <div>
          <h2 className="fw-bold text-primary mb-1">User Details</h2>

          <p className="text-muted mb-0">List of all registered users</p>
        </div>

        <button
          className="btn btn-outline-primary position-absolute top-50 end-0 translate-middle-y me-4"
          onClick={goBack}>
          ← Back
        </button>
      </div>

      {/* User Table */}
      <div className="container" style={{ background: "#717b9e" }}>
        <div className="card-body p-0 ">
          <div className="table-responsive">
            <table className="table table-hover table-striped mb-0 ">
              <thead
                className="table-success"
                style={{ background: "#b8b8be" }}>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Last Name</th>
                  <th>Mobile No</th>
                  <th>Designation</th>
                  <th>Joining Date</th>
                </tr>
              </thead>

              <tbody>
                {data.length > 0 ? (
                  data.map((user) => (
                    <tr key={user.id}>
                      <td className="fw-semibold">{user.id}</td>

                      <td>{user.name}</td>

                      <td>{user.lastName}</td>

                      <td>{user.mobileNo}</td>

                      <td>
                        <span className="badge bg-primary">
                          {user.designation}
                        </span>
                      </td>

                      <td>
                        {user.joiningDate
                          ? new Date(user.joiningDate).toLocaleDateString()
                          : ""}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-muted">
                      No users found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* User count */}
      <div className="mt-3 text-muted">
        Total Users: <strong>{data.length}</strong>
      </div>
    </div>
  );
}
