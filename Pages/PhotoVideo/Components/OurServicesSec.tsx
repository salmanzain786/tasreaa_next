"use client";

// import { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
const img1 = "/images/ourServ-1.png";
const img2 = "/images/ourServ-2.png";
const img3 = "/images/ourServ-3.png";
const img4 = "/images/cv-img.png";
const img5 = "/images/pv-img.png";
const img6 = "/images/sv-img.png";

import LetsTalk from "../../../components/LetsTalk";
function OurServicesSec() {

  // Services Data
  const services = [
    {
      title: "Product Photography",
      description:
        "Highlight your products with crisp, detailed images that capture their essence and attract customers. Perfect for e-commerce and marketing materials.",
      src: img1,
    },
    {
      title: "Fashion Photography",
      description:
        "Showcase your clothing and accessories with striking visuals that tell a story. Our fashion photography emphasizes style, elegance, and the latest trends.",
      src: img2,
    },
    {
      title: "Food Photography",
      description:
        "Make your dishes irresistible with mouth-watering food photography. We create visuals that evoke taste and inspire cravings, perfect for menus and marketing.",
      src: img3,
    },
    {
      title: "Corporate Video",
      description:
        "Present your brand's story. values, and services with professionally crafted corporate videos. Ideal for marketing, training, and promotional purposes.",
      src: img4,
    },
    {
      title: "Project Video",
      description:
        "Document your projects with compelling videos that highlight your work and achievements. Showcase your expertise and attract new clients with visual storytelling.",
      src: img5,
    },
    {
      title: "Social Media Video",
      description:
        "Engage your audience with dynamic social media videos that capture attention and drive interaction. Tailored for platforms like Instagram, Facebook, and Tik Tok.",
      src: img6,
    },
    
  ];
  // const [selectedLicense, setSelectedLicense] = useState("");
  // const [showDropdown, setShowDropdown] = useState(false);

  // const licenseOptions = [
  //   "Industrial license",
  //   "Commercial license",
  //   "Professional license",
  // ];
  return (
    <>
      <div id='services' className="ourSerSec mt-5">
        <h2 className="mb-3 mt-0">Our Services</h2>
      </div>
      {/* Our Services Card Section */}
      <div className="row justify-center">
        {/* Services Slider */}
        <div className="col-lg-9 col-md-6 mb-lg-0 mb-4 col-12 overflow-hidden">
          <Swiper
            loop={true}
            spaceBetween={25}
            modules={[Navigation]}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 15 },
              768: { slidesPerView: 1, spaceBetween: 20 },
              992: { slidesPerView: 2, spaceBetween: 20 },
              1200: { slidesPerView: 3, spaceBetween: 25 },
            }}
          >
            {services.map((service, index) => (
  <SwiperSlide className="h-auto" key={index}>
    <div
      id={service.title
        .toLowerCase()
        .replace(/\s+/g, "-")        // replace spaces with -
        .replace(/[^a-z0-9\-]/g, "") // remove special chars (optional but safer)
      }
      className="max-w-sm ourBack overflow-hidden d-flex flex-column h-100"
      style={{
        minHeight: 380,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <img
        src={service.src}
        alt={service.title}
        className="w-full h-48 object-cover"
      />
      <div className="mt-4">
        <h3 className="text-lg font-bold">{service.title}</h3>
        <p className="text-gray-600">{service.description}</p>
      </div>
    </div>
  </SwiperSlide>
))}

          </Swiper>
        </div>

        {/* Let's Talk Section */}
        <div className="col-lg-3 col-md-6 mb-lg-0 mb-4 col-12 ourSerForm">
          <div className="form-part h-100">
           <LetsTalk />
          </div>
        </div>
      </div>
    </>
  );
}

export default OurServicesSec;
