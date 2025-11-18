"use client";

import { useState } from "react";
import GraphicTitle from "../../components/graphic/GraphicTitle";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import EntrepreneurSection from "../AbuDhabi/commonAbuDhabi/EntrepreneurSection";
import RequiredDocuments from "../BusinessSetup/commonBusinessSetup/RequiredDocuments";

import WhyLicencecard from "../graphic/Lincescard/WhyLicencecard";
import ApplicationProcess from "./commonDualLicence/ApplicationProcess";
import Benefits from "./commonDualLicence/Benefits";
import "./DualLicence.css";
import Helmet from 'react-helmet';

// KeyBenefits data
const dualData = [
  {
    title: "Seamless Operations",
    description:
      " Operate both in a free zone and on the mainland without the need for separate licenses.",
  },
  {
    title: "Cost-Effective",
    description:
      " Reduces operational costs significantly—no need for additional office space or local service agents.",
  },
  {
    title: "Quick Approva",
    description:
      " Enjoy expedited processing times, with approvals often granted within 2-3 business days.",
  },
];
const newData = {
  title: "Required Documents",
  description:
    "Prepare the following documents to apply for your Dual Licence:",
  documents: [
    "A copy of the parent company’s free zone business license.",
    "No Objection Letter (NOC) from the free zone authority.",
    "An undertaking document stating that your business has a branch outside the free zone.",
  ],
};
//  Dual Licence data
export const dualLicenceBenefits = {
  title: "Benefits of Having a Dual Licence",
  benefits: [
    {
      title: "Broader Market Access",
      description:
        "Tap into both free zone and mainland markets, increasing your customer reach.",
    },
    {
      title: "Operational Flexibility",
      description:
        "Conduct business without geographical restrictions, enhancing growth opportunities.",
    },
    {
      title: "Simplified Compliance",
      description:
        "Streamlined processes reduce bureaucratic hurdles, allowing you to focus on your business.",
    },
  ],
};

const DualLicence = () => {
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
        <link rel="canonical" href="https://tasreea.ae/dual-licence" />
      </Helmet>
      <div className="dual-license">
        {/* GraphicTitle section --------- */}
        <div className="bg-gradient ">
          <GraphicTitle
            title="Obtain Your Dual <br /> Licence in Abu Dhabi"
            subtitle="Unlock Your Business Potential"
            showSubtitle={false}
            useFlex={false}
            // maxWidth="700px"
            align="start"
            titleClass="my-dual-title"
            subtitleClass="my-custom-subtitle"
            quoteLeftClass="custom-dual-left"
            quoteRightClass="custom-dual-right"
          />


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
        {/* EntrepreneurSection  section --------- */}
        <EntrepreneurSection
          title="Expand Your Business Horizons"
          description="Unlock the potential of your business by obtaining a Dual Licence in Abu Dhabi! This innovative licensing option allows companies operating in free zones to extend their operations to the mainland, providing greater flexibility and access to a wider customer base."
        />
        {/* KeyBenefits  section --------- */}

        <WhyLicencecard
          cardData={dualData}
          LeftTitle="Why Choose a Dual Licence?"
        />
        {/* RequiredDocuments section */}
        <RequiredDocuments
          maxWidth="1100px"
          title={newData.title}
          description={newData.description}
          documents={newData.documents}
        />
        {/*Benefits section */}
        <Benefits data={dualLicenceBenefits} />
        {/* ApplicationProcess section */}
        <ApplicationProcess />
        {/* HereToHelp  section --------- */}
        <HereToHelp
          title="Ready to Expand Your Business?"
          description="Don’t miss out on this opportunity! Click below to start your application 
          for a Dual Licence today!"
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
      </div>
    </>
  );
};

export default DualLicence;
