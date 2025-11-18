"use client";


import "./HoldingCompany.css"
import Helmet from 'react-helmet';
// import { useState } from "react";


import "./HoldingCompany.css"
const toc = "/images/toc.png";
const cardBg = "/images/card-bg.svg";

const cardImg1 = "/images/taxefficiency.svg";
const cardImg2 = "/images/loss-protection.svg";
const cardImg3 = "/images/risk.svg";
const cardImg4 = "/images/strategic.svg";
import LetsTalk from "../../components/LetsTalk";
import GraphicTitle from "../../components/graphic/GraphicTitle";
// import EntrepreneurSection from "../AbuDhabi/commonAbuDhabi/EntrepreneurSection";

const HoldingCompany = () => {
    // const [showThanks, setShowThanks] = useState<boolean>(false);

    // const [selectedLicense, setSelectedLicense] = useState("");
    // const [showDropdown, setShowDropdown] = useState(false);

    // const licenseOptions = [
    //     "Industrial license",
    //     "Commercial license",
    //     "Professional license",
    // ];

    return (
        <>
            <Helmet>
                <link rel="canonical" href="https://tasreea.ae/business-center" />
            </Helmet>

            <div className="bg-gradient ">
                <GraphicTitle
                    title="Setting Up A Holding Company
"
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



            {/* Content Section */}{" "}

            <div className="container-fluid container-custom mt-5">
                <div className="row align-items-stretch mt-4">
                    <div className="col-lg-9 col-md-6 col-12">
                        <div className="about-con-left pe-lg-5">
                            <p className="fs-5 fw-normal">
                                Setting up a holding company in Dubai may seem complex, but it can be accomplished efficiently with the proper guidance. Minimising liabilities is vital for a secure business environment. From accounts payable and interest payable to income taxes, bills, short-term loans, accrued extpenses, and overdrafts, business operations, whether in Dubai or elsewhere, come with numerous financial responsibilities. However, there is a solution! Obtain a Holding Company License in Dubai, UAE, and be able to own and control various assets, including real estate, stocks, or other companies. Shuraa Business is here to assist you in setting up your company in Dubai. Read on to learn more about the process.
                            </p>
                            <h5 className="fw-bold mb-0 fs-2 mt-5">Table of Contents</h5>
                            <hr className="flex-grow-1 " style={{ borderTop: "1px solid #ccc", opacity: 1 }} />
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12 ">
                        <div className="form-custom-margin d-none d-md-block position-relative" style={{ zIndex: 990 }}>
                            <div className="form-parts">
                                <LetsTalk />
                            </div>
                        </div>

                    </div>
                </div>

            </div>

            <div className="container-fluid container-custom pt-2 pb-5">
                <div className="row">
                    <img src={toc} alt="toc" className="img-fluid" style={{ marginBottom: "-120px", width: "90%" }} />
                </div>
            </div>




            <div className="container-fluid container-custom py-5">
                <div className="row">

                    <h2 className="fw-bold mt-4 fs-2">What Is a Holding Company?</h2>

                    <p className="fs-5 fw-normal">A holding company is a specialised business entity that possesses assets, such as property and/or one or more subsidiary companies. The primary role of a holding company revolves around the ownership of businesses or assets within a group. It is a tax-efficient organisational approach for companies with diverse assets seeking to limit liability.
                    </p>

                    <p className="fs-5 fw-normal">Conceptually, a holding company functions as a parent company with a controlling stake, potentially up to 100%, in all its subsidiaries and assets. While it assumes the overall leadership of the group, a holding company typically refrains from direct involvement in its subsidiaries’ day-to-day operations or management.</p>


                    <h2 className="fw-bold mt-4 fs-2">Benefits of Holding Company in the UAE</h2>
                    <p className="fs-5 fw-normal">The benefits of Setting up Holding a Company in Dubai are similar to those in other jurisdictions but with additional advantages from basing yourself in the United Arab Emirates. Some of the key benefits of opening a holding company in Dubai include:
                    </p>

                </div>
            </div>


            <div className="container-fluid container-custom py-5">
                <div className="row g-3 g-lg-4">
                    <div className="col-lg-6 col-md-6 col-12 ">
                        <div className="benefit-card" style={{ background: "url(" + cardBg + ")" }}>
                            <div className="benefit-header">
                                <div className="benefit-icon">
                                    <img src={cardImg1} alt="tax" height={'auto'} width={350} />
                                </div>
                            </div>
                            <div className="benefit-content">
                                <p className="fs-5 fw-normal ms-lg-4">Despite introducing 5% VAT and 9% corporate tax, Dubai's tax regime remains relatively low, making it cost-effective to run a holding company.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="benefit-card" style={{ background: "url(" + cardBg + ")" }}>
                            <div className="benefit-header">
                                <div className="benefit-icon">
                                    <img src={cardImg2} alt="tax" height={'auto'} width={350} />
                                </div>
                            </div>
                            <div className="benefit-content">
                                <p className="fs-5 fw-normal ms-lg-4">Holding entities in Dubai protect against liabilities, isolating subsidiaries from each other's debts in bankruptcy.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="benefit-card" style={{ background: "url(" + cardBg + ")" }}>
                            <div className="benefit-header">
                                <div className="benefit-icon">
                                    <img src={cardImg3} alt="tax" height={'auto'} width={350} />
                                </div>
                            </div>
                            <div className="benefit-content">
                                <p className="fs-5 fw-normal ms-lg-4">A Dubai-based holding company reduces risk by shielding your business from subsidiary debts and liabilities.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-6 col-12">
                        <div className="benefit-card" style={{ background: "url(" + cardBg + ")" }}>
                            <div className="benefit-header">
                                <div className="benefit-icon">
                                    <img src={cardImg4} alt="tax" height={'auto'} width={350} />
                                </div>
                            </div>
                            <div className="benefit-content">
                                <p className="fs-5 fw-normal ms-lg-4">Dubai's prime location offers unmatched access to key markets in Asia, Africa, and Europe, making it perfect for regional expansion.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>




            {/* Help Banner Section */}
            <div className="container-fluid container-custom py-4">
                <div className="row help-banner  rounded-5 p-4 p-lg-5">
                    <div className="col-md-6">

                        <h3 className="cta-heading">We're Here To Help You!</h3>
                        <p className="fs-4 mb-0 text-white">Talk to one of our company formation experts about starting your business in the UAE</p>

                    </div>
                    <div className="col-md-6 d-flex justify-content-end align-items-end">
                        <a href="#" className="btn btn-light btn-lg px-4 py-3 fw-semibold rounded-pill shadow-sm">Book A Free Consultation</a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HoldingCompany;