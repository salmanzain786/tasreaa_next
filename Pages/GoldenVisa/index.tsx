"use client";

// import React from "react";
import GraphicTitle from "../../components/graphic/GraphicTitle";
import BanafitGoldenVisa from "./Components/BanafitGoldenVisa";
// const golderVisa4 = "/images/golderVisa4.png";
import EntrepreneurSection from "../AbuDhabi/commonAbuDhabi/EntrepreneurSection";
import KeyBenefits from "../AbuDhabi/commonAbuDhabi/KeyBenefits";
import "./GoldenVisa.css";
const visaImage = "/images/visa.png";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import { useState } from "react";
import Helmet from 'react-helmet';

// KeyBenefits data
const benefitsData2 = [
  {
    title: "Investors",
    description:
      "The UAE government recognizes the importance of foreign investment and offers the Golden Visa to investors interested in investing in the country. This type of visa is ideal for individuals who want to start a business, purchase real estate, or invest in the UAE banks.",
  },
  {
    title: "Entrepreneurs",
    description:
      "The Golden Visa is also available to entrepreneurs who are interested in starting or expanding their businesses in the UAE. This visa provides entrepreneurs access to world-class infrastructure, a talented workforce, and a favorable business environment.",
  },
  {
    title: "Individuals with Outstanding Talent",
    description:
      "The UAE Golden Visa is also available to individuals with outstanding talents, such as artists, scientists, doctors, and researchers.",
  },
  {
    title: "Remarkable Students",
    description:
      "Students who show unique aptitude can also be considered for a Golden Visa.",
  },
];
// KeyBenefits data
const benefitsData3 = [
  {
    title: "Investors",
    description:
      "Minimum investment of AED 2 million in UAE real estate Or AED 2 million investment in an approved investment fund Or AED 2 million company investment / partnership",
  },
  {
    title: "Entrepreneurs",
    description:
      "Ownership of a successful project with minimum value of AED 500,000 Approval from an accredited business incubator in the UAEv",
  },
  {
    title: "Specialized Talents and Researchers",
    description:
      "Specialists in science and knowledge Must have accreditation from relevant UAE authorities",
  },
  {
    title: "Outstanding Students",
    description:
      "Minimum grade of 95% in secondary schools University students with a GPA of 3.75 or higher",
  },
];

const GoldenVisa = () => {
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
        <link rel="canonical" href="https://tasreea.ae/golden-visa" />
      </Helmet>
      <div className="golden-visa">
        <div className="bg-gradient ">
          <div className="container-custom position-relative">
            <GraphicTitle
              title="Secure Your Future <br />with the UAE Golden Visa"
              subtitle="Enjoy long-term residency in one of the world’s most dynamic economies."
              showSubtitle={true}
              align="start"
              titleClass="economic-custom-title"
              quoteLeftClass=".custom-dual-left"
              quoteRightClass=".custom-dual-right"
              zIndex={1}
            />
            <div className="visa-image">
              <img src={visaImage} alt="" />
            </div>
          </div>
          <div className="aboutFormPart d-block d-md-none pb-5">
            <div className="form-parts">
              {!showThanks ? (
                <div>
                  <div className="-inside">
                    <h2>Lets Talk</h2>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Type Full Name"
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Email Address"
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
                <div className="thanks">
                  <h2>Thank You.</h2>
                  <span>We will reach you back</span>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* EntrepreneurSection start----- */}
        <EntrepreneurSection title="The UAE Golden Visa offers you the opportunity to live, work, and invest in the UAE without the need for a local sponsor. With its flexible terms and numerous benefits, this long-term residency program is designed for investors, entrepreneurs, skilled professionals, and outstanding students." />

        {/* KeyBenefits  section --------- */}
        <KeyBenefits title="Eligibility Categories" benefits={benefitsData2} />


        

        <BanafitGoldenVisa />

        {/* No Sponsorship Required */}
        <div className="custom-padding">
          <div className="container-custom">
            <div className="container-fluid">
              <div className="noSponsorship">
                <h2>No Sponsorship Required</h2>
                <p className="text-white">
                  One of the biggest benefits of the UAE Golden Visa is that it
                  eliminates the need for a sponsor. This makes the process of
                  obtaining a visa much easier and less complicated. As an
                  applicant, you won't have to worry about finding a sponsor or
                  obtaining a sponsor's approval.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* What I Requirment Section */}
        <div className="req-sec">
          <KeyBenefits
            title="What is The Requirements"
            benefits={benefitsData3}
          />
        </div>

        {/* Apply Now Section */}
        <HereToHelp
          title="Apply Now For  Golden Visa "
          description=""
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
      </div>
    </>
  );
};

export default GoldenVisa;
