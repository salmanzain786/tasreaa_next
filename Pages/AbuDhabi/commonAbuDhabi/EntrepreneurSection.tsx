"use client";

// import React from "react";

// import { useState } from "react";
import LetsTalk from "../../../components/LetsTalk";

const EntrepreneurSection = ({ title, description }: any) => {
  // const [showThanks, setShowThanks] = useState<boolean>(false);
  // const [selectedLicense, setSelectedLicense] = useState("");
  // const [showDropdown, setShowDropdown] = useState(false);

  // const licenseOptions = [
  //   "Industrial license",
  //   "Commercial license",
  //   "Professional license",
  // ];

  return (
    <div className="custom-padding">
      <section className="container-fluid entrepreneur-section container-custom ">
        <div className="content-container">
          <div className="form-part-title d-flex align-items-end">
            <div className="">
              <h2
                className="section-title "
                dangerouslySetInnerHTML={{ __html: title }}
              ></h2>
            </div>
            {/* form part start */}
            <div
              className="form-custom-margin d-none d-md-block position-relative"
              style={{ zIndex: 999 }}
            >
              <div className="form-parts">
                <LetsTalk />
              </div>
            </div>
          </div>
          {/* form part end */}
          <p className="section-description">{description}</p>
        </div>
      </section>
    </div>
  );
};

export default EntrepreneurSection;
