// import React from 'react';
import { Container, Row, Col } from "react-bootstrap";

const Application = () => {
  return (
    <div className="custom-padding">
      <Container fluid className="container-custom">
        <div className="application-processs main-margin-bottom">
          <h2 className="section-title">Application Process</h2>
          <Row className="steps">
            {/* Step 1 */}
            <Col md={4} className="step">
              <div className="step-boxes">
                <div className="step-header">
                  <div className="step-number">
                    <span>1</span>
                  </div>
                  <h3 className="step-title">
                    Ensure you meet the requirements
                  </h3>
                </div>
                <div className="step-description custom-flex-remove">
                  <ul className="step-list ">
                    <li>Must be an Emirati woman.</li>
                    <li>No prior licensing from any authority in Abu Dhabi.</li>
                  </ul>
                </div>
              </div>
            </Col>

            {/* Step 2 */}
            <Col md={4} className="step">
              <div className="step-boxes">
                <div className="step-header">
                  <div className="step-number">
                    <span>2</span>
                  </div>
                  <h3 className="step-title">Gather Required Documents</h3>
                </div>
                <div className="step-description custom-flex-remove">
                  <ul className="step-list">
                    <li>Proof of Emirati nationality.</li>
                    <li>House ownership documentation.</li>
                    <li>Approvals related to your chosen economic activity.</li>
                  </ul>
                </div>
              </div>
            </Col>

            {/* Step 3 */}
            <Col md={4} className="step">
              <div className="step-boxes">
                <div className="step-header">
                  <div className="step-number">
                    <span>3</span>
                  </div>
                  <h3 className="step-title">Submit Your Application</h3>
                </div>
                <p className="step-description custom-flex-remove">
                  Applications can be submitted through our channel.
                </p>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </div>
  );
};

export default Application;
