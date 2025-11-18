"use client";

import { useState } from "react";
const img1 = "/images/img-1.jpeg";
const img2 = "/images/img-2.jpeg";
const img3 = "/images/img-3.jpeg";
const img4 = "/images/img-4.jpeg";

const Banner = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | any>();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showThanks, setShowThanks] = useState<boolean>(false);

const images = [
  {
    src: img1,
    alt: "Image 1",
    title: "Start Your Dream Business",
    description:
      "Want to launch a business in the UAE without hassle? Our expert consultants guide you through legal formalities, licensing, and approvals so you can start with confidence.",
    buttonText: "Learn More",
    buttonLink: "/business",
  },
  {
    src: img2,
    alt: "Image 2",
    title: "Get Your Golden Visa",
    description:
      "Planning to live, work, or invest long-term in the UAE? Our team assists you in qualifying for the UAE Golden Visa and handles the entire documentation process on your behalf, ensuring a smooth, hassle-free experience from application to approval.",
    buttonText: "Learn More",
    buttonLink: "/goldenvisa",
  },
  {
    src: img3,
    alt: "Image 3",
    title: "Get Your Virtual Office",
    description:
      "Want to establish a UAE business presence without the cost of a physical office? Our virtual office packages provide you with a prestigious local address, mail handling services, and dedicated administrative support, helping your business maintain credibility and operate smoothly from anywhere in the world.",
    buttonText: "Learn More",
    buttonLink: "/contact",
  },
  {
    src: img4,
    alt: "Image 4",
    title: "Start Your Physical Office",
    description:
      "Looking for a fully furnished workspace or professional meeting rooms in Abu Dhabi? We provide modern business center facilities, coworking spaces, and flexible office solutions designed to meet your company’s needs. Whether you’re setting up a new business or expanding your operations, our workspaces offer the perfect environment to help you grow and succeed.",
    buttonText: "Learn More",
    buttonLink: "/business-center",
  },
];



  const [selectedLicense, setSelectedLicense] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const licenseOptions = [
    "Industrial license",
    "Commercial license",
    "Professional license",
  ];

  return (
    <div className="banner">
      <div className="part-banner">
        <div
          className={`part-banner-group ${
            hoveredIndex && hoveredIndex !== null ? "expanded-group" : ""
          }`}
        >
          {images.map((image, index) => (
            <div
              className={`part-banner-item ${
                hoveredIndex === index + 1
                  ? "expanded"
                  : hoveredIndex && hoveredIndex != index + 1
                  ? "hidden"
                  : ""
              }`}
              onClick={() => {
                if (isOpen) {
                  setHoveredIndex(null);
                  setIsOpen(false);
                } else {
                  setHoveredIndex(index + 1);
                  setIsOpen(true);
                }
              }}
              key={index}
            >
              <img src={image.src} alt={image.alt} />
<h2>
  {image.title}
  <div className="hide-on-animiation fs-6 mb-3 text-white fw-normal">
    {image.description}
  </div>
  <a href={image.buttonLink} className="btn-submit btn-hide">
    <button>{image.buttonText}</button>
  </a>
</h2>

              <div className="overlay h-100"></div>
            </div>
          ))}
        </div>
      </div>
      <div className="form-part">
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
                onBlur={() => setTimeout(() => setShowDropdown(false), 100)}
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

            <div className="btn-submit" onClick={() => setShowThanks(true)}>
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
  );
};

export default Banner;
