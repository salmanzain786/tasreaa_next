import { Row, Col, Form, Button } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const xIcon = "/images/twitter.svg";
const pinterestIcon = "/images/pinterest.svg";
const instagramIcon = "/images/insta.svg";
const facebookIcon = "/images/fb.svg";
const linkedinIcon = "/images/linkedin.svg";
const logo = "/images/logo2.svg";

import "./footer.css";

const footerLinks = [
  {
    title: "Business Setup",
    links: [
      { label: "Commercial License", url: "#" },
      { label: "Industrial License", url: "#" },
      { label: "Professional License", url: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Department of Economic Development", url: "/economic" },
      { label: "Ministry of HR and Emiratisation", url: "#" },
      { label: "Federal Authority for Identity, Citizenship", url: "#" },
      { label: "Abu Dhabi Police", url: "/abuDhabi" },
      { label: "Tasheel & Tawjeeh", url: "#" },
      { label: "Judicial Department", url: "# " },
    
    ],
  },
  {
    title: "Community",
    links: [
      { label: "About Us", url: "/about" },
      { label: "Client stories", url: "/blogs" },
      { label: "Why Tasreea", url: "#" },
      { label: "Blog", url: "/blogs" },
      { label: "Business Center", url: "business" },
    ],
  },
  {
    title: "Media Services",
    links: [
      { label: "Search engine optimization", url: "/digital#seo-section" },
      { label: "Search engine marketing", url: "/digital#sem" },
      { label: "Pay per click advertising", url: "/digital#ppc" },
      { label: "Email Marketing", url: "/digital#email" },
      { label: "Lead Generation", url: "/digital#lead" },
    ],
  },
];

const socialIcons = [
  { src: xIcon, alt: "X" },
  { src: pinterestIcon, alt: "Pinterest" },
  { src: instagramIcon, alt: "Instagram" },
  { src: facebookIcon, alt: "Facebook" },
  { src: linkedinIcon, alt: "LinkedIn" },
];

const Footer = () => (
  <div>
    <div className="footer">
      <div className="container-custom container-fluid">
        <Row className="align-items-start p-0px 9px">
          <Col md={3}>
            <div className="logo-footer">
              <img src={logo} alt="logo" />
            </div>
          </Col>
          <Col lg={9} md={12}>
            <Row>
              {footerLinks.map((col) => (
                <Col
                  lg={3}
                  md={3}
                  sm={6}
                  xs={6}
                  key={col.title}
                  className="footer-text"
                >
                  <h6 className="fw-bold">{col.title}</h6>
                  <ul className="list-unstyled">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <a href={link.url}>{link.label}</a>
                      </li>
                    ))}
                  </ul>
                </Col>
              ))}
            </Row>
            <div className="margin-top">
              <Row>
                <Col md={8} className="mx-auto">
                  <Form className="footer-sarch-box">
                    <Form.Control
                      type="email"
                      placeholder="subscribe to our newsletter"
                      className="form-input"
                    />
                    <Button className="form-button">
                      <h4>Subscribe</h4>
                    </Button>
                  </Form>
                </Col>
                <Col>
                  <div className="footer-icon">
                    {socialIcons.map((icon) => (
                      <div className="social-icon" key={icon.alt}>
                        <img src={icon.src} alt={icon.alt} />
                      </div>
                    ))}
                  </div>
                </Col>
              </Row>
            </div>
          </Col>
        </Row>
      </div>
      <div className="footer-heading">
        <p className="m-0 text-light">
          All rights reserved to tasreea business center 2025©
        </p>
      </div>
    </div>
  </div>
);

export default Footer;
