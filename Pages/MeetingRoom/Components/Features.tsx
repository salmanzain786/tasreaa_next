const icon1 = "/images/icon1.png";
const icon2 = "/images/icon2.png";
const icon3 = "/images/icon3.png";
const icon4 = "/images/icon4.png";
const icon5 = "/images/icon5.png";
const BookingFeatures = () => {
    return (
        <>
            <div className="col-lg-6 col-12 d-flex flex-column justify-content-end">
                <div className="bg-white p-4  shadow-sm mt-auto mx-auto col-md-7">
                    <h4 className="fw-bold mb-4">Features</h4>

                    <div className="d-flex align-items-start gap-3 mb-4">
                        <img src={icon1} alt='icon' className="img-fluid" style={{ height: '20px', width: '20px' }} />
                        <div>Room options for all types of meetings</div>
                    </div>

                    <div className="d-flex align-items-start gap-3 mb-4">
                        <img src={icon2} alt='icon' className="img-fluid" style={{ height: '20px', width: '20px' }} />
                        <div>Over 10,000 meeting rooms worldwide</div>
                    </div>

                    <div className="d-flex align-items-start gap-3 mb-4">
                        <img src={icon3} alt='icon' className="img-fluid" style={{ height: '20px', width: '20px' }} />
                        <div>Fully serviced and equipped</div>
                    </div>

                    <div className="d-flex align-items-start gap-3 mb-4">
                        <img src={icon4} alt='icon' className="img-fluid" style={{ height: '20px', width: '20px' }} />
                        <div>Instant online booking</div>
                    </div>

                    <div className="d-flex align-items-start gap-3">
                        <img src={icon5} alt='icon' className="img-fluid" style={{ height: '20px', width: '20px' }} />
                        <div>IT support, AV equipment and WiFi</div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default BookingFeatures