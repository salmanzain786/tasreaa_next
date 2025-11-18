"use client";

import { useRouter } from "next/navigation";
import "./CommunityDropdown.css";

const CommunityDropdown = () => {
  const handleNavigation = (path: string) => {
    router.push(path);
  };
  const router = useRouter();

  return (
    <div className="community-wrapper">
      <div className="community-group">
        <div className="community-item">
          <h5>Design Services </h5>
          <ul>
            <li onClick={() => handleNavigation("/branding")}>
              <a>Branding Services</a>
            </li>
            <li onClick={() => handleNavigation("/graphic")}>
              <a>Graphic Design</a>
            </li>
            <li onClick={() => handleNavigation("/webdesign")}>
              <a>Web Design</a>
            </li>
          </ul>
        </div>
        <div className="community-item">
          <h5>Photography & Videography</h5>
            <ul>
            <li>
              <a
              href="/photo/#product-photography"
              style={{ cursor: "pointer" }}
              >
              Products Photography
              </a>
            </li>
            <li>
              <a
              href="/photo/#fashion-photography"
              style={{ cursor: "pointer" }}
              >
              Fashion Photography
              </a>
            </li>
            <li>
              <a
              href="/photo/#food-photography"
              style={{ cursor: "pointer" }}
              >
              Food Photography
              </a>
            </li>
            <li>
              <a
              href="/photo/#corporate-video"
              style={{ cursor: "pointer" }}
              >
              Corporate Video
              </a>
            </li>
            <li>
              <a
              href="/photo/#project-video"
              style={{ cursor: "pointer" }}
              >
              Project Video
              </a>
            </li>
            <li>
              <a
              href="/photo/#social-media-videos"
              style={{ cursor: "pointer" }}
              >
              Social Media Videos
              </a>
            </li>
            </ul>
        </div>
        <div className="community-item">
          <h5>Digital Marketing</h5>
          <ul>
            <li>
              <a href="/digital#seo-section"
                style={{ cursor: "pointer" }}>Search engine optimization </a>
            </li>
            <li>
              <a href="/digital#sem"
                style={{ cursor: "pointer" }}>Search engine marketing</a>
            </li>
            <li>
              <a href="/digital#ppc"
                style={{ cursor: "pointer" }}>Pay per click advertising </a>
            </li>
            <li>
              <a href="/digital#email"
                style={{ cursor: "pointer" }}>Email Marketing </a>
            </li>
            <li>
              <a href="/digital#lead"
                style={{ cursor: "pointer" }}>Lead Generation </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="service-indicator">
        <div className="service-indicator-group text-white">
          <div>Unlock expert guidance at no cost - Schedule Now!</div>
          <h5>Book A Free Consultation</h5>
        </div>
      </div>
    </div>
  );
};

export default CommunityDropdown;
