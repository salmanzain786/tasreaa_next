"use client";

import { useRef, useState } from "react";
import Link from "next/link";
const arrow = "/images/icons/arrow.svg";
// import ServiceDropdown from "./dropdowns/Service/ServiceDropdown";
import "./Navbar.css";
import CommunityDropdown from "./dropdowns/Community/CommunityDropdown";
import Promotions from "./dropdowns/Promotions/Promotions";
import MediaService from "./dropdowns/MediaService/MediaService";
import { useRouter } from "next/navigation";

const Nav = () => {
  const navbar = useRef<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  // const [showServiceDropdown, setShowServiceDropdown] = useState(false); // commented
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
  const [showPromotionsDropdown, setShowPromotionsDropdown] = useState(false);
  const [showMediaDropdown, setShowMediaDropdown] = useState(false);

  const router = useRouter();

  const handleMouseOver = () => {
    if (navbar?.current) {
      navbar.current.style.borderRadius = "30px 30px 0 0";
    }
  };
  const handleMouseOut = () => {
    if (navbar?.current) {
      navbar.current.style.borderRadius = "50px 50px";
    }
  };

  //for navigat
  const handleServiceClick = () => {
    // handleServiceDropdown(); // dropdown disabled
    router.push("/services");
  };
  const handlePromotionsClick = () => {
    handlePromotionsDropdown();
    router.push("/promotions");
  };

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };
  // const handleServiceDropdown = () => {
  //   setShowServiceDropdown(!showServiceDropdown);
  // };
  const handleCommunityDropdown = () => {
    setShowCommunityDropdown(!showCommunityDropdown);
  };
  const handlePromotionsDropdown = () => {
    setShowPromotionsDropdown(!showPromotionsDropdown);
  };
  const handleMediaDropdown = () => {
    setShowMediaDropdown(!showMediaDropdown);
  };

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <nav className="navbar" ref={navbar}>
      <div className="nav-container">
        <ul className="nav-links">
          <li className="nav-links nav-items gap-1">
            <li className="setup">
              <a href="#" onClick={handleDropdown}>
                Business Setup
                <img src={arrow} alt="" />
              </a>
              <div
                className={`custom-mega-dropdown ${
                  showDropdown ? "block-ele" : "none-ele"
                }`}
              >
                <div className="more-span-menu">
                  <span onClick={() => handleNavigation("/business")}>
                    Commercial License
                  </span>
                  <span>Industrial License</span>
                  <span>Professional License</span>
                </div>
              </div>
            </li>

            {/* === Our Services (Dropdown Disabled) === */}
            <li
              className="services"
              onMouseOver={handleMouseOver}
              onMouseOut={handleMouseOut}
            >
              <a href="#" onClick={handleServiceClick}>
                Our Services
                {/* <img src={arrow} alt="" /> */}
              </a>
              {/* Dropdown commented out */}
              {/* <div
                className={`mega-service-dropdown-list ${
                  showServiceDropdown ? "block-ele" : "none-ele"
                }`}
              >
                <ServiceDropdown></ServiceDropdown>
              </div> */}
            </li>

            <li className="community">
              <a href="#" onClick={handleCommunityDropdown}>
                Community
                <img src={arrow} alt="" />
              </a>

              <div
                className={`community-dropdown promotions-dropdown ${
                  showCommunityDropdown ? "block-ele" : "none-ele"
                }`}
              >
                <Promotions></Promotions>
              </div>
            </li>

            <li className="promotions">
              <a href="#" onClick={handlePromotionsClick}>
                Promotions
                <img src={arrow} alt="" />
              </a>
              <div
                className={`community-dropdown promotions-dropdown ${
                  showPromotionsDropdown ? "block-ele" : "none-ele"
                }`}
              >
                <MediaService></MediaService>
              </div>
            </li>

            <li className="media-service">
              <a href="#" onClick={handleMediaDropdown}>
                Media Services
                <img src={arrow} alt="" />
              </a>
              <div
                className={`community-dropdown media-service-dropdown ${
                  showMediaDropdown ? "block-ele" : "none-ele"
                }`}
              >
                <CommunityDropdown></CommunityDropdown>
              </div>
            </li>

            <li className="media-service">
              <Link href="/blogs">Blogs</Link>
            </li>
          </li>

          <li className="btn-wrapper">
            <a href="#" className="btn">
              Cost Calculator
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Nav;
