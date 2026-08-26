import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Delete() {
  const navigate = useNavigate();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function del() {
    setLoading(true);

    axios
      .delete("/bank/delete")
      .then((response) => {
        console.log(response.data);
        setMessage("All user data has been deleted successfully.");
      })
      .catch((error) => {
        console.log(error);
        setMessage("Failed to delete user data.");
      })
      .finally(() => {
        setLoading(false);
      });
  }

  function navi() {
    navigate("/");
  }

  return (
    <div
      className="container d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: "lightblue" }}>
      <div
        className="card shadow-lg text-center p-5"
        style={{ maxWidth: "500px", width: "100%" }}>
        {!message ? (
          <>
            <div className="mb-4">
              <h1 className="text-danger fw-bold">Delete All Users?</h1>

              <p className="text-muted mt-3">
                This action will permanently delete all user data. This cannot
                be undone.
              </p>
            </div>

            <div className="d-flex justify-content-center gap-3">
              <button
                className="btn btn-danger px-4"
                onClick={del}
                disabled={loading}>
                {loading ? "Deleting..." : "Yes, Delete All"}
              </button>

              <button
                className="btn btn-secondary px-4"
                onClick={navi}
                disabled={loading}>
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-success fw-bold">✓ Success</h2>

            <p className="text-muted mt-3">{message}</p>

            <button className="btn btn-primary mt-3 px-4" onClick={navi}>
              Go Back
            </button>
          </>
        )}
      </div>
    </div>
  );
}
