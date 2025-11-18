"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ServiceDropdown from "./dropdowns/Service/ServiceDropdown";
import "./Navbar.css";
import CommunityDropdown from "./dropdowns/Community/CommunityDropdown";
import Promotions from "./dropdowns/Promotions/Promotions";
import MediaService from "./dropdowns/MediaService/MediaService";

const arrow = "/images/icons/arrow.svg";

const Nav = () => {
  const navbar = useRef<any>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showServiceDropdown, setShowServiceDropdown] = useState(false);
  const [showCommunityDropdown, setShowCommunityDropdown] = useState(false);
  const [showPromotionsDropdown, setShowPromotionsDropdown] = useState(false);
  const [showMediaDropdown, setShowMediaDropdown] = useState(false);

  const router = useRouter();

  const handleMouseOver = () => {
    console.log(navbar);
    if (navbar?.current) {
      navbar.current.style.borderRadius = "30px 30px 0 0";
    }
  };
  const handleMouseOut = () => {
    console.log(navbar);
    if (navbar?.current) {
      navbar.current.style.borderRadius = "50px 50px";
    }
  };
  //for navigat
  const handleServiceClick = () => {
    handleServiceDropdown(); // dropdown toggle logic
    router.push('/services');   // navigate to services page
  };
  const handlePromotionsClick = () => {
    handlePromotionsDropdown(); // dropdown toggle logic (if needed)
    router.push('/promotions');    // navigate to promotions page
  };

  const handleDropdown = () => {
    setShowDropdown(!showDropdown);
  };
  const handleServiceDropdown = () => {
    setShowServiceDropdown(!showServiceDropdown);
  };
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
        {/* Mobile Menu Button */}

        {/* Navbar Links */}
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
            <li
              className="services"
              onMouseOver={handleMouseOver}
              onMouseOut={handleMouseOut}
            >
              <a href="#" onClick={handleServiceClick}>
                Our Services
                <img src={arrow} alt="" />
              </a>
              <div
                className={`mega-service-dropdown-list ${
                  showServiceDropdown ? "block-ele" : "none-ele"
                }`}
              >
                <ServiceDropdown></ServiceDropdown>
              </div>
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
              <a href="/blogs" >
                Blogs
                
              </a>
              
            </li>
            {/* <li>
              <a onClick={() => handleNavigation("/blogs")} href="#">Blogs</a>
            </li> */}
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
