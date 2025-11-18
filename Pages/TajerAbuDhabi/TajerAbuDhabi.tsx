"use client";


import "./TajerAbuDhabi.css"
import Helmet from 'react-helmet';
import { useState } from "react";


import "./TajerAbuDhabi.css"
// const toc = "/images/toc.png";
// const cardBg = "/images/card-bg.svg";

// const cardImg1 = "/images/taxefficiency.svg";
// const cardImg2 = "/images/loss-protection.svg";
// const cardImg3 = "/images/risk.svg";
// const cardImg4 = "/images/strategic.svg";

const Polygon1 = "/images/Polygon-1.svg";
const Polygon2 = "/images/Polygon-2.png";
const Polygon3 = "/images/Polygon-3.svg";

import HereToHelp from "../../components/Heretohelp/HereToHelp";
import GridBox from "../../components/gridBox/gridBox";


const TajerAbuDhabi = () => {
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
                <link rel="canonical" href="https://tasreea.ae/business-center" />
            </Helmet>


            <div className="bg-gradient-menu py-5 mb-5" >

                <div className="container  h-100">

                    <div className="row px-2 g-4">
                        <div className="col-lg-9 col-12">



                            <h1 className="tajer-quote-heading text-center text-md-start fw-bold display-2 text-white" >
                                Tajer Abu Dhabi
                                <br className="d-none d-md-block" />
                                <span className="d-block d-md-inline">Economic License</span>
                            </h1>
                            <div className="d-flex">
                                <div className="tajer-quote-subheading text-center text-md-start display-4 text-white" >
                                    Unlock Your Business Potential
                                </div>

                            </div>


                        </div>

                        <div className="col-lg-3 col-12 form-col" >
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
                                                                className={`border-0 ${selectedLicense === license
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



                </div>
            </div>




            <div className="container pb-5 ">
                <div className="row px-2">

                    <h2 className="fw-bold mb-3 fs-1 col-lg-5 col-12 col-md-12">Start your entrepreneurial journey in Abu Dhabi with ease and flexibility.</h2>

                    <p className="fs-4 lh-5">Are you ready to launch your business in one of the fastest-growing economies in the world? The Tajer Abu Dhabi Economic License offers you a unique opportunity to operate legally in the UAE without the need for a physical office space. This license is designed for entrepreneurs, freelancers, and small businesses looking to thrive in a dynamic market.
                    </p>

                </div>
            </div>


            <GridBox
                benefits={[
                    {
                        title: "Flexible Setup",
                        description: "Operate without a physical office requirement, allowing you to start your business from anywhere."
                    },
                    {
                        title: "Diverse Activities",
                        description: "Engage in various commercial activities tailored to your business needs."
                    },
                    {
                        title: "Cost Effective",
                        description: "Enjoy competitive pricing structures that make starting your business more accessible."
                    },
                    {
                        title: "Government Support",
                        description: "Benefit from resources and guidance provided by Abu Dhabi's economic development authorities."
                    }
                ]}
                heading="Key Benefits"
            />



            <div className="container py-5">
                <div className="row mb-4">
                    <h2 className="fw-bold mb-4 fs-1 w-50">How It Works</h2>
                </div>


                <div className="row px-2">
                    <div className="col-md-4">
                        <div className="card border-0">
                            <div className="d-flex gap-3 align-items-center col-md-6">
                                <img src={Polygon1} alt="Polygon1" width={80} height={80} />
                                <div className="fs-4 fw-bold" style={{ lineHeight: "1.2em" }}>Choose Your Activity</div>
                            </div>
                            <div className="div p-4 rounded-4" style={{ backgroundColor: "#EDFBF5" }}>
                                <p className="fs-5 lh-5 m-0 text-black fw-light" >Select from a wide range of commercial activities that suit your business needs.</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0">
                            <div className="d-flex gap-3 align-items-center col-md-6">
                                <img src={Polygon2} alt="Polygon2" width={80} height={80} />
                                <div className="fs-4 fw-bold" style={{ lineHeight: "1.2em" }}>Submit
                                    Your Application</div>
                            </div>
                            <div className="div p-4 rounded-4" style={{ backgroundColor: "#EDFBF5" }}>
                                <p className="fs-5 lh-5 m-0 text-black fw-light" >
                                    Complete the online application by sending required document </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card border-0">
                            <div className="d-flex gap-3 align-items-center col-md-6">
                                <img src={Polygon3} alt="Polygon3" width={80} height={80} />
                                <div className="fs-4 fw-bold" style={{ lineHeight: "1.2em" }}>Receive
                                    Your License</div>
                            </div>
                            <div className="div p-4 rounded-4" style={{ backgroundColor: "#EDFBF5" }}>
                                <p className="fs-5 lh-5 m-0 text-black fw-light" >Get your Tajer Abu Dhabi Economic License swiftly and start operating legally.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="container py-5">
                <div className="row px-2">

                    <h2 className="fw-bold mb-3 fs-1 w-50">Terms of Service
                    </h2>

                    <p className="fs-4 lh-5">The license is valid for one year upon issuance and can be renewed without a location for the economic establishment for the first 3 years only. The licence cannot be renewed without a location for the establishment after 3 years.
                        The legal age of the applicant is not less than 18 years.
                    </p>

                </div>
            </div>



            <HereToHelp
                title="We're Here To Help You!"
                description="Talk to one of our company formation experts about starting your business in the UAE"
                buttonText="Book A Free Consultation!"
                buttonLink="#"
            />
        </>
    )
}

export default TajerAbuDhabi;