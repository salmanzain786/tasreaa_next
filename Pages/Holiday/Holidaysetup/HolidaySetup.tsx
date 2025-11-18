"use client";

// import { useState } from "react";
import "./setup.css";
import { Col, Row } from "react-bootstrap";
import LetsTalk from "../../../components/LetsTalk";
const HolidaySetup = () => {
  // const [showThanks, setShowThanks] = useState<boolean>(false);
  // const [selectedLicense, setSelectedLicense] = useState("");
  // const [showDropdown, setShowDropdown] = useState(false);

  // const licenseOptions = [
  //   "Industrial license",
  //   "Commercial license",
  //   "Professional license",
  // ];
  return (
    <div>
      {/* navbar setup */}
      <div className="bg-holiday "></div>

      {/* holiday content */}
      <div className="custom-padding">
        <div className="hoodiday-container">
          <div className="container-custom">
            <Row>
              <Col lg={8}>
                <div className="holiday-content">
                  <p>
                    Setting up a holding company in Dubai may seem complex, but
                    it can be accomplished efficiently with the proper guidance.
                    Minimising liabilities is vital for a secure business
                    environment. From accounts payable and interest payable to
                    income taxes, bills, short-term loans, accrued extpenses,
                    and overdrafts, business operations, whether in Dubai or
                    elsewhere, come with numerous financial responsibilities.
                    However, there is a solution! Obtain a Holding Company
                    License in Dubai, UAE, and be able to own and control
                    various assets, including real estate, stocks, or other
                    companies. Shuraa Business is here to assist you in setting
                    up your company in Dubai. Read on to learn more about the
                    process.
                  </p>
                </div>
              </Col>
              <Col lg={4}>
                <div className="form-parts mt-5">
                  <LetsTalk />
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HolidaySetup;
