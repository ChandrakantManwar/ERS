import gass from "../images/gass.jpg";
import React from "react";

export default function Ncards() {
  return (
    <div>
      <div
        className="d-flex gap-5"
        style={{ height: "60px", background: "light" }}>
        <div className="mt-3">
          <img
            style={{ height: "44px", width: "250px" }}
            src="https://static.naukimg.com/s/0/0/i/naukri-identity/naukri_gnb_logo.svg"
            alt="Naukri logo"
          />
        </div>
        <div className="fs-6 lg mt-4">Jobs</div>
        <div className="fs-6 mt-4">Companies</div>
        <div className="fs-6 mt-4">Services</div>
        <div
          className="card d-flex flex-row align-items-center rounded-5 mt-3 shadow-sm"
          style={{ width: "250px", height: "45px" }}>
          <div className=" ms-2 fw-light">search job here</div>

          <div className="ms-auto mx-2">
            <button className="rounded-5 btn bg-primary p-1 nI-gNb-sb__icon-wrapper">
              <img
                aria-hidden={true}
                style={{ width: "25px", height: "25px", color: "blue" }}
                src={gass}
                alt="search"
              />
            </button>
          </div>
        </div>
        <div className="mt-3">
          <button
            className="btn btn-outline-primary rounded-5"
            style={{ height: "45px", width: "130px" }}>
            Naukari 360
          </button>
        </div>
        <div className="card rounded-5 mt-3 d-flex flex-row">
          <div className="mx-1 mt-2">==</div>
          <button className="btn ms-auto p-0">
            <img
              className="w-50"
              src="https://static.naukimg.com/s/0/0/i/ni-gnb-revamped/userdp_v1.svg"
              alt=""></img>
          </button>
        </div>
      </div>

      <div className="height-100vh" style={{ background: "#f8f9fa" }}>
        <div className="mx-5 mt-3 pt-5">
          <h4 className="fw-bold">Top companies hiring now</h4>
        </div>
        <div
          className="card d-flex flex-row ms-5 my-4 rounded-4 align-items-center"
          style={{ height: "150px", width: "1260px", background: "#e7e7f1" }}>
          <div
            className="card rounded-4 ms-2"
            style={{ height: "100px", width: "250px" }}>
            <h5 className="fw-bold my-3 mx-3">MNCs</h5>
            <h6 className=" text-primary mb-3 mx-3">2.3K+ companies{}</h6>
          </div>
          <div
            className="card rounded-4 ms-2"
            style={{ height: "100px", width: "250px" }}>
            <h5 className="fw-bold my-3 mx-3">Fintech</h5>
            <h6 className=" text-primary mb-3 mx-3">152 companies{}</h6>
          </div>
          <div
            className="card rounded-4 ms-2"
            style={{ height: "100px", width: "250px" }}>
            <h5 className="fw-bold my-3 mx-3">FMCG & Retailer</h5>
            <h6 className=" text-primary mb-3 mx-3">2.3K+ companies{}</h6>
          </div>
          <div
            className="card rounded-4 ms-2"
            style={{ height: "100px", width: "250px" }}>
            <h5 className="fw-bold my-3 mx-3">StartUps</h5>
            <h6 className=" text-primary mb-3 mx-3">779 companies{}</h6>
          </div>
          <div
            className="card rounded-4 mx-2"
            style={{ height: "100px", width: "250px" }}>
            <h5 className="fw-bold my-3 mx-3">EdTech</h5>
            <h6 className=" text-primary mb-3 mx-3">540 companies{}</h6>
          </div>
        </div>
        {/* <div style={{ height: "20px" }}></div> */}
        <div className="d-flex gap-3">
          <div
            className="card w-25 ms-5 my-3 rounded-3 flex-shrink-0"
            style={{ height: "500px" }}>
            <h5 className="container m-4">All filter</h5>
            <div className=" container card"></div>
          </div>

          <div className="row gap-1">
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/4584837.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Finhat insurence booking </strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">Start up</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">software product</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/702474.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Nilkamal </strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">corporate</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">furniture & furnishing</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/927244.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Accurate sales and services </strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">corporate</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">
                      Industrial eqipment/services
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/7197547.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Wroots Global</strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">Requirement/staffing</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">Hiring for it </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/1260502.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Ablehunt consultancy</strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/7301039.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Finhat insurence and banking </strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/531652.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Home shop18 </strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="card rounded-4 mt-4 ms-4 d-flex flex-row "
              style={{ height: "120px", width: "400px" }}>
              <div
                className="card rounded-4 justify-content-center mt-3"
                style={{ width: "80px", height: "80px" }}>
                <img
                  style={{ width: "70px", height: "70px" }}
                  className="ms-1"
                  src="https://img.naukimg.com/logo_images/groups/v1/3838454.gif"
                  alt=""></img>
              </div>
              <div className="ms-3 my-3 align-items-center justify-content-center">
                <h6>
                  <strong>Method electroincs </strong>
                </h6>
                <p>3.4 | 55 reviews</p>
                <div className="d-flex flex-row gap-2">
                  <div className="card rounded-5 small">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                  <div className="card rounded-5 small ">
                    <p className="mx-2 my-1 small">this vsvsdv is</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
