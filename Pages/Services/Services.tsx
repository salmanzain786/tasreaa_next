"use client";

import { Container } from "react-bootstrap";
import { useState } from "react";
import "../Services/Services.css";
const serHead = "/images/services_head.svg";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import ServicesTab from "./ServicesTab";
import DiscoverSec from "./Components/DiscoverSec";
import HereToHelp from "../../components/Here to help/HereToHelp";
import ReviewSlider from "../../components/stories&success/ReviewSlider";
import  Helmet  from 'react-helmet';

function Services({ showExtras = true }) {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <>
     <Helmet>
        <link rel="canonical" href="https://tasreea.ae/services" />    
     </Helmet>

      <div className="bg-gradient">
        <div className="container-custom">
          {/* Banner Services Section */}
          <div className="ser-banner">
            <Container className="text-center py-5">
              <h2 className="services-title">Services</h2>
              <div className="mb-sm-5 mb-2">
                <div className="services-header">
                  <p className="services-subtitle">Find Your Services</p>
                  <img
                    src={serHead}
                    alt="Decorative"
                    className="services-image"
                  />
                </div>
              </div>

              <div className="search-container">
                <div className="search-box">
                  <MagnifyingGlassIcon
                    className="search-icon"
                    width={20}
                    height={20}
                  />
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Services..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button className="search-button">Find</button>
                </div>
              </div>
            </Container>
          </div>
        </div>
      </div>

      {/* Tab Section Only Show if showExtras is true */}
      {showExtras && (
        <>
          <ServicesTab searchQuery={searchQuery} />
          <DiscoverSec />
          <HereToHelp
            title="We're Here To Help You!"
            description="Talk to one of our company formation experts about starting your business in the UAE"
            buttonText="Book A Free Consultation"
            buttonLink="#"
          />
          <ReviewSlider />
        </>
      )}
    </>
  );
}

export default Services;
