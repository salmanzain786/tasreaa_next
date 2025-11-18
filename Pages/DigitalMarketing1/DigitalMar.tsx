"use client";

import { useEffect } from "react";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import ReviewSlider from "../../components/stories&success/ReviewSlider";
import WhyLicencecard from "../graphic/Lincescard/WhyLicencecard";
import MarketingServices from "./Components/MarketingServices";
import "./DigitalMar.css";

import GraphicTitle from "../../components/graphic/GraphicTitle";
import Helmet from 'react-helmet';


function DigitalMar() {
  // Handle hash navigation and scroll to section
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      // Remove the # symbol
      const elementId = hash.substring(1);
      const element = document.getElementById(elementId);
      
      if (element) {
        // Add a small delay to ensure the page is fully rendered
        setTimeout(() => {
          element.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
          });
        }, 100);
      }
    }
  }, []);

  const cardData = [
    {
      title: "Experienced Team",
      description:
        " Our digital marketing specialists have the skills and knowledge to develop strategies that work.",
    },
    {
      title: "Tailored Strategies",
      description:
        "We understand that each business is unique, so we create custom campaigns that align with your goals.",
    },
    {
      title: "Data-Driven Approach",
      description:
        "We continuously monitor and optimize your campaigns to ensure maximum effectiveness.",
    },
  ];
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/digital-marketing" />
      </Helmet>
      {/* Banner Title */}
      {/* <div className="bg-gradient ">
        <div className="custom-padding">
          <div className="container-custom">
            <div className="gra-con">
              <h1 className="text-white font-bold text-5xl leading-tight">
                <h2 className="text-gray-400 text-6xl font-light me-3">“</h2>
                Grow Your Business
              </h1>
              <p className="text-white mt-2 leading-tight">
                with Expert Digital Marketing <br /> Services
                <h2 className="text-gray-400 text-6xl font-light ms-3">”</h2>
              </p>
            </div>
          </div>
        </div>
      </div> */}

      <div className="bg-gradient ">
          <GraphicTitle
            title="Grow Your Business"
            subtitle="with Digital Marketing Experts"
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
           
          </div>
        </div>

      {/* Elevate Section */}
      <div className="custom-padding">
        <div className="container-custom">
          <div className="container-fluid">
            <div className="ele-section mt-5">
              <h4>Drive Traffic, Generate Leads, Increase Sales</h4>
              <p>
                In today’s digital landscape, having a strong online presence is
                essential for business growth. At Tasreea Business Center, our
                comprehensive digital marketing services are designed to help
                you reach your target audience, drive traffic, and increase
                conversions. From SEO to lead generation, we offer solutions
                tailored to your business needs.
              </p>
            </div>

            <MarketingServices />
          </div>
        </div>
      </div>
      <div className="whyLicnces-custome">
        <WhyLicencecard
          cardData={cardData}
          LeftTitle="Why Choose Tasreea Business Center for Digital Marketing?"
        />
      </div>
      <HereToHelp
        title="Ready to Grow Your Business Online?"
        description="Take your business to the next level with Tasreea Business Center’s
       expert digital marketing services."
        buttonText="Book A Free Consultation"
        buttonLink="#"
      />
      <ReviewSlider />
    </>
  );
}

export default DigitalMar;
