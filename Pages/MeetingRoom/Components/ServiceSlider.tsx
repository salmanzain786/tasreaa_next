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

type ServiceSliderProps = {
    slides: Slide[];
    MainHeading: string;
    MainDesc: string;
    Search: boolean;
};

const ServiceSlider: React.FC<ServiceSliderProps> = ({ MainHeading, MainDesc, slides, Search = false }) => { // ✅ Fixed here
    return (
        <section className="ServiceSlider-section py-5 mb-5" style={{ backgroundColor: '#F0F0F0' }}>
            <div className="container-fluid">
                <div className="row">
                    <div className="col-md-1 p-0"></div>

                    <div className="col-md-11 px-0 py-4 overflow-x-hidden">
                        <div className="row align-items-center mb-4">
                            <div className="col-md-8">
                                <h2 className="fw-bold">{MainHeading}</h2>
                                <p>{MainDesc}</p>
                            </div>

                            <div className="col-md-4 pe-lg-5 text-lg-end">
                                {Search && (
                                    <>
                                        <div className="d-flex align-items-center p-2 mb-3 w-75 border-bottom border-dark ms-lg-auto">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="me-2" viewBox="0 0 16 16">
                                                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.099zm-5.242 1.656a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11z" />
                                            </svg>

                                            <input type="text" className="form-control border-0 bg-transparent text-dark py-0 shadow-none" placeholder="Search for area or city to refine price" style={{ borderBottom: '1px solid #000', borderRadius: 0 }}
                                            />
                                        </div>
                                    </>
                                )}
                                <div className="d-flex justify-content-end">
                                    <button id="custom-prev" className="btn btn-success rounded-circle me-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8" />
                                        </svg>
                                    </button>

                                    <button id="custom-next" className="btn btn-success rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-arrow-right" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8" />
                                        </svg>
                                    </button>
                                </div>


                            </div>
                        </div>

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
                            navigation={{
                                nextEl: '#custom-next',
                                prevEl: '#custom-prev',
                            }}
                        >
                            {slides.map((slide, index) => (
                                <SwiperSlide key={index}>
                                    <div className="card h-100 border-0 rounded-4 overflow-hidden">
                                        <div className="position-relative" style={{ height: '250px' }}>
                                            <img src={slide.image} className="card-img-top w-100 h-100 object-fit-cover" alt={slide.title} />
                                        </div>
                                        <div className="card-body p-4">
                                            <h5 className="card-title fw-bold text-dark mb-3">{slide.title}</h5>
                                            <p className="card-text text-muted mb-4" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.3, wordBreak: 'break-word' }}>{slide.description}</p>
                                            <div className="d-flex gap-2">
                                                <button className="btn btn-success rounded-pill px-3 py-2 fw-semibold">{slide.buttonText}</button>
                                                {Search && (
                                                    <>
                                                        <button className="btn btn-light border border-dark rounded-pill px-3 py-2 fw-medium">Enquire Now</button>
                                                    </>
                                                )}
                                            </div>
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

export default ServiceSlider;
