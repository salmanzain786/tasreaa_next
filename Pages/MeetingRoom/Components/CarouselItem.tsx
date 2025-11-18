import BookingForm from "./BookingForm";
import BookingFeatures from "./Features";

type CarouselItemProps = {
    image: string;
    heading: string;
    content: string;
    is_active?: boolean;
};

const CarouselItem = ({ image, heading, content, is_active = false }: CarouselItemProps) => {
    return (
        <div className={`carousel-item${is_active ? ' active' : ''}`}>
            <section
                className="hero-section d-flex align-items-center"
                style={{
                    backgroundImage: `url(${image})`,
                    backgroundPosition: 'center',
                    backgroundSize: 'cover',
                }}
            >
                <div className="container ">
                    <div className="row gx-lg-5">
                        <div className="col-lg-6 col-12 text-lg-start d-flex flex-column justify-content-center text-white" style={{ paddingTop: '200px', paddingBottom: "120px" }}>
                            <h1 className="display-4 fw-bold">{heading}</h1>
                            <p className="text-white">{content}</p>
                            <BookingForm />
                        </div>
                        <BookingFeatures />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CarouselItem;
