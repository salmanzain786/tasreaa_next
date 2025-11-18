"use client";

// import { useState } from "react";
const img1 = "/images/marSer_1.png";
const img2 = "/images/marSer_2.png";
const img3 = "/images/marSer_3.png";
const img4 = "/images/marSer_4.png";
const seo1 = "/images/seo1.png";
const seo2 = "/images/seo2.png";
const seo3 = "/images/seo3.png";
const sem = "/images/sem-img.jpg";
import LetsTalk from "../../../components/LetsTalk";
function MarketingServices() {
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
      <div id="seo-section" className="mark-services">
        <div className="mark_title">
          <h2>Our Digital Marketing Services</h2>
        </div>
        <div className="row d-flex flex-column flex-md-row">
          {/* Search Engine Section */}
          <div className="col-lg-9 col-12 position-relative">
            <div className="seo-image-container">
              <img
                src={img1}
                alt="SEO Optimization"
                className="img-fluid w-100"
              />
              <h2 className="overlay-title">
                Search Engine Optimization (SEO)
              </h2>
            </div>

            <div className="content-overlay">
              <div className="info-box p-4">
                <h3 className="d-flex align-items-center gap-2 mb-2">
                  <img
                    src={seo1}
                    alt="SEO Optimization"
                    className="img-fluid w-100"
                  />
                  Boost Your Visibility on Search Engines
                </h3>
                <ul className="ps-0 mb-0">
                  <li>
                    Our SEO experts use proven strategies to improve your
                    website's ranking on search engines, making it easier for
                    potential customers to find you. We optimize every aspect of
                    your site, from keywords to technical performance, to drive
                    organic traffic and increase your online visibility.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Let's Talk Section */}
          <div  className="col-lg-3 col-12 mt-lg-0 mt-4">
            <div className="form-parts">
              <LetsTalk />
            </div>
          </div>

          {/* Engage and Retain Your Audience */}
          <div id="email" className="col-lg-6 col-12 position-relative mt-4">
            <div className="seo-image-container">
              <img
                src={img2}
                alt="Engage and Retain Your Audience"
                className="img-fluid w-100"
              />
              <h2 className="overlay-title">Email Marketing</h2>
            </div>

            <div className="content-overlay">
              <div className="info-box p-4">
                <h3 className="d-flex align-items-center gap-2 mb-2">
                  <img
                    src={seo2}
                    alt="Engage and Retain Your Audience"
                    className="img-fluid w-100"
                  />
                  Engage and Retain Your Audience
                </h3>
                <ul className="ps-0 mb-0">
                  <li>
                    Email marketing is one of the most effective ways to nurture
                    leads and maintain customer relationships. We create
                    personalized email campaigns that keep your audience
                    engaged, drive conversions, and foster brand loyalty.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Pay-Per-Click (PPC) Advertising */}
          <div id="ppc" className="col-lg-6 col-12 position-relative mt-4">
            <div className="seo-image-container">
              <img
                src={img3}
                alt="Pay-Per-Click (PPC) Advertising"
                className="img-fluid w-100"
              />
              <h2 className="overlay-title">Pay-Per-Click (PPC) Advertising</h2>
            </div>

            <div className="content-overlay">
              <div className="info-box p-4">
                <h3 className="d-flex align-items-center gap-2 mb-2">
                  <img
                    src={seo3}
                    alt="Pay-Per-Click (PPC) Advertising"
                    className="img-fluid w-100"
                  />
                  Drive Immediate Traffic with PPC Ads
                </h3>
                <ul className="ps-0 mb-0">
                  <li>
                    PPC advertising is an effective way to reach potential
                    customers quickly. We design and manage campaigns that fit
                    your budget and objectives, delivering measurable results
                    and helping you get the most out of your advertising spend.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Lead Generation Section */}
          <div id="lead" className="col-12 position-relative mt-4">
            <div className="seo-image-container">
              <img
                src={img4}
                alt="SEO Optimization"
                className="img-fluid w-100"
              />
              <h2 className="overlay-title">Lead Generation</h2>
            </div>

            <div className="content-overlay">
              <div className="info-box p-4">
                <h3 className="d-flex align-items-center gap-2 mb-2">
                  <img
                    src={seo2}
                    alt="Lead Generation"
                    className="img-fluid w-100"
                  />
                  Generate High-Quality Leads That Convert
                </h3>
                <ul className="ps-0 mb-0">
                  <li>
                    Our lead generation strategies are designed to attract and
                    qualify leads that are likely to convert into loyal
                    customers. We use a mix of content marketing, social media,
                    and targeted campaigns to help you build a pipeline of
                    quality leads.
                  </li>
                </ul>
              </div>
            </div>
          </div>


          <div id="sem" className="col-12 position-relative mt-4">
            <div className="seo-image-container">
              <img
                src={sem}
                alt="SEM"
                className="img-fluid w-100"
              />
              <h2 className="overlay-title">Search Engine Marketing (SEM)</h2>
            </div>

            <div className="content-overlay">
              <div className="info-box p-4">
                <h3 className="d-flex align-items-center gap-2 mb-2">
                  <img
                    src={seo2}
                    alt="Lead Generation"
                    className="img-fluid w-100"
                  />
                  Boost Visibility with Smart Search Ads
                </h3>
                <ul className="ps-0 mb-0">
                  <li>
                  SEM puts your business in front of users actively searching online. We create and manage targeted ad campaigns that align with your goals, helping you attract the right audience and drive meaninghit results
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default MarketingServices;
