"use client";

import { useState } from "react";
const bannerImg = "/images/about-banner.png";
const missionImg = "/images/about-mission.png";
const core1 = "/images/core1.png";
const core2 = "/images/core2.png";
const core3 = "/images/core3.png";
import "./About.css";
import WhyTaseera from "./Components/WhyTaseera";
import OurPartner from "./Components/OurPartner";
import MeetExpert from "../Home/commonHome/MeetExtert";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import  Helmet  from 'react-helmet';

function About() {
  const [showThanks, setShowThanks] = useState<boolean>(false);

  const [selectedLicense, setSelectedLicense] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const licenseOptions = [
    "Industrial license",
    "Commercial license",
    "Professional license",
  ];

  return (
    <>
     <Helmet>
        <link rel="canonical" href="https://tasreea.ae/about" />     
     </Helmet>
     
      <div className="about-tas">
        {/* Banner Title */}
        <div className="bg-gradient ">
          <div className="">
            <div className="container-custom about-banner">
              <img
                src={bannerImg}
                alt="banner-img"
                className="d-none d-md-block"
              />
              <div className="gra-con">
                <h1 className="text-white font-bold text-5xl leading-tight">
                  Welcome To Tasreea <br /> Business Center
                </h1>
              </div>
            </div>
          </div>

          {/* ..... */}
          <div className="aboutFormPart d-block d-md-none">
            <div className="form-parts ">
              {!showThanks ? (
                <div>
                  <div className="-inside">
                    <h2>Lets Talk</h2>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Type Full Name "
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Email Adress"
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Mobile Number"
                      />
                    </div>
                    <div
                      className="form-group position-relative"
                      onBlur={() =>
                        setTimeout(() => setShowDropdown(false), 100)
                      }
                    >
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Select Business License"
                        readOnly
                        value={selectedLicense}
                        onFocus={() => setShowDropdown(true)}
                      />

                      {showDropdown && (
                        <div className="rounded-lg flex flex-wrap select-business ">
                          {licenseOptions.map((license) => (
                            <button
                              key={license}
                              className={`border-0 ${
                                selectedLicense === license ? "active" : ""
                              }`}
                              onClick={() => {
                                setSelectedLicense(license);
                                setShowDropdown(false);
                              }}
                            >
                              {license}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Type Your Message"
                      />
                    </div>
                  </div>
                  <div
                    className="btn-submit"
                    onClick={() => setShowThanks(true)}
                  >
                    <button>Submit</button>
                  </div>
                </div>
              ) : (
                <div className="thanks" style={{ minHeight: "300px" }}>
                  <h2>Thank You.</h2>
                  <span>We will reach you back</span>
                </div>
              )}
            </div>
          </div>
          {/* .... */}
          {/* Mobile UI - Banner Image Last */}
          <img
            src={bannerImg}
            alt="banner-img"
            className="d-block d-md-none w-100"
          />
        </div>
        {/* Content Section */}{" "}
        <div className="custom-padding">
          <div className="container-custom">
            <div className="container-fluid">
              <div className="row align-items-stretch mt-4">
                <div className="col-lg-9 col-md-6 col-12">
                  <div className="about-con-left">
                    <p>
                      Welcome to Tasreea Business Center, your premier
                      destination for comprehensive business solutions and
                      government services in the United Arab Emirates.
                      Established with a vision to simplify the complexities of
                      business setup and regulatory compliance, we have rapidly
                      grown to become a trusted name in the UAE's business
                      services sector.
                    </p>
                    <p className="mt-lg-5 mt-md-4 mt-3">
                      Founded by a team of seasoned professionals with extensive
                      experience in UAE business regulations and government
                      procedures, Tasreea Business Center emerged from a desire
                      to bridge the gap between ambitious entrepreneurs and the
                      intricate landscape of UAE business laws. Over the years,
                      we have helped countless businesses, from small startups
                      to large corporations, establish and expand their presence
                      in Dubai and Abu Dhabi.
                    </p>
                  </div>
                </div>
                <div className="col-lg-3 col-md-6 col-12 aboutFormPart d-none d-md-block">
                  <div className="form-parts">
                    {!showThanks ? (
                      <div>
                        <div className="-inside">
                          <h2>Lets Talk</h2>
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Type Full Name "
                            />
                          </div>
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Email Adress"
                            />
                          </div>
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Mobile Number"
                            />
                          </div>
                          <div
                            className="form-group position-relative"
                            onBlur={() =>
                              setTimeout(() => setShowDropdown(false), 100)
                            }
                          >
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Select Business License"
                              readOnly
                              value={selectedLicense}
                              onFocus={() => setShowDropdown(true)}
                            />

                            {showDropdown && (
                              <div className="rounded-lg flex flex-wrap select-business ">
                                {licenseOptions.map((license) => (
                                  <button
                                    key={license}
                                    className={`border-0 ${
                                      selectedLicense === license
                                        ? "active"
                                        : ""
                                    }`}
                                    onClick={() => {
                                      setSelectedLicense(license);
                                      setShowDropdown(false);
                                    }}
                                  >
                                    {license}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                          <div className="form-group">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Type Your Message"
                            />
                          </div>
                        </div>
                        <div
                          className="btn-submit"
                          onClick={() => setShowThanks(true)}
                        >
                          <button>Submit</button>
                        </div>
                      </div>
                    ) : (
                      <div className="thanks">
                        <h2>Thank You.</h2>
                        <span>We will reach you back</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mission Section */}
              <div className="about-mission mt-5">
                <div className="info-box">
                  <img
                    src={missionImg}
                    alt="Engage and Retain Your Audience"
                    className="img-fluid w-100"
                  />
                  <h3 className="mission-btn">Mission</h3>

                  <div className="mission-text">
                    <p>
                      Tasreea Business Center's mission is to simplify business
                      setup and government processes in the UAE. As authorized
                      Tasheel and Tawjeeh agents, we aim to empower
                      entrepreneurs and companies by providing efficient,
                      comprehensive services that foster economic growth and
                      contribute to the UAE's vision as a global business hub.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Core Value Section */}
        <section className="coreValueSec">
          <div className="bg-Core">
            <div className="custom-padding" style={{ paddingBottom: "50px" }}>
              <div className="container-custom">
                <div className="container-fluid">
                  <h2>Core Value</h2>
                  <div className="row">
                    <div className="col-lg-4 col-md-6 col-12">
                      <div className="corBox">
                        <p>
                          Excellence and Efficiency: We strive for excellence in
                          all our services, delivering efficient solutions that
                          save our clients time and resources. Our commitment to
                          quality ensures that every interaction with Tasreea
                          Business Center adds value to our clients' business
                          journey.
                        </p>
                        <div className="CoreimgText">
                          <img src={core1} alt="img" />
                          <h4>Excellence</h4>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6 mt-md-0 mt-4 col-12">
                      <div className="corBox">
                        <p>
                          Integrity and Transparency: We operate with unwavering
                          integrity, providing clear, honest guidance to our
                          clients. Our transparent approach builds trust and
                          fosters long-term relationships, ensuring our clients
                          feel confident and supported throughout their business
                          endeavors in the UAE.
                        </p>
                        <div className="CoreimgText">
                          <img src={core2} alt="img" />
                          <h4>Transparency</h4>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4 mt-lg-0 mt-4 col-12">
                      <div className="corBox">
                        <p>
                          Innovation and Adaptability: We embrace innovation,
                          continuously adapting our services to meet the
                          evolving needs of businesses in the UAE. Our
                          forward-thinking approach allows us to stay ahead of
                          market trends and offer cutting-edge solutions to our
                          diverse clientele.
                        </p>
                        <div className="CoreimgText">
                          <img src={core3} alt="img" />
                          <h4>Innovation</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <WhyTaseera />
        <OurPartner />
        <MeetExpert className="pe-md-0" />
        <HereToHelp
          title="We're Here To Help You!"
          description="Talk to one of our company formation experts about starting your business in the UAE"
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
      </div>
    </>
  );
}

export default About;
