import { ArrowLongRightIcon, CheckIcon } from "@heroicons/react/16/solid";
import "./Vision.css";

const Vision = () => {
  return (
    <div className="vision relative">
      <h5 className="big-title col-md-8" data-text="Your Smooth Path to Business Setup in Abu Dhabi">
        Your Smooth Path to Business Setup in Abu Dhabi
      </h5>
      <div className="vision-subtitle">
        <h5>Expert UAE Company Formation Services</h5>
        <div className="text-white">
          Stop worrying about the paperwork. Tasreea is your trusted consulting partner, providing expert, comprehensive services to get your business legally formed and launched in Abu Dhabi quickly and efficiently.
        </div>
      </div>

      {/* Blur Wrapper */}
      <div className="media-service-wrapper blur-section relative">
        <div className="media-service-group">
          <div className="media-service-item">
            <h5>Abu Dhabi mainland</h5>
            <span className="starting">Starting from just</span>
            <h2>AED 11,000*</h2>
            <ul>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>100% Business Ownership</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>Investor visa options available</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>All-inclusive licenses</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>Corporate banking assistance</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>FREE VAT Consultation</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>License Approval in 24hrs</span>
              </li>
            </ul>

            <a href="/contact" className="btn-submit d-block btn-more">
              <button>Launch Your Business</button>
            </a>
          </div>

          <div className="media-service-item">
            <h5>Abu Dhabi freezone</h5>
            <span className="starting">Starting from just</span>
            <h2>AED 14,000*</h2>
            <ul>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>100% Business Ownership</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>Investor visa options available</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>All-inclusive licenses</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>Corporate banking assistance</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>FREE VAT Consultation</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>License Approval in 24hrs</span>
              </li>
            </ul>

            <a href="/contact" className="btn-submit d-block btn-more">
              <button>Take Action Now</button>
            </a>
          </div>

          <div className="media-service-item">
            <h5>Abu Dhabi offshore</h5>
            <span className="starting">Starting from just</span>
            <h2>AED 18,000*</h2>
            <ul>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>100% Business Ownership</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>Investor visa options available</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>All-inclusive licenses</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>Corporate banking assistance</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>FREE VAT Consultation</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={30} width={30} />
                <span>License Approval in 24hrs</span>
              </li>
            </ul>

            <a href="/contact" className="btn-submit d-block btn-more">
              <button>Unlock Possibilities</button>
            </a>
          </div>
        </div>

        <h5 className="more-info">Discovered Tailored Business Formation Plan</h5>
        <div className="btn-submit btn-discover text-center mt-3 pb-5">
          <button>
            Discover More
            <ArrowLongRightIcon width={35} height={26} />
          </button>
        </div>

        {/* Overlay text */}
      </div>
        <div className="coming-soon-overlay">Coming soon...</div>
    </div>
  );
};

export default Vision;
