"use client";

// import React from 'react'
import "./Economic.css";
import GraphicTitle from "../../components/graphic/GraphicTitle";
import EntrepreneurSection from "../AbuDhabi/commonAbuDhabi/EntrepreneurSection";
import WhyLicencecard from "../graphic/Lincescard/WhyLicencecard";
import Application from "./commonEconomic/Application";
import Benefits from "../DualLicence/commonDualLicence/Benefits";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import Helmet from 'react-helmet';
// import { useState } from "react";
import LetsTalk from "../../components/LetsTalk";
export const benefitsData = {
  title: "Benefits of the Mobdea Licence",
  benefits: [
    {
      title: "No Physical Office Required ",
      description:
        "Enjoy the freedom of running your business from home, reducing overhead costs.",
    },
    {
      title: "Empowerment and Support",
      description:
        "Join a community that prioritizes female entrepreneurship and provides necessary resources for success.",
    },
    {
      title: "Legal Compliance",
      description:
        "Operate within a structured framework that ensures legal accountability and support",
    },
  ],
};

const economicData = [
  {
    title: "Home-Based Flexibility",
    description:
      " Operate your business from the comfort of your home without the need for a physical office.",
  },
  {
    title: "Supportive Environment",
    description:
      " Be part of Abu Dhabi's commitment to empowering female entrepreneurs and fostering creativity.",
  },
  {
    title: "Diverse tivities",
    description:
      " Choose from a selection of 44 approved activities, primarily focused on the creative sector.",
  },
];
const Economic = () => {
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
        <link rel="canonical" href="https://tasreea.ae/economic" />
      </Helmet>
      <div className="economic-licence">
        <div className="bg-gradient ">
          <GraphicTitle
            title="Issue Your Economic <br /> Licence - Mobdea"
            useFlex={false}
            // maxWidth="700px"
            align="start"
            titleClass="economic-custom-title"
            quoteLeftClass="economic-quote-left"
            quoteRightClass="economic-quote-right"
          />

          <div className="aboutFormPart d-block d-md-none pb-5">
            <div className="form-parts">
              <LetsTalk />
            </div>
          </div>
        </div>
        {/* EntrepreneurSection  section --------- */}
        <EntrepreneurSection
          title="Empowering Emirati Women <br /> Entrepreneurs"
          description="Welcome to the Mobdea Economic Licence application portal! This unique initiative is designed exclusively for Emirati women, enabling you to start and operate a home-based business in the creative sector."
        />
        {/* KeyBenefits  section --------- */}
        <WhyLicencecard
          cardData={economicData}
          LeftTitle="Why Choose the Mobdea Licence?"
        />
        {/* ApplicationProcess section --------- */}
        <Application />
        {/*Benefits section */}
        <Benefits data={benefitsData} />

        {/* HereToHelp  section --------- */}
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

export default Economic;
