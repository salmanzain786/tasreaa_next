import { Card, Col, Row } from "react-bootstrap";
import "./cards.css";
import { CalendarIcon } from "@heroicons/react/16/solid";

const GradientCard = () => {
  return (
    <>
        <div className="gradient-card-container">
      <div className="container-custom">
          <div className="card-container">
            <Row className="gx-0 gy-4">
              {" "}
              {/* g-4 adds spacing between columns */}
              <Col md={6} lg={6}>
                <Card className="gradient-card">
                  <div>
                    <div className="card-title">
                      <span>
                        <CalendarIcon width={24} height={23} color="#9DCD7B" />
                      </span>{" "}
                      <h2>Tax Efficiency</h2>
                    </div>
                    <p>
                      Despite introducing 5% VAT and 9% corporate tax, Dubai’s
                      tax regime remains relatively low.
                    </p>
                  </div>
                </Card>
              </Col>
              <Col md={6} lg={6}>
                <Card className="gradient-card">
                  <div>
                    <div className="card-title">
                      <span>
                        <CalendarIcon width={24} height={23} color="#9DCD7B" />
                      </span>{" "}
                      <h2> Loss Protection</h2>
                    </div>
                    <p>
                      Holding entities in Dubai protect against liabilities,
                      isolating subsidiaries from each other’s debts.
                    </p>
                  </div>
                </Card>
              </Col>
              <Col md={6} lg={6}>
                <Card className="gradient-card">
                  <div>
                    <div className="card-title">
                      <span>
                        <CalendarIcon width={24} height={23} color="#9DCD7B" />
                      </span>{" "}
                      <h2>Risk Mitigation</h2>
                    </div>
                    <p>
                      A Dubai-based holding company reduces risk by shielding
                      your business from subsidiary debts and liabilities.
                    </p>
                  </div>
                </Card>
              </Col>
              <Col md={6} lg={6}>
                <Card className="gradient-card">
                  <div>
                    <div className="card-title">
                      <span>
                        <CalendarIcon width={24} height={23} color="#9DCD7B" />
                      </span>{" "}
                      <h2> Strategic Location</h2>
                    </div>
                    <p>
                      Dubai’s prime location offers unmatched access to key
                      markets in Asia, Africa, and Europe.
                    </p>
                  </div>
                </Card>
              </Col>
            </Row>
          </div>
        </div>
      </div>
    </>
  );
};

export default GradientCard;
