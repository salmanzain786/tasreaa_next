"use client";

import React, { useState } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import "./servic.css";

interface Service {
  category: string;
  tags: string[];
  items: string[];
}

const services: Service[] = [
  {
    category: "Department of Economic Development",
    tags: ["Business", "Certificates", "Licenses"],
    items: [
      "Issue Economic Licence - Tajer Abu Dhabi",
      "Issue Economic Licence - Mobdea",
      "Issue Economic Licence - Dual Licence",
      "Issue Economic Licence - Technology Licence",
      "Issue Economic Licence - Branches",
      "Issue Economic Licence - Freelancer Licence",
      "Issue Economic Licence - Industrial Leader - Individual",
      "Issue Economic Register Certificate - Industrial",
      "Issue Economic Licence - Instant Licence",
      "Issue a True Copy of Economic Licence",
      "Issue Vehicles Advertisements Permit",
      "Issue Temporary Kiosk Permit",
      "Pay Economic Licence Fines - Commercial",
    ],
  },
  {
    category: "Ministry of Human Resources & Emiratisation",
    tags: ["Business", "Residency"],
    items: [
      "Cancel Economic Licence - Commercial",
      "Cancel Economic Licence - Industrial",
      "Amend Economic Licence - Commercial",
      "Reserving Economic Name",
      "Get Certificate of Conformity",
    ],
  },
  {
    category: "Ministry of Human Resources & Emiratisation",
    tags: ["Business", "Residency"],
    items: [
      "Cancel Economic Licence - Commercial",
      "Cancel Economic Licence - Industrial",
      "Amend Economic Licence - Commercial",
      "Reserving Economic Name",
      "Get Certificate of Conformity",
    ],
  },
  {
    category: "Ministry of Human Resources & Emiratisation",
    tags: ["Business", "Residency"],
    items: [
      "Cancel Economic Licence - Commercial",
      "Cancel Economic Licence - Industrial",
      "Amend Economic Licence - Commercial",
      "Reserving Economic Name",
      "Get Certificate of Conformity",
    ],
  },
  {
    category: "Ministry of Human Resources & Emiratisation",
    tags: ["Business", "Residency"],
    items: [
      "Cancel Economic Licence - Commercial",
      "Cancel Economic Licence - Industrial",
      "Amend Economic Licence - Commercial",
      "Reserving Economic Name",
      "Get Certificate of Conformity",
    ],
  },
  {
    category: "Ministry of Human Resources & Emiratisation",
    tags: ["Business", "Residency"],
    items: [
      "Cancel Economic Licence - Commercial",
      "Cancel Economic Licence - Industrial",
      "Amend Economic Licence - Commercial",
      "Reserving Economic Name",
      "Get Certificate of Conformity",
    ],
  },
];

const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleCategoryClick = (category: string) => {
    setActiveCategory((prevCategory) =>
      prevCategory === category ? null : category
    );
  };

  return (
    <>
      {/* <div className="servic-title text-center my-4">
        <h2>
          <span className="queto-sign span">
            <span className="Poppinst-Italic"></span> Services "
          </span>
        </h2>
        <p className="services-text">Find Your Services</p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            marginTop: "15px",
          }}
        >
          <input
            type="text"
            placeholder="Services"
            style={{
              padding: "10px",
              width: "250px",
              borderRadius: "25px 0 0 25px",
              border: "1px solid #ccc",
              outline: "none",
            }}
          />
          <button
            style={{
              background: "#8BC34A",
              color: "#fff",
              padding: "10px 20px",
              border: "none",
              borderRadius: "0 25px 25px 0",
              cursor: "pointer",
            }}
          >
            Find
          </button>
        </div>
      </div> */}

      <Container className="my-4">
        <Row>
          {services.map((service, index) => (
            <Col md={2} key={index} className="mb-4">
              <Card>
                <Card.Body>
                <Card.Title
                  style={{ cursor: "pointer" }}
                  onClick={() => handleCategoryClick(service.category)}
                >
                    {service.category}
                  </Card.Title>
                  <Card.Text>
                    {service.tags.map((tag, i) => (
                      <span key={i} className="badge bg-primary me-2">
                        {tag}
                      </span>
                    ))}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
        {activeCategory && (
          <div
            className="mega-tab p-4 bg-light"
            style={{
              width: "100%",
              position: "relative",
              marginTop: "20px",
              borderRadius: "10px",
            }}
          >
            <h3 className="text-center">{activeCategory}</h3>
            <Row>
              {services
                .find((service) => service.category === activeCategory)
                ?.items.map((item, j) => (
                  <Col md={4} key={j} className="mb-2">
                    <Card className="p-3">{item}</Card>
                  </Col>
                ))}
            </Row>
          </div>
        )}
      </Container>
    </>
  );
};

export default Services;
