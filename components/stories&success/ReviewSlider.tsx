import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import { FreeMode } from "swiper/modules";
import "./review.css";
const logo = "/images/your-logo.png";
import { StarIcon } from "@heroicons/react/16/solid";

const reviews = [
  {
    id: 1,
    title: "Smooth and professional service",
    body: "Visiting Tasreea Business Center Services in Abu Dhabi was smooth, professional, and stress-free. As one of the business-service centers officially approved by the UAE’s Ministry of Human Resources and Emiratisation, they offer a full range …",
    reviewer: "ALREEM FAHAD",
    stars: 5,
  },
  {
    id: 2,
    title: "Good services, nice staff",
    body: "Good services nice staff tnx bro zaki. They provide tasheel and tawjeeh.",
    reviewer: "Golu Sahani",
    stars: 5,
  },
  {
    id: 3,
    title: "Perfect tawjeeh service",
    body: "They are providing all tasheel and tawjeeh services. I attend my tawjeeh class, the service was perfect, thanks to all customer services there.",
    reviewer: "MOHD SAJJAD",
    stars: 5,
  },
  {
    id: 4,
    title: "Nice staff experience",
    body: "Nice staff, I make tawjeeh. Thanks bro zaki.",
    reviewer: "Nike Done",
    stars: 5,
  },
  {
    id: 5,
    title: "Good service and staff",
    body: "Good service and nice staff. Thanks bro zack.",
    reviewer: "Niyaz Muhammad",
    stars: 5,
  },
  {
    id: 6,
    title: "Good tawjeeh service",
    body: "I make tawjeeh here, good services. Thanks bro zaki.",
    reviewer: "Rajender Kumar",
    stars: 5,
  },
  {
    id: 7,
    title: "Friendly Moroccan staff",
    body: "I make tawjeeh. Nice staff. Thanks for young Moroccan Zack.",
    reviewer: "Muhumuza John",
    stars: 5,
  },
  {
    id: 8,
    title: "Great service with coffee",
    body: "I make tawjeeh with friends, nice staff. Thanks bro zack for coffee.",
    reviewer: "Ramesh Maharaja",
    stars: 5,
  },
  {
    id: 9,
    title: "Nice staff, good service",
    body: "Nice staff, good services. Namaste bhai zack.",
    reviewer: "Darabendar Singh",
    stars: 5,
  },
  {
    id: 10,
    title: "Helpful staff",
    body: "I make tawjeeh. Nice staff. Thanks bro Khan and zack.",
    reviewer: "Rashid Hamino",
    stars: 5,
  },
  {
    id: 11,
    title: "Counter 7 service",
    body: "I make service, nice staff. Thanks bro counter 7.",
    reviewer: "Nirmal Shrestha",
    stars: 5,
  },
  {
    id: 12,
    title: "Tawjeeh class support",
    body: "I make class tawjeeh. Nice staff TBC. Thanks bro zaki.",
    reviewer: "Mohammad Hasan",
    stars: 5,
  },
  {
    id: 13,
    title: "Good staff and service",
    body: "Good staff and services. Thanks bro zack.",
    reviewer: "Sudan Oli",
    stars: 5,
  },
  {
    id: 14,
    title: "eSign card service",
    body: "I make new eSign card for owner. Thanks bro zakari.",
    reviewer: "Jasik Jasik",
    stars: 5,
  },
  {
    id: 15,
    title: "Tawjeeh with extra benefits",
    body: "I make my tawjeeh class and they gave me free sim and free coffee.",
    reviewer: "Nidheesh Kumar",
    stars: 5,
  },
  {
    id: 16,
    title: "Good service from staff",
    body: "Good services. Thanks bro Khan and zack.",
    reviewer: "Gutamtu Xuni",
    stars: 5,
  },
  {
    id: 17,
    title: "Free coffee with service",
    body: "I make tawjeeh, I take free coffee. Thanks bro zaki.",
    reviewer: "Salman Han",
    stars: 5,
  },
  {
    id: 18,
    title: "Tawjeeh with coffee",
    body: "I make tawjeeh here. Thanks for coffee bro zaki.",
    reviewer: "Chhewang Dorje",
    stars: 5,
  },
  {
    id: 19,
    title: "Good services",
    body: "Good services. Thanks bro zaki.",
    reviewer: "Aayush Khadka",
    stars: 5,
  },
  {
    id: 20,
    title: "Nice staff with coffee",
    body: "I make tawjeeh. Thanks for coffee ☕ bro zaki.",
    reviewer: "Bholaram Bholaram",
    stars: 5,
  },
  {
    id: 21,
    title: "Counter 7 appreciation",
    body: "Thanks good service. Thanks counter 7.",
    reviewer: "Lal Mohamod",
    stars: 5,
  },
  {
    id: 22,
    title: "Helpful staff",
    body: "I make tawjeeh here. Thanks bro zack.",
    reviewer: "Deepak Shrestha",
    stars: 5,
  },
  {
    id: 23,
    title: "Great service at counter 7",
    body: "Good service 👍 thanks counter no. 7 bro.",
    reviewer: "Satrughan Pradhan",
    stars: 5,
  },
];


