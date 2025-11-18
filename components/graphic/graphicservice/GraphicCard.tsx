"use client";

  // import { useState } from "react";

import "./graphiccard.css";
import { Col, Row } from "react-bootstrap";
import GraphicService from "./GraphicService";
import LetsTalk from "../../LetsTalk";
const servicesData = [
  {
    title: "Social Media Graphics",
    description:
      "Drive engagement with custom-made designs for Facebook, Instagram, LinkedIn, and more. Each graphic is optimized for the platform and tailored to your brand’s voice.",
  },
  {
    title: "Posters & Flyers",
    description:
      "Make an impact with eye-catching posters and flyers that convey your message with style and clarity—perfect for events, promotions, and announcements.",
  },
  {
    title: "Billboard Design",
    description:
      "Take your brand to new heights with billboard designs that are bold, clear, and unforgettable. We ensure your visuals stand out, even from a distance.",
  },
];

const GraphicCard = ({
  services = servicesData,
  extraClass,
  cardtitle,
}: any) => {
    // const [showThanks, setShowThanks] = useState<boolean>(false);

  return (
    <div>
      <div className="graphicservice">
        <div className="container-custom">
          <Row>
            <Col xl={9} md={12}>
              <div className={`graphic-card ${extraClass}`}>
                <div className="graphicservices">
                  <h2> {cardtitle} </h2>
                </div>
                {/*  Top 3 Cards */}
                <Row>
                  {services.slice(0, 3).map((service: any, index: any) => (
                    <Col
                      key={index}
                      lg={4}
                      md={6}
                      sm={12}
                      className={`mt-2 ${index === 2 ? "full-width-card" : ""}`}
                    >
                      <GraphicService
                        title={service.title}
                        description={service.description}
                      />
                    </Col>
                  ))}
                </Row>
              </div>
            </Col>

            {/* Right Side Form */}
            <Col xl={3} lg={12} md={12} className="mt-2">
              <div className={`form-parts ${extraClass}`}>
                <LetsTalk />
              </div>
            </Col>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default GraphicCard;
