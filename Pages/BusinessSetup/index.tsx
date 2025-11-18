"use client";

// import React from "react";
import GraphicTitle from "../../components/graphic/GraphicTitle";
import HereToHelp from "../../components/Here to help/HereToHelp";
import "./business.css";
import BusinessEntities from "./commonBusinessSetup/BusinessEntities";
import BusinessInfo from "./commonBusinessSetup/BusinessInfo";
import LicenseCards from "./commonBusinessSetup/LicenseCards";
import RequiredDocuments from "./commonBusinessSetup/RequiredDocuments";
import StepsBusiness from "./commonBusinessSetup/StepsBusiness";
import ReviewsSwiper from "../../components/stories&success/ReviewSlider";
import { useState } from "react";
import  Helmet  from 'react-helmet';

const BusinessSetup = () => {
  const [showThanks, setShowThanks] = useState<boolean>(false);
  const [selectedLicense, setSelectedLicense] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const licenseOptions = [
    "Industrial license",
    "Commercial license",
    "Professional license",
  ];
  return (
    
    <div>
      <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/business" />    
     </Helmet>
        <div className="bg-gradient ">
          <GraphicTitle
            title="Business Setup in Abu Dhabi"
            showSubtitle={false}
            useFlex={true}
            customClass="custom-title-page"
          />
          <div className="aboutFormPart d-block d-md-none pb-5">
            <div className="form-parts">
              {!showThanks ? (
                <div>
                  <div className="-inside">
                    <h2>Lets Talk</h2>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Type Full Name"
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Email Address"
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

        {/* BusinessInfo  section --------- */}
        <BusinessInfo />
        {/* LicenseCards section --------- */}
        <LicenseCards />
        {/* RequiredDocuments section --------- */}
        <RequiredDocuments />
        {/* StepsBusiness section --------- */}
        <StepsBusiness />
        {/* BusinessEntities section------  */}
        <BusinessEntities />
        {/* HereToHelp section */}
        <HereToHelp
          title="We're Here To Help You!"
          description="Talk to one of our company formation experts about starting 
           your business in the UAE"
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
        {/*ReviewsSwiper section */}
        <ReviewsSwiper />
      </>
    </div>
  );
};

export default BusinessSetup;
