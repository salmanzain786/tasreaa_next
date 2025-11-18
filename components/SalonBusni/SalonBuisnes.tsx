import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "./salon.css";

const data = [
  {
    title: "GET YOUR SALON BUSINESS LICENSE",
    price: "18.000",
    image: "/images/swiper-img.png",
  },
  {
    title: "GET YOUR SHOP BUSINESS LICENSE",
    price: "18.000",
    image: "/images/swiper-img.png",
  },
  {
    title: "GET YOUR OFFICE BUSINESS LICENSE",
    price: "18.000",
    image: "/images/swiper-img.png",
  },
  {
    title: "GET YOUR RESTAURANT BUSINESS LICENSE",
    price: "18.000",
    image: "/images/swiper-img.png",
  },
];

const SalonBuisnes = () => {
  return (
    <div className="container-custom overflow-hidden">
      <Swiper
        slidesPerView={3.5}
        spaceBetween={10}
        loop={true}
        breakpoints={{
          210: { slidesPerView: 1.1, spaceBetween: -10 },
          480: { slidesPerView: 1, spaceBetween: 0 },
          640: { slidesPerView: 1, spaceBetween: 0 },
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 25 },
          1280: { slidesPerView: 4, spaceBetween: 5 },
          1440: { slidesPerView: 3.5, spaceBetween: 10 },
        }}
        className="business-slider"
      >
        {data.map((item, index) => (
          <SwiperSlide key={index} className="business-slide">
            <SlideContent item={item} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

// Separate Slide Content Component
const SlideContent = ({ item }: any) => (
  <div
    className="slide-content"
    style={{ backgroundImage: `url(${item.image})` }}
  >
    <div className="overlay">
      <div className="bgtext">
        <p>
          <span>EVERYTHING</span> YOU NEED TO <span>SUCCEED</span>
        </p>
      </div>
    </div>
    <div className="slide-details">
      <h2>{item.title}</h2>
      <div className="checkbox-group">
        {["Option 1", "Option 2", "Option 3"].map((option, idx) => (
          <label key={idx}>
            <input type="checkbox" /> <span>{option}</span>
          </label>
        ))}
      </div>
      <div className="price-box">
        <span className="currency">
          AED
          <span className="price">{item.price}</span>
        </span>
      </div>
      <button className="proceed-btn">Proceed</button>
    </div>
  </div>
);

export default SalonBuisnes;
