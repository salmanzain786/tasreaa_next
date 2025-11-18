"use client";

// import React from 'react'
import HowItWorks from "./commonAbuDhabi/HowItWorks";
import "./AbuDhabi.css";
import GraphicTitle from "../../components/graphic/GraphicTitle";
import EntrepreneurSection from "./commonAbuDhabi/EntrepreneurSection";
import KeyBenefits from "./commonAbuDhabi/KeyBenefits";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import Helmet from 'react-helmet';
// import { useState } from "react";
import LetsTalk from "../../components/LetsTalk";
// KeyBenefits data
const benefitsData1 = [
  {
    title: "Flexible Setup",
    description:
      "Operate without a physical office requirement, allowing you to start your business from anywhere.",
  },
  {
    title: "Diverse Activities",
    description:
      "Engage in various commercial activities tailored to your business needs.",
  },
  {
    title: "Cost Effective",
    description:
      "Enjoy competitive pricing structures that make starting your business more accessible.",
  },
  {
    title: "Government Support",
    description:
      "Benefit from resources and guidance provided by Abu Dhabi's economic development authorities.",
  },
];

const AbuDhabi = () => {
  // const [showThanks, setShowThanks] = useState<boolean>(false);
  // const [selectedLicense, setSelectedLicense] = useState("");
  // const [showDropdown, setShowDropdown] = useState(false);

  // const licenseOptions = [
  //   "Industrial license",
  //   "Commercial license",
  //   "Professional license",
  // ];
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/abu-dhabi" />
      </Helmet>
      <div className="abu-dhabi">
        {/* GraphicTitle section --------- */}
        <div className="bg-gradient ">
          <GraphicTitle
            title="Tajer Abu Dhabid<br /> Economic License"
            subtitle="Unlock Your Business Potential"
            showSubtitle={true}
            useFlex={false}
            // maxWidth="700px"
            align="start"
            titleClass="my-custom-title"
            subtitleClass="my-custom-subtitle"
            quoteLeftClass="custom-quote-left"
            quoteRightClass="custom-quote-right"
          />
          <div
            className="aboutFormPart d-block d-md-none pb-5 position-relative"
            style={{ zIndex: 999 }}
          >
            <div className="form-parts">
             <LetsTalk />
            </div>
          </div>
        </div>
        {/* EntrepreneurSection  section --------- */}
        <EntrepreneurSection
          title="Start your entrepreneurial<br /> journey in Abu Dhabi with ease<br /> and flexibility."
          description="Are you ready to launch your business in one of the fastest-growing economies in the world? The Tajer Abu Dhabi Economic License offers you a unique opportunity to operate legally in the UAE without the need for a physical office space. This license is designed for entrepreneurs, freelancers, and small businesses looking to thrive in a dynamic market."
        />
        {/* KeyBenefits  section --------- */}
        <KeyBenefits title="Key Benefits" benefits={benefitsData1} />
        {/* HowItWorks  section --------- */}
        <HowItWorks />
        {/* HereToHelp  section --------- */}
        <HereToHelp
          title="We're Here To Help You!"
          description="Talk to one of our company formation experts about starting 
           your business in the UAE"
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
      </div>
    </>
  );
};

export default AbuDhabi;
