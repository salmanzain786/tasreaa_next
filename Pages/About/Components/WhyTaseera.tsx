"use client";

import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function WhyTaseera() {
  const title = "Why Tasreea Business Center ";
  const benefits = [
    {
      title: "Authorized Expertise",
      description:
        "We are officially authorized by Tasheel and Tawjeeh, ensuring reliable and compliant services for Abu Dhabi.",
    },
    {
      title: "Comprehensive Solutions",
      description:
        "From business setup to ongoing government services, we offer end-to-end support for your UAE business journey.",
    },
    {
      title: "Time & Cost Efficiency",
      description:
        "Our streamlined processes save you valuable time and resources, allowing you to focus on your core business.",
    },
    {
      title: "Personalized Approach",
      description:
        "We tailor our services to meet your unique business needs and goals.",
    },
    {
      title: "Multilingual Support",
      description:
        "Our team communicates in multiple languages, ensuring clear understanding and smooth transactions.",
    },
  ];

  useEffect(() => {
    setTimeout(() => {
      const boxes = document.querySelectorAll<HTMLElement>(".benefit-box");
      let maxHeight = 0;

      boxes.forEach((box) => {
        maxHeight = Math.max(maxHeight, box.offsetHeight);
      });

      boxes.forEach((box) => {
        (box as HTMLElement).style.minHeight = `${maxHeight}px`;
      });
    }, 100); // Small delay to ensure rendering is done
  }, [benefits]);

  return (
    <div className="WhyTasSlider">
      <div className="custom-padding">
        <div className="container-fluid keybenefits-container container-custom">
          <div className="col-lg-2 col-md-3 col-12 me-3">
            <div className="benefits-header me-3">{title}</div>
          </div>

          <div className="col-lg-10 col-md-9 col-12">
            <Swiper
              //   modules={[Navigation, Pagination]}
              //   navigation
              pagination={{ clickable: true }}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                576: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
                1280: { slidesPerView: 3.5 },
                1400: { slidesPerView: 4.2 },
              }}
            >
              {benefits.map((benefit, index) => (
                <SwiperSlide key={index}>
                  <div className="benefit-box">
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhyTaseera;
