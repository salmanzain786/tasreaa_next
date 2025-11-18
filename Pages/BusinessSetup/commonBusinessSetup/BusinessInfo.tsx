"use client";

// import React from "react";

import { useState } from "react";

const BusinessInfo = () => {
  const [showThanks, setShowThanks] = useState<boolean>(false);
  const [selectedLicense, setSelectedLicense] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const licenseOptions = [
    "Industrial license",
    "Commercial license",
    "Professional license",
  ];
  return (
    <div className="business-info-content custom-padding mt-5">
      <div className="container-custom">
        <div className="container-fluid">
          <div className="row">
            {/* Left Content Section */}
            <div className="col-lg-9 respo-class">
              <p className="content-heading mb-0">
                Abu Dhabi, the capital city of the United Arab Emirates, has
                become a popular destination for business owners and
                entrepreneurs due to its booming economy, driven by real estate,
                oil, tourism, and industrial development.
              </p>
              <p className="content-heading content-text mb-0">
                This jurisdiction is governed by the Department of Economic
                Development (DED) of Abu Dhabi, which is responsible for issuing
                business licenses and maintaining regulations. Here are some of
                the benefits that come with operating a business in Abu Dhabi:
              </p>

              {/* Benefits and Tasreea help Section - Side by Side */}
              <div className="row align-items-start mt_30">
                {/* Benefits Box */}
                <div className="col-md-6 px-0">
                  <div className="benefits-box">
                    <ul className="benefits-list">
                      <li>Low cost</li>
                      <li>Investors can be partners</li>
                      <li>One-year commercial license</li>
                      <li>Access to corporate bank accounts</li>
                      <li>Competitive freight charges</li>
                      <li>Easy visa applications</li>
                    </ul>
                  </div>
                </div>

                {/* Tasreea Help Section */}
                <div className="col-md-6">
                  <p className="content-heading">
                    Tasreea can help you every step of the way. Our
                    comprehensive services cover everything from business
                    licensing to legal frameworks and visa applications,
                    ensuring a smooth and hassle-free business setup journey
                    from inception to completion.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Empty Section (Keeping Space for the Form) */}
            <div className="col-lg-3 form-part-space d-none d-md-block">
              <div className="form-parts">
                {!showThanks ? (
                  <div>
                    <div className="-inside">
                      <h2>Lets Talk</h2>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Type Full Name "
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Email Adress"
                        />
                      </div>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Mobile Number"
                        />
                      </div>
                      <div
                        className="form-group position-relative"
                        onBlur={() =>
                          setTimeout(() => setShowDropdown(false), 100)
                        }
                      >
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Select Business License"
                          readOnly
                          value={selectedLicense}
                          onFocus={() => setShowDropdown(true)}
                        />

                        {showDropdown && (
                          <div className="rounded-lg flex flex-wrap select-business ">
                            {licenseOptions.map((license) => (
                              <button
                                key={license}
                                className={`border-0 ${
                                  selectedLicense === license ? "active" : ""
                                }`}
                                onClick={() => {
                                  setSelectedLicense(license);
                                  setShowDropdown(false);
                                }}
                              >
                                {license}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="form-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Type Your Message"
                        />
                      </div>
                    </div>
                    <div
                      className="btn-submit"
                      onClick={() => setShowThanks(true)}
                    >
                      <button>Submit</button>
                    </div>
                  </div>
                ) : (
                  <div className="thanks">
                    <h2>Thank You.</h2>
                    <span>We will reach you back</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessInfo;
