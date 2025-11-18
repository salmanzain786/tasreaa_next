"use client";

import "./ServiceDropdown.css";
import { MouseEvent, useRef, useState } from "react";
import { motion } from "framer-motion";
import { XMarkIcon } from "@heroicons/react/16/solid";
import { useRouter } from "next/navigation";
import {
  economic,
  federal,
  human,
  judicial,
  police,
  tasheel,
} from "./dropdown";

const tabData = [
  {
    id: 1,
    title: "Department of Economic Development",
    subtitle: "Development",
    tags: ["Business", "Certificates", "Licenses"],
    imgMain: "/images/aTab1.png",
  },
  {
    id: 2,
    title: "Ministry of Human Resources & Emiratisation",
    subtitle: "Resources & Emiratisation",
    tags: ["Business", "Residency"],
    imgMain: "/images/aTab2.png",
  },
  {
    id: 3,
    title: "Federal Authority for Identity, Citizenship",
    subtitle: "Identity, Citizenship, Customs & Port Security",
    tags: ["Residency", "Citizenship", "Identification"],
    imgMain: "/images/aTab3.png",
  },
  {
    id: 4,
    title: "Abu Dhabi Police",
    subtitle: "",
    tags: ["Business", "Consulting"],
    imgMain: "/images/aTab4.png",
  },
  {
    id: 5,
    title: "Tasheel & Tawjeeh",
    subtitle: "",
    tags: ["Labour", "Work Permit", "Licenses"],
    imgMain: "/images/aTab5.png",
  },
  {
    id: 6,
    title: "Judicial Department",
    subtitle: "",
    tags: ["Enforcement", "Prosecution", "Courts"],
    imgMain: "/images/aTab1.png",
  },
];

const ServiceDropdown = () => {
  const router = useRouter();
  const serviceDetails = useRef<any>(null);
  const [showOutsideDiv, setShowOutsideDiv] = useState(false);
  const [dropData, setDropData] = useState<any>();
  const handleMouseOver = (id: any) => {
    if (id == 1) {
      setDropData(economic);
    } else if (id == 2) {
      setDropData(human);
    } else if (id == 3) {
      setDropData(federal);
    } else if (id == 4) {
      setDropData(police);
    } else if (id == 5) {
      setDropData(tasheel);
    } else if (id == 6) {
      setDropData(judicial);
    }

    if (window.innerWidth > 1160) {
      setShowOutsideDiv(true);
    }
  };
  const handleMouserOut = () => {
    // setDropData([]);
    if (window.innerWidth > 1160) {
      // setShowOutsideDiv(false);
    }
  };

  const handleClick = (ev: MouseEvent, id: any): void => {
    console.log(ev);

    ev.stopPropagation();

    if (window.innerWidth < 1160) {
      setShowOutsideDiv(!showOutsideDiv);
      if (id == 1) {
        setDropData(economic);
      } else if (id == 2) {
        setDropData(human);
      } else if (id == 3) {
        setDropData(federal);
      } else if (id == 4) {
        setDropData(police);
      } else if (id == 5) {
        setDropData(tasheel);
      } else if (id == 6) {
        setDropData(judicial);
      }
    }
  };

  const handleServiceItemClick = (path: string) => {
    router.push(path);
    setShowOutsideDiv(false);
  };

  return (
    <div className="service-dropdown">
      <div className="service-sidebar">
        <h5 className="title-service-info">DIRECTIONS</h5>
        <div className="service-group">
          {tabData.map((tab) => (
            <div
              key={tab.id}
              className="service-group-item"
              onMouseOver={() => handleMouseOver(tab.id)}
              onMouseOut={handleMouserOut}
              onClick={(ev) => handleClick(ev, tab.id)} // optional: pass the tab info
            >
              <div className="service-img">
                <img src={tab.imgMain} alt="Service" />
              </div>
              <div className="service-info">
                <h5>{tab.title}</h5>
                {tab.subtitle && <p>{tab.subtitle}</p>}
                <div className="service-badges">
                  {tab.tags.map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {showOutsideDiv && <div className="overlay d-none" id="overlay"></div>}

      {showOutsideDiv && (
        <motion.div
          onMouseOver={handleMouseOver}
          className="outside-div "
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
        >
          <div
            className="mobile-icon d-none cross-icon service-cross"
            onClick={() => setShowOutsideDiv(!showOutsideDiv)}
          >
            <XMarkIcon height={35} width={35} color="#53c0b3"></XMarkIcon>
          </div>
          <div className="service-details" ref={serviceDetails}>
            <div className="service-details-group">
              {dropData?.map((section: any, index: number) => (
                <div className="service-details-items" key={index}>
                  {section.title && (
                    <h5 className="service-details-title">{section.title}</h5>
                  )}
                  <div className="service-details-inside-info-group">
                    {section.data.map((item: any, idx: any) => (
                      <div
                        className="service-details-inside-info-group-item"
                        key={idx}
                        onClick={() => handleServiceItemClick(item.path)}
                        style={{ cursor: 'pointer' }}
                      >
                        <img src={item.img} alt="Service Details" />
                        <h5>{item.title}</h5>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="service-indicator">
              <div className="service-indicator-group text-white">
                <div>Unlock expert guidance at no cost - Schedule Now!</div>
                <h5>Book A Free Consultation</h5>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ServiceDropdown;
