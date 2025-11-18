import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";
import { Autoplay } from "swiper/modules";
import "../commonHome/MeetExpert.css";
// const img1 = "/images/user1.png";
// const img2 = "/images/user1.png";
// const img3 = "/images/user1.png";
// const img4 = "/images/user1.png";

const experts = [
  {
    id: 1,
    name: "Lorem Ipsum",
    role: "Lorem ipsum dolor sit amet",
    image: "/images/user1.png"
  },
  {
    id: 2,
    name: "John Doe",
    role: "Creative Designer",
    image: "/images/user2.png"
  },
  {
    id: 3,
    name: "Jane Smith",
    role: "UX/UI Expert",
    image: "/images/user3.png"
  },
  {
    id: 4,
    name: "Lorem Ipsum",
    role: "Lorem ipsum dolor sit amet",
    image: "/images/user4.png"
  },
  {
    id: 5,
    name: "John Doe",
    role: "Creative Designer",
    image: "/images/user1.png"
  },
  {
    id: 6,
    name: "Jane Smith",
    role: "UX/UI Expert",
    image: "/images/user2.png"
  },
  {
    id: 7,
    name: "Lorem Ipsum",
    role: "Lorem ipsum dolor sit amet",
    image: "/images/user1.png"
  },
  {
    id: 8,
    name: "John Doe",
    role: "Creative Designer",
    image: "/images/user2.png"
  },
  {
    id: 9,
    name: "Jane Smith",
    role: "UX/UI Expert",
    image: "/images/user3.png"
  },
  {
    id: 10,
    name: "Lorem Ipsum",
    role: "Lorem ipsum dolor sit amet",
    image: "/images/user4.png"
  },
  {
    id: 11,
    name: "John Doe",
    role: "Creative Designer",
    image: "/images/user1.png"
  },
  {
    id: 12,
    name: "Jane Smith",
    role: "UX/UI Expert",
    image: "/images/user2.png"
  }
];

function MeetExpert({ className }: any) {
  return (
    <div className={`custom-padding ${className}`}>
      <div className="container-custom">
        <div className="container-fluid ">
          <div className="meet-expert ms-0">
            <div className="row">
              <div className="col-md-3">
                <h2 className="expert-title">Meet The Experts.</h2>
              </div>
              <div className="col-md-9 pe-0">
                <Swiper
                  spaceBetween={20}
                  grabCursor={true}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  modules={[Autoplay]}
                  className="mySwiper overflow-hidden"
                  breakpoints={{
                    576: { slidesPerView: 1 }, // Mobile
                    768: { slidesPerView: 2 }, // Tablet
                    1024: { slidesPerView: 3.5 } // Desktop
                  }}
                >
                  {experts.map((expert) => (
                    <SwiperSlide key={expert.id}>
                      <div className="relative w-full max-w-xs mx-auto">
                        <img
                          src={expert.image}
                          alt={expert.name}
                          className="rounded-2xl w-full"
                        />
                        <div className="expert-overlay">
                          <p className="text-white in-ui">in</p>
                          <p className="text-white in-ui-2">{expert.name}</p>
                          <p className="text-white in-ui-3">{expert.role}</p>
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MeetExpert;
