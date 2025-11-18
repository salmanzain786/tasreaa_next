import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

type Slide = {
    image: string;
    title: string;
    description: string;
    buttonText: string;
};

type ReviewSliderProps = {
    slides: Slide[];
    review : string;
    name: string;
    destination : string;
};

const ReviewSlider: React.FC<ReviewSliderProps> = ({ slides, review, name, destination }) => {
    return (
        <section className="py-5 mb-5">
            <div className="container text-lg-start">
                <div className="row g-4">
                    <div className="col-lg-4 col-12">
                        <div className="pe-lg-4">
                            <p className="quote-text fs-4 mt-5">
                                "Training rooms are much more than a space to sit and learn - they're dynamic and engaging environments created for maximum productivity, collaboration and idea sharing.”
                                {review}
                            </p>

                            <div className="author-info d-flex align-items-center mb-4 text-capitalize">
                                <div className="author-avatar bg-success text-white rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ width: '50px', height: '50px', fontSize: '20px', fontWeight: 'bold' }}>
                                    {name.charAt(0)}
                                </div>
                                <div className="author-details">
                                    <h6 className="mb-1">{name}</h6>
                                    <p className="mb-0 text-muted">{destination}</p>
                                </div>
                            </div>

                            <button className="btn btn-success py-3 px-4">
                                Read the full Story
                            </button>
                        </div>
                    </div>

                    <div className="col-lg-8 col-12 overflow-hidden">
                        <div className="d-flex justify-content-end mb-4">
                            <button id="custom-prev" className="btn btn-light border rounded-circle me-2 d-flex align-items-center justify-content-center"
                                style={{ width: '40px', height: '40px' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16">
                                    <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8" />
                                </svg>
                            </button>

                            <button id="custom-next" className="btn btn-light border rounded-circle d-flex align-items-center justify-content-center"
                                style={{ width: '40px', height: '40px' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
                                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                                </svg>
                            </button>
                        </div>

                        <Swiper
                            loop={true}
                            spaceBetween={25}
                            modules={[Navigation]}
                            breakpoints={{
                                0: { slidesPerView: 1, spaceBetween: 15 },
                                768: { slidesPerView: 2, spaceBetween: 20 },
                                992: { slidesPerView: 2, spaceBetween: 25 },
                            }}
                            navigation={{
                                nextEl: '#custom-next',
                                prevEl: '#custom-prev',
                            }}
                        >
                            {slides.map((slide, index) => (
                                <SwiperSlide key={index}>
                                    <div className="card border-0 rounded-3 overflow-hidden text-bg-dark bg-dark position-relative">
                                        <img src={slide.image} className="card-img w-100" alt={slide.title} style={{ height: '300px', objectFit: 'cover' }} />

                                        {/* Black overlay */}
                                        <div className="position-absolute top-0 start-0 w-100 h-100"
                                            style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
                                        </div>

                                        {/* Content */}
                                        <div className="position-absolute bottom-0 start-0 bg-white col-9 text-dark p-3 pb-0">
                                            <h5 className="card-title mb-2">{slide.title}</h5>
                                            <p className="card-text mb-3">{slide.description}</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ReviewSlider;