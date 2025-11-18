type BulletPoint = {
    icon: string;
    text: string;
};

type LeftContentProps = {
    image?: string;
    heading?: string;
    content?: string;
    bullets?: BulletPoint[];
};

const LeftContent = ({ image, heading, content, bullets }: LeftContentProps) => {
    return (
        <section className="LeftContent-section py-5 mb-5">
            <div className="container text-lg-start">
                <div className="row gx-lg-5 g-3 align-items-center">
                    <div className="col-lg-6 col-md-12 pe-lg-5">
                        <div className="mb-4">
                            {heading && <h2 className="display-5 fw-bold mb-4 col-md-7">{heading}</h2>}
                            {content && <p className="fs-5 mb-4">{content}</p>}

                            <div className="d-flex gap-4 mb-4">
                                <a href="#" className="btn btn-success lh-1 py-4 px-5 fs-5" style={{ flex: '1' }}>BUY NOW</a>
                                <a href="#" className="btn btn-light border lh-1 py-4 px-5 fs-5" style={{ flex: '1' }}>FIND A LOCATION</a>
                            </div>

                            <div className="div">
                                <div className="fs-5 fw-medium mb-2">Trusted by the world’s largest companies</div>
                                <img src="../../../public/images/compaines-1.png" className="img-fluid rounded w-75"/>
                            </div>
                        </div>

                        {bullets && bullets.length > 0 && (
                            <div className="row g-4">
                                {bullets.map((bullet, index) => (
                                    <div className="col-md-6" key={index}>
                                        <div className="d-flex">
                                            <div className="me-3 flex-shrink-0">
                                                ${bullet.icon} 
                                            </div>
                                            <p className="mb-0 lh-base fw-medium" style={{ fontSize: '18px' }}>{bullet.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {image && (
                        <div className="col-lg-6 col-md-12 mt-5 mt-lg-0 text-center">
                            <img
                                src={image}
                                alt={heading || 'Image'}
                                className="img-fluid rounded mx-auto"  style={{ width: '600px' }}
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LeftContent;
