import { ReactNode } from "react";

type CarouselProps = {
    children: ReactNode;
};

const Carousel = ({ children }: CarouselProps) => {
    return (
        <div id="carouselFadeExample" className="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="3000">
            <div className="carousel-inner">
                {children}
            </div>

            <button className="carousel-control-prev" type="button" data-bs-target="#carouselFadeExample" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
            </button>

            <button className="carousel-control-next" type="button" data-bs-target="#carouselFadeExample" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    );
};

export default Carousel;
