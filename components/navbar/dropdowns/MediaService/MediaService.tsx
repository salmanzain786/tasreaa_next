"use client";

import { CheckIcon } from "@heroicons/react/16/solid";
import "./MediaService.css";
import { useRouter } from "next/navigation";
const MediaService = () => {

  const router = useRouter();

  const handleDiscoverMore = () => {
    router.push("/promotions"); // Aa route path tamaru biju promotion page chhe.
  };
  return (

    <div className="vision vision relative px-3">
      <div className="media-service-wrapper blur-section relative">
        <div className="media-service-group">
          <div className="media-service-item">
            <h5>Abu Dhabi mainland</h5>
            <span className="starting">Starting from just</span>
            <h2>AED 11,000*</h2>
            <ul>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>100% Business Ownership</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>Investor visa options available</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>All-inclusive licenses</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>Corporate banking assistance</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>FREE VAT Consultation</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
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
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>100% Business Ownership</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>Investor visa options available</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>All-inclusive licenses</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>Corporate banking assistance</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>FREE VAT Consultation</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>License Approval in 24hrs</span>
              </li>
            </ul>

            <a href="/contact" className="btn-submit d-block btn-more">
              <button>Launch Your Business</button>
            </a>
          </div>
          <div className="media-service-item">
            <h5>Abu Dhabi offshore</h5>
            <span className="starting">Starting from just</span>
            <h2>AED 18,000*</h2>
            <ul>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>100% Business Ownership</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>Investor visa options available</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>All-inclusive licenses</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>Corporate banking assistance</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>FREE VAT Consultation</span>
              </li>
              <li>
                <CheckIcon color="#53C0B3" height={24} width={24}></CheckIcon>
                <span>License Approval in 24hrs</span>
              </li>
            </ul>

            <a href="/contact" className="btn-submit d-block btn-more">
              <button>Launch Your Business</button>
            </a>
          </div>
        </div>
        <div className="btn-submit btn-discover text-center mt-4">
          <button onClick={handleDiscoverMore}>Discover More</button>
        </div>
      </div>
      <div className="coming-soon-overlay">Coming soon...</div>
    </div>
  );
};

export default MediaService;