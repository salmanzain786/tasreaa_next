"use client";

import { useState } from "react";
import Logo from "./Logo";
import Nav from "./Nav";
import TopBar from "./TopBar";
import { XMarkIcon } from "@heroicons/react/16/solid";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  return (
    <>
      <div className={isContactPage ? "contact-nav" : ""}>
        <div className={isContactPage ? "" : "bg-gradient bg-gradient-menu"}>
          <div className="container-custom">
            <div className="navbar-wrapper container-custom">
              <Logo
                handleMenuToggle={() => {
                  setIsOpen(!isOpen);
                }}
              ></Logo>
              <div className={`navbar-topbar ${isOpen && "active"}`}>
                <div
                  className="mobile-icon d-none cross-icon"
                  onClick={() => setIsOpen(false)}
                >
                  <XMarkIcon height={35} width={35} color="#53c0b3"></XMarkIcon>
                </div>
                <TopBar></TopBar>
                <Nav></Nav>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
