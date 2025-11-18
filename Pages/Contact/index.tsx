"use client";

import { Col, Form, Row } from "react-bootstrap";
import "./contact.css";

const xIcon = "/images/twitter.svg";
const pinterestIcon = "/images/pinterest.svg";
const instagramIcon = "/images/insta.svg";
const facebookIcon = "/images/fb.svg";
const linkedinIcon = "/images/linkedin.svg";
import HereToHelp from "../../components/Heretohelp/HereToHelp";

import { EnvelopeIcon, MapPinIcon, PhoneIcon } from "@heroicons/react/16/solid";
import { useState } from "react";
import Helmet from 'react-helmet';

const ContactUs = () => {
  const [checked, setChecked] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch('https://mail.tasreea.ae//send_mail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify({
          to: "salmanzaindev@gmail.com",
          subject: "Contact Form New Submission",
          body: `
          Name: ${formData.firstName} ${formData.lastName}<br>
          Email: ${formData.email}<br>
          Phone: ${formData.phone}<br>
          Message: ${formData.message}<br>
          `.trim()
        })
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          message: "",
        });
        setChecked(false);
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/contact" />
      </Helmet>
    <div>
      <div className="map-form">
        <div className="form-map" style={{ width: "100%", margin: "auto" }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3634.420908354192!2d54.51875337528301!3d24.366656964839326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e69dc23c810c7%3A0xbac25bb9da7fe5e8!2zVEFTUkVFQSBCVVNJTkVTUyBDRU5URVIgU0VSVklDRVMg2YXYsdmD2LIg2KrYs9ix2YrYuSDZhNiu2K_Zhdin2Kog2LHYrNin2YQg2KfZhNin2LnZhdin2YQ!5e0!3m2!1sen!2sin!4v1741065298272!5m2!1sen!2sin"
            width="100%"
            height="900"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        {/* contact form */}
        <div className="container-custom pb-5">
          <div className="fotm-group">
            <div className="container-fluid">
              <div className="contact-form">
                <Row className="g-5">
                  <Col xl={7} lg={6}>
                    <Form onSubmit={handleSubmit}>
                      <div className="form-wrapper">
                        <Row>
                          <Col md={6}>
                            <Form.Group controlId="firstName">
                              <Form.Control
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                required
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group controlId="lastName">
                              <Form.Control
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                required
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>

                      <div className="form-wrapper1">
                        <Row>
                          <Col md={6}>
                            <Form.Group controlId="email">
                              <Form.Control
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                              />
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group controlId="phone">
                              <Form.Control
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={handleInputChange}
                                required
                              />
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>
                      <div className="form-wrapper-textarea">
                        <Form.Group controlId="message" className="form-text">
                          <Form.Control
                            as="textarea"
                            name="message"
                            placeholder="Type your Message"
                            value={formData.message}
                            onChange={handleInputChange}
                            required
                          />
                        </Form.Group>
                        <div className="form-checkbox">
                          <div className="form">
                            <Form.Group
                              controlId="promotionalEmails"
                              className="mt-3"
                            >
                              <Form.Check
                                className="custom-checkbox"
                                type="checkbox"
                                label="I agree to receive promotional emails"
                                checked={checked}
                                onChange={() => setChecked(!checked)}
                              />
                            </Form.Group>
                          </div>
                          <button
                            type="submit"
                            className="mt-3 success fw-bold text-white"
                            disabled={isSubmitting}
                            style={{
                              border: 'none',
                              cursor: isSubmitting ? 'not-allowed' : 'pointer'
                            }}
                          >
                            {isSubmitting ? 'Sending...' : 'Send'}
                          </button>
                        </div>

                        {/* Status Messages */}
                        {submitStatus === "success" && (
                          <div className="alert alert-success mt-3">
                            Thank you! Your message has been sent successfully.
                          </div>
                        )}
                        {submitStatus === "error" && (
                          <div className="alert alert-danger mt-3">
                            Sorry, there was an error sending your message. Please try again.
                          </div>
                        )}
                      </div>
                    </Form>
                  </Col>
                  <Col xl={5} lg={6}>
                    <div className="contact-info">
                      <div className="display-4 text-white fw-bold">Contact Information</div>
                      <div className="card-text">
                        <EnvelopeIcon className="envolap" />
                        <p>
                          <a
                            href="mailto:info@tarseao.ae"
                            style={{ color: "white" }}
                          >
                            info@tarseao.ae
                          </a>{" "}
                          <br />
                          <a
                            href="mailto:support@tarseao.ae"
                            style={{ color: "white" }}
                          >
                            Support@tarseao.ae
                          </a>
                        </p>
                      </div>

                      <div className="card-call">
                        <PhoneIcon className="envolap" />
                        <div className="call">
                          <a href="tel:   +971025523934" className="form-call">
                            {" "}
                            +971025523934
                          </a>
                          <br />
                          <a href="tel:   +971025523934" className="form-call">
                            {" "}
                            +971025523934
                          </a>
                        </div>
                      </div>

                      <div className="card-location ">
                        <MapPinIcon className="envolap" />
                        <p className="text-white">
                          <br />
                          Abu Dhabi Mussaffah M4 next to Al HailHolding Building
                          Block 10 Department of Transport Previously integrated
                          building
                        </p>
                      </div>
                      <div className="social-icons">
                        <div className="footer-icon  ">
                          <div className="social-icon">
                            <img src={xIcon} alt="X" />
                          </div>
                          <div className="social-icon">
                            <img src={pinterestIcon} alt="Pinterest" />
                          </div>
                          <div className="social-icon">
                            <img src={instagramIcon} alt="Instagram" />
                          </div>

                          <div className="social-icon">
                            <img src={facebookIcon} alt="Facebook" />
                          </div>
                          <div className="social-icon">
                            <img src={linkedinIcon} alt="LinkedIn" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HereToHelp
        title="Ready to Start Your Journey?"
        description="Don’t miss this opportunity to turn your passion into a thriving business!
                      Click the button below to begin your application."
        buttonText="Start Your Application Now!"
        buttonLink="#"
      />
    </div>
    </>
  );
};

export default ContactUs;
