"use client";

// import { useRouter } from "next/navigation";
import "./Promotions.css";
// Note: Images are now imported as string paths in Next.js
const img = "/images/uniform.png";

const Promotions = () => {
  // const router = useRouter();

  // const handleAboutUsClick = () => {
  //   router.push("/about"); // Je page par javanu hoy te route muko
  // };

  // const handleNavigation = (path: string) => {
  //   router.push(path);
  // };
  return (
    <div className="community-wrapper">
      <div className="community-group">
        <div className="community-item">
          <h5>Tasreea Community </h5>
          <ul>
            <li>
              <a 
               href="/about"
              >
                About us
              </a>
            </li>

           

            <li>
              <a 
               href="https://businesscenter.tasreea.ae/assets/COMPANY_PROFILE.pdf" target="_blank" rel="noopener noreferrer"
              >
                Company Profile
              </a>
            </li>
            
           <li>
              <a 
               href="/#reviewBar"
              >
                Client Stories
              </a>
            </li>
            {/* <li>
              <a onClick={() => handleNavigation("/business-center")}>Business Center</a>
            </li> */}
          </ul>
        </div>
        <div className="community-item">
          <h5>Uniforms are an essential part of a company's visual image</h5>
          <div className="uniform">
            <img className="w-100" src={img} alt="uniform" />
            <div className="btn-submit btn-more">
              <button>Discover more</button>
            </div>
          </div>
        </div>
      </div>
      <div className="service-indicator">
        <div className="service-indicator-group white-text">
          <div>Unlock expert guidance at no cost - Schedule Now!</div>
          <h5>Book A Free Consultation</h5>
        </div>
      </div>
    </div>
  );
};

export default Promotions;
