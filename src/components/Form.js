import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Form() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    lastName: "",
    mobileNo: "",
    designation: "",
  });

  function onChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmitt(e) {
    e.preventDefault();

    if (data.name.trim() === "" || data.lastName.trim() === "") {
      alert("Please enter valid credentials");
      return;
    }

    axios
      .post("/bank/saveUser", data)
      .then((response) => {
        console.log(response.data);
        navigate("/getAllUsers");
      })
      .catch((error) => {
        console.log(error);
        alert("Unable to save user");
      });
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: "#717b9e" }}>
      <div
        className="card shadow-lg p-4 rounded-5"
        style={{ width: "450px", background: "#e7e7f1" }}>
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-primary">User Registration</h2>
          <p className="text-muted">Enter user details below</p>
        </div>

        <form onSubmit={handleSubmitt}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">First Name</label>

            <input
              className="form-control rounded-4"
              type="text"
              name="name"
              placeholder="Enter your name"
              value={data.name}
              onChange={onChange}
            />
          </div>

          {/* Last Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Last Name</label>

            <input
              className="form-control rounded-4"
              type="text"
              name="lastName"
              placeholder="Enter your last name"
              value={data.lastName}
              onChange={onChange}
            />
          </div>

          {/* Mobile */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Mobile Number</label>

            <input
              className="form-control rounded-4"
              type="tel"
              name="mobileNo"
              placeholder="Enter your mobile number"
              value={data.mobileNo}
              onChange={onChange}
            />
          </div>

          {/* Designation */}
          <div className="mb-4">
            <label className="form-label fw-semibold">Designation : </label>

            <input
              className="form-control rounded-4"
              type="text"
              name="designation"
              placeholder="Enter your designation"
              value={data.designation}
              onChange={onChange}
            />
          </div>

          {/* Save Button */}
          <button className="btn btn-outline-primary w-100 mb-3" type="submit">
            Save User
          </button>

          {/* Other Buttons */}
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-danger flex-fill"
              onClick={() => navigate("/delete")}
              type="button">
              Delete User
            </button>

            <button
              className="btn btn-outline-success flex-fill"
              onClick={() => navigate("/getAllUsers")}
              type="button">
              Show Users
            </button>
          </div>
        </form>
        <div>
          <button
            className="btn btn-outline-warning w-100 mt-3 "
            onClick={() => navigate("/nCards")}>
            naukri
          </button>
        </div>
      </div>
    </div>
  );
}

export default Form;
