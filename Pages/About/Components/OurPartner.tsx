import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import { Autoplay, Navigation } from "swiper/modules";
const img1 = "/images/OurPart1.png";
const img2 = "/images/OurPart2.png";
const img3 = "/images/OurPart3.png";
const img4 = "/images/OurPart4.png";
const img5 = "/images/OurPart5.png";

function OurPartner() {
  const logos = [img1, img2, img3, img4, img5, img1, img2, img3, img4, img5];
  return (
    <>
      <div className="ourPartSec">
        <h2>Our Partners</h2>
        <div className="max-w-5xl mx-auto py-8">
          <Swiper
            slidesPerView={1}
            spaceBetween={20}
            autoplay={{ delay: 2000, disableOnInteraction: false }}
            //   navigation
            loop={true}
            modules={[Autoplay, Navigation]}
            className="mySwiper"
            breakpoints={{
              576: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 3.5 },
              1400: { slidesPerView: 4.2 }
            }}
          >
            {logos.map((logo, index) => (
              <SwiperSlide key={index} className="flex justify-center">
                <img
                  src={logo}
                  alt={`Logo ${index + 1}`}
                  style={{ height: '99px' }}
                  className="w-32  object-contain"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
}

export default OurPartner;
