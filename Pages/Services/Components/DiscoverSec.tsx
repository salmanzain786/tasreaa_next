"use client";

import { useState } from "react";
const descCircle = "/images/desc_3.png";
const federalImg = "/images/desc_4.png";
function DiscoverSec() {
  const [showThanks, setShowThanks] = useState<boolean>(false);
  const [selectedLicense, setSelectedLicense] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const licenseOptions = [
    "Industrial license",
    "Commercial license",
    "Professional license",
  ];
  return (
    <>
      <div className="descSection">
        <div className="custom-padding">
          <div className="container-custom container-fluid">
            <h2 className="discTitle mt-5 text-center ">
              Discover more services{" "}
            </h2>
            <div className="row">
              <div className="col-lg-6">
                <div className="row h-100">
                  {/* National Health Insurance Company - Daman */}
                  <div className="col-lg-12">
                    <div className="descBack h-100">
                      <div className="descLogo">
                        <div className="descBgImg">
                          <img src="/images/desc_1.png" alt="img" />
                        </div>
                        <h5>
                          National Health Insurance <br /> Company - Daman
                        </h5>
                      </div>
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Add Member in Abu Dhabi Basic Health Insurance
                              Policy for Individuals
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Amend Member Details in Abu Dhabi Basic Health
                              Insurance Policy for Individuals
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Remove Member from Abu Dhabi Basic Health
                              Insurance
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Renewal of Abu Dhabi Basic Health Insurance Policy
                              for Individuals
                            </h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Abu Dhabi civil defense */}
                  <div className="col-lg-12 mt-4">
                    <div className="descBack h-100">
                      <div className="descLogo">
                        <div className="descBgImg">
                          <img src="/images/desc_2.png" alt="img" />
                        </div>
                        <h5>Abu Dhabi civil defense</h5>
                      </div>
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Request a certificate of conformity with
                              preventive safety requirements for low risk
                              facilities
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Request renewal a certificate of conformity with
                              preventive safety requirements for low risk
                              facilities
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Issuing a factory license for fire protection and
                              firefighting equipment, devices and materials
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Licensing a Distributor in the field of preventive
                              fire safety
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Request a certificate of conformity with
                              preventive safety requirements for moderate risk
                              facilities
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Renew a Licensing Distributor in the filed of
                              preventive fire safety
                            </h5>
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="descCardBg">
                            <h5>
                              Issuance of "To Whom It May Concern" Certificate -
                              Civil Defense
                            </h5>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Section */}
              <div className="col-lg-6 mt-lg-0 mt-4">
                <div className="row h-100">
                  <div className="col-lg-6">
                    <div className="descBack h-100">
                      <div className="descLogo">
                        <div className="descBgImg">
                          <img src={descCircle} />
                        </div>
                        <h5>Federal Tax Authority</h5>
                      </div>
                      <div className="d-flex flex-wrap gap-2 mt-4">
                        <div className="fedAuth">Auditing</div>
                        <div className="fedAuth">Submission Of Tax Returns</div>
                        <div className="fedAuth">
                          Feasibility studies consultancies
                        </div>
                        <div className="fedAuth">Tax refund as per the law</div>
                        <div className="fedAuth">
                          Taxation procedures follow-up
                        </div>
                        <div className="fedAuth">Management consultancies</div>
                        <div className="fedAuth">Internal auditing</div>
                      </div>
                    </div>
                  </div>

                  <div className="col-lg-6 mt-lg-0 mt-4">
                    <div className="form-part h-100">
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
                                        selectedLicense === license
                                          ? "active"
                                          : ""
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

                  <div className="col-lg-12 mt-4">
                    <div className="descBack h-100">
                      <div className="descLogo">
                        <div className="descBgImg">
                          {/* <img src="/images/Tab-img/t3.png" alt="img" /> */}
                          <img
                            src={federalImg}
                            style={{ objectFit: "none" }}
                            alt="Description"
                          />
                        </div>
                        <h5>Federal Tax Authority</h5>
                      </div>
                      <div className="d-flex flex-wrap gap-2 mt-4">
                        <div className="fedAuth">Auditing</div>
                        <div className="fedAuth">Submission Of Tax Returns</div>
                        <div className="fedAuth">
                          Feasibility studies consultancies
                        </div>
                        <div className="fedAuth">Tax refund as per the law</div>
                        <div className="fedAuth">
                          Taxation procedures follow-up
                        </div>
                        <div className="fedAuth">Management consultancies</div>
                        <div className="fedAuth">Internal auditing</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default DiscoverSec;
