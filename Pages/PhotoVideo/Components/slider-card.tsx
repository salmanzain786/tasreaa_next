import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

type SliderCardSlide = {
    image: string;
    title: string;
    description: string;
    buttonText: string;
};

type SliderCardProps = {
    sliderCardSlides: SliderCardSlide[];
    sliderCardMainHeading: string;
    sliderCardMainDesc: string;
    sliderCardSearch: boolean;
};

const SliderCard: React.FC<SliderCardProps> = ({
    sliderCardSlides,
  
}) => {
    return (
        <Swiper
            loop={true}
            spaceBetween={25}
            modules={[Navigation]}
            breakpoints={{
                0: { slidesPerView: 1, spaceBetween: 15 },
                768: { slidesPerView: 2.2, spaceBetween: 20 },
                992: { slidesPerView: 2.2, spaceBetween: 20 },
                1200: { slidesPerView: 4.3, spaceBetween: 25 },
            }}
        >
            {sliderCardSlides.map((slide, index) => (
                <SwiperSlide key={index}>
                    <div className="max-w-sm ourBack overflow-hidden h-100">
                        <img src={slide.image} className="w-full h-48 object-cover" alt={slide.title} />
                        <div className="mt-4">
                            <h3 className="text-lg font-bold">{slide.title}</h3>
                            <p className="text-gray-600">{slide.description}</p>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
};

export default SliderCard;
