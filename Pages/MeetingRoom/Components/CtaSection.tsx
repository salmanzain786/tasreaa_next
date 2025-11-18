const bg_cta = "/images/bg-cta.jpg";
const CtaSection = () => {
    return (
        <section
            className="section-cta py-5"
            style={{
                backgroundImage: `url(${bg_cta})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
            }}
        >
            <div className="container text-lg-start py-5">
                <div className="row text-white align-items-center">
                    <div className="col-md-6">
                        <h2 className="display-5 fw-bold col-lg-10">
                            Find your perfect virtual office today
                        </h2>
                        <p className="fs-5 col-lg-9">
                            Explore our national and local network of over 4000 locations to find a place your
                            business can call home.
                        </p>
                    </div>

                    <div className="col-md-6 text-lg-end text-center">
                        <a
                            href="#"
                            className="btn btn-light fs-5 py-4 px-5"
                            style={{ color: '#8ecb86' }}
                        >
                            Find a Location
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CtaSection;