const ReviewSlider: React.FC = () => {
  return (
    <>
      <div className=" custom-padding">
        <div className="container-custom">
          <h2 className="stylish-text">Real Stories, Real Success</h2>
          <div className="fix-card-swiper ">
            {/* Fixed First Card (Same Width as Other Cards) */}
            <div className="fixed-card  d-flex">
              <div className="logos">
                <img src={logo} alt="Business Logo" className="your-logo" />
              </div>
              <div className="card-swiper">
                <h3 className="card-first">Tasreea Business Center Services</h3>
                <div className="review-star mb-3">
                  <StarIcon width={20} height={20} color="#F6BB06" />
                  <StarIcon width={20} height={20} color="#F6BB06" />
                  <StarIcon width={20} height={20} color="#F6BB06" />
                  <StarIcon width={20} height={20} color="#F6BB06" />
                  <StarIcon width={20} height={20} color="#F6BB06" />
                </div>
                <a href="https://www.google.com/search?cs=1&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-Eyrom6i0fmOF6i_mK42FDofdrObMLnuydM8Le5AOseyMo5IqqQ3BHIQOq6oHuvZ-kGeujVIl-nY52LeGa0XRltwcpZEBASCZkYJMrNkX8u5JIja567QLzDT_UCwXko6uDclLKjVN61DyktypXODmRX3LBwZEZBQG4mIzb_PPr_0FY2qhsHzgn8ygCIBE2ggI-1z8diA%3D&q=TASREEA+BUSINESS+CENTER+SERVICES+%D9%85%D8%B1%D9%83%D8%B2+%D8%AA%D8%B3%D8%B1%D9%8A%D8%B9+%D9%84%D8%AE%D8%AF%D9%85%D8%A7%D8%AA+%D8%B1%D8%AC%D8%A7%D9%84+%D8%A7%D9%84%D8%A7%D8%B9%D9%85%D8%A7%D9%84+Reviews&cshid=1757279759462415#lrd=0x3e5e69dc23c810c7:0xbac25bb9da7fe5e8,3,,,," target="_blank" className="review-btn">Write a review</a>
              </div>
            </div>
            {/* Swiper for Reviews */}
            <Swiper
              slidesPerView={4.5}
              spaceBetween={20}
              freeMode={true}
              modules={[FreeMode]}
              className="mySwiper overflow-hidden"
              breakpoints={{
                210: { slidesPerView: 1.1, spaceBetween: 10 }, // Small screens
                480: { slidesPerView: 1.2, spaceBetween: 15 },
                640: { slidesPerView: 1.5, spaceBetween: 20 },
                768: { slidesPerView: 2, spaceBetween: 20 }, // Tablets
                1024: { slidesPerView: 3, spaceBetween: 25 }, // Laptops
                1280: { slidesPerView: 3, spaceBetween: 30 },
                1440: { slidesPerView: 3, spaceBetween: 35 },
              }}
            >
              {reviews.map((review) => (
                <SwiperSlide key={review.id} style={{ maxWidth: "300px" }}>
                  <div className="review-card-slider" style={{ cursor: "pointer" }}>
                    <div style={{ display: "flex", gap: "2px" }}>
                      {Array.from({ length: review.stars }).map((_, index) => (
                        <StarIcon key={index} width={20} height={20} color="#F6BB06" />
                      ))}
                    </div>

                    <h4 className="review-title mb-3">{review.title}</h4>
                    <p className="review-feedback">{review.body}</p>
                    <div className="reviewsname">
                      <div className="review-circle">{review.reviewer.charAt(0)}</div>
                      {review.reviewer}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReviewSlider;
