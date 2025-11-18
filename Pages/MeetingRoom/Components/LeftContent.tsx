type BulletPoint = {
    icon: string;
    text: string;
};

type LeftContentProps = {
    image?: string;
    heading?: string;
    content?: string;
    link?: string;
    bullets?: BulletPoint[];
};

const LeftContent = ({ image, heading, content, bullets , link }: LeftContentProps) => {
    return (
        <section className="LeftContent-section py-5">
            <div className="container text-lg-start">
                <div className="row gx-lg-5 g-3 align-items-center">
                    <div className="col-lg-7 col-md-12  pe-lg-5">
                        <div className="mb-4">
                            {heading && <h2 className="display-5 fw-bold mb-4 col-md-8">{heading}</h2>}
                            {content && <p className="fs-5">{content}</p>}
                            {link && <a href="#" className="fs-5 fw-bold" style={{ background: 'linear-gradient(106deg, #8fcb85, #6bc5a1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{link}</a>}
                        </div>

                        {bullets && bullets.length > 0 && (
                            <div className="row g-4">
                                {bullets.map((bullet, index) => (
                                    <div className="col-md-6" key={index}>
                                        <div className="d-flex">
                                            <div className="me-3 flex-shrink-0">
                                                <img src={bullet.icon} alt={'icon'} className="img-fluid object-fit-contain" style={{ height: '25px', width: '25px' }}/> 
                                            </div>
                                            <p className="mb-0 lh-base fw-medium" style={{ fontSize: '18px' }}>{bullet.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {image && (
                        <div className="col-lg-5 col-md-12 mt-5 mt-lg-0 text-center">
                            <img
                                src={image}
                                alt={heading || 'Image'}
                                className="img-fluid rounded mx-auto"
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LeftContent;
