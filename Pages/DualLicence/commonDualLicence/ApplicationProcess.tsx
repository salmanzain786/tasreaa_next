import { Col, Row } from "react-bootstrap";

const ApplicationProcess = () => {
  return (
    <>
      <div className="custom-padding">
        <div className="container-fluid container-custom">
          <div className="how-it-works main-margin-bottom">
            <h2 className="section-title">Application Process</h2>
            <Row className="steps">
              <Col md={4} className="step">
                <div className="step-boxes">
                  <div className="step-header">
                    <div className="step-number">
                      <span>1</span>
                    </div>
                    <h3 className="step-title">Submit Application</h3>
                  </div>
                  <p className="step-description custom-flex-remove">
                    Complete and submit your application along with required
                    documents.
                  </p>
                </div>
              </Col>
              <Col md={4} className="step">
                <div className="step-boxes">
                  <div className="step-header">
                    <div className="step-number">
                      <span>2</span>
                    </div>
                    <h3 className="step-title">Obtain Approvals</h3>
                  </div>
                  <p className="step-description custom-flex-remove">
                    Receive necessary approvals from the relevant authorities.
                  </p>
                </div>
              </Col>
              <Col md={4} className="step"></Col>
            </Row>
          </div>
        </div>
      </div>
    </>
  );
};

export default ApplicationProcess;
