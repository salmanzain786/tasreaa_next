// import React from "react";
import { Col, Row } from "react-bootstrap";

const HowItWorks = () => {
  return (
    <div className="custom-padding">
      <div className="container-fluid container-custom">
      <div className="how-it-works">
        <h2 className="section-title">How It Works</h2>
        <Row className="steps">
          <Col md={4} className="step">
            <div className="step-boxes">
              <div className="step-header">
                <div className="step-number">
                  <span>1</span>
                </div>
                <h3 className="step-title">Choose Your Activity</h3>
              </div>
              <p className="step-description">
                Select from a wide range of commercial activities that suit your
                business model.
              </p>
            </div>
          </Col>
          <Col md={4} className="step">
            <div className="step-boxes">
              <div className="step-header">
                <div className="step-number">
                  <span>2</span>
                </div>
                <h3 className="step-title">Submit Your Application</h3>
              </div>
              <p className="step-description">
                Complete the online application by sending required documents.
              </p>
            </div>
          </Col>
          <Col md={4} className="step">
            <div className="step-boxes">
              <div className="step-header">
                <div className="step-number">
                  <span>3</span>
                </div>
                <h3 className="step-title">Receive Your License</h3>
              </div>
              <p className="step-description">
                Get your Tajer Abu Dhabi Economic License swiftly and start
                operating legally.
              </p>
            </div>
          </Col>
        </Row>
        <h3 className="section-subtitle">Terms of Service</h3>
        <p className="terms-text">
          The license is valid for one year upon issuance and can be renewed
          without a location for the economic establishment for the first 3
          years only. The license cannot be renewed without a location for the
          establishment after 3 years.
          The legal age of the applicant is not less than 18 years.
        </p>
        
      </div>
    </div>
    </div>
  );
};

export default HowItWorks;
