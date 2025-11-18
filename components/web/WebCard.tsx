import { Col, Row } from "react-bootstrap";
import GraphicService from "../graphic/graphicservice/GraphicService";

const WebCard = () => {
  return (
    <div>
      <div className="graphicservice">
        <div className="container-custom">
          <Row className="mt-3">
            <Col lg={12} md={6} sm={12} className="mt-2 graphicservice-col">
              <div className="graphicservice-wrapper">
                <GraphicService
                  title="Landing Page Design"
                  description="Convert visitors into leads with targeted landing pages that are visually appealing and focused on driving specific actions.
                  "
                />
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default WebCard;
