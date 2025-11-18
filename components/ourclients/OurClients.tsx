import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./ourclient.css";

const OurClients = () => {
const testimonials = [
 
  {
    id: 2,
    name: "Golu Sahani",
    feedback: "Impeccable services with professional staff, thank you, Zaki. They expertly offer tasheel and tawjeeh.",
    initials: "GS",
  },
  {
    id: 3,
    name: "MOHD SAJJAD",
    feedback:
      "Comprehensive tasheel and tawjeeh services provided flawlessly. Attended my tawjeeh class; the service was exemplary, appreciation to the entire service team.",
    initials: "MS",
  },
  {
    id: 4,
    name: "Nike Done",
    feedback: "Efficient staff, completed tawjeeh. Thank you, Zaki.",
    initials: "ND",
  },
  {
    id: 5,
    name: "Niyaz Muhammad",
    feedback: "Exceptional service and professional staff. Thank you, Zack.",
    initials: "NM",
  },
  {
    id: 6,
    name: "Rajender Kumar",
    feedback: "I make tawjeeh here, good services. Thanks bro zaki.",
    initials: "RK",
  },
  {
    id: 7,
    name: "Muhumuza John",
    feedback: "I make tawjeeh. Nice staff. Thanks for young Moroccan Zack.",
    initials: "MJ",
  },
  {
    id: 8,
    name: "Ramesh Maharaja",
    feedback: "I make tawjeeh with friends, nice staff. Thanks bro zack for coffee.",
    initials: "RM",
  },
  {
    id: 9,
    name: "Darabendar Singh",
    feedback: "Nice staff, good services. Namaste bhai zack.",
    initials: "DS",
  },
  {
    id: 10,
    name: "Rashid Hamino",
    feedback: "I make tawjeeh. Nice staff. Thanks bro Khan and zack.",
    initials: "RH",
  },
  {
    id: 11,
    name: "Nirmal Shrestha",
    feedback: "I make service, nice staff. Thanks bro counter 7.",
    initials: "NS",
  },
  {
    id: 12,
    name: "Mohammad Hasan",
    feedback: "I make class tawjeeh. Nice staff TBC. Thanks bro zaki.",
    initials: "MH",
  },
  {
    id: 13,
    name: "Sudan Oli",
    feedback: "Good staff and services. Thanks bro zack.",
    initials: "SO",
  },
  {
    id: 14,
    name: "Jasik Jasik",
    feedback: "I make new eSign card for owner. Thanks bro zakari.",
    initials: "JJ",
  },
  {
    id: 15,
    name: "Nidheesh Kumar",
    feedback: "I make my tawjeeh class and they gave me free sim and free coffee.",
    initials: "NK",
  },
  {
    id: 16,
    name: "Gutamtu Xuni",
    feedback: "Good services. Thanks bro Khan and zack.",
    initials: "GX",
  },
  {
    id: 17,
    name: "Salman Han",
    feedback: "I make tawjeeh, I take free coffee. Thanks bro zaki.",
    initials: "SH",
  },
  {
    id: 18,
    name: "Chhewang Dorje",
    feedback: "I make tawjeeh here. Thanks for coffee bro zaki.",
    initials: "CD",
  },
  {
    id: 19,
    name: "Aayush Khadka",
    feedback: "Good services. Thanks bro zaki.",
    initials: "AK",
  },
  {
    id: 20,
    name: "Bholaram Bholaram",
    feedback: "I make tawjeeh. Thanks for coffee ☕ bro zaki.",
    initials: "BB",
  },
  {
    id: 21,
    name: "Lal Mohamod",
    feedback: "Thanks good service. Thanks counter 7.",
    initials: "LM",
  },
  {
    id: 22,
    name: "Deepak Shrestha",
    feedback: "I make tawjeeh here. Thanks bro zack.",
    initials: "DS",
  },
  {
    id: 23,
    name: "Satrughan Pradhan",
    feedback: "Good service 👍 thanks counter no. 7 bro.",
    initials: "SP",
  },
];

  return (
    <>
      {/* our client text */}
      <div className="testimonial-heading">
        <h2>Our Clients Stories</h2>
        <div className="quote-icon"></div> {/* Quote Image */}
      </div>

      {/* //  our client cards */}
      <div>
        <div className="container-custom">
          <div className="ourclient">
            <div className="testimonial-slider ms-0 custom-padding-new">
              <Swiper
                className="space-padding pb-5 overflow-hidden"
                slidesPerView={1.2} // Mobile view by default
                spaceBetween={15} // Reduce spacing for mobile
                autoplay={{ delay: 3000 }}
                breakpoints={{
                  480: { slidesPerView: 1.5, spaceBetween: 15 }, // Small screens
                  768: { slidesPerView: 2, spaceBetween: 20 }, // Tablets
                  1024: { slidesPerView: 3, spaceBetween: 20 }, // Laptops
                  1280: { slidesPerView: 4, spaceBetween: 20 }, // Large screens
                }}
              >
                {testimonials.map((testimonial) => (
                  <SwiperSlide key={testimonial.id}>
                    <div className="testimonial-card">
                      <div className="testimonial-badge">
                        {testimonial.initials}
                      </div>
                      <div className="testimonial-content">
                        <p className="m-0 fs-5 testimonial-feedback">{testimonial.feedback}</p>
                        <div className="mt-3 fw-bold fs-5">{testimonial.name}</div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OurClients;
