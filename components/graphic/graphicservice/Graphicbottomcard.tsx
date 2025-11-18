import { Col, Row } from "react-bootstrap";
import GraphicService from "./GraphicService";
import "./graphiccard.css";

const Graphicbottomcard = ({ data }: any) => {
  return (
    <div>
      <div className="graphicservice">
        <div className="container-custom">
          <Row className="mt-3">
            {data.map((item: any, index: any) => (
              <Col
                key={index}
                lg={6}
                md={6}
                sm={12}
                className="mt-2 graphicservice-col"
              >
                <div className="graphicservice-wrapper">
                  <GraphicService
                    title={item.title}
                    description={item.description}
                  />
                </div>
              </Col>
            ))}
          </Row>
        </div>
      </div>
    </div>
  );
};

export default Graphicbottomcard;
