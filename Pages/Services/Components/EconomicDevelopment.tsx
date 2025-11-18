"use client";

import { useRouter } from "next/navigation";

interface EconomicDevelopmentProps {
  matchingServices?: string[];
}

const services = [
  {
    title: "Issue Economic Licence - Tajer Abu Dhabi",
    img: "/images/Tab-img/t1.png"
  },
  {
    title: "Issue Economic Licence - Industrial Leader - Companies",
    img: "/images/Tab-img/t2.png"
  },
  {
    title: "Cancel Economic Licence - Commercial",
    img: "/images/Tab-img/t3.png"
  },
  {
    title: "Issue Economic Licence - Mobdea",
    img: "/images/Tab-img/t4.png"
  },
  {
    title: "Issue Economic Licence - Commercial",
    img: "/images/Tab-img/t5.png"
  },
  {
    title: "Cancel Economic Licence - Industrial",
    img: "/images/Tab-img/t6.png"
  },
  {
    title: "Issue Economic Licence - Dual Licence",
    img: "/images/Tab-img/t1.png"
  },
  {
    title: "Issue a List of Economic Licences",
    img: "/images/Tab-img/t8.png"
  },
  {
    title: "Amend Economic Licence - Commercial",
    img: "/images/Tab-img/t9.png"
  },
  {
    title: "Issue Economic Licence - Technology Licence",
    img: "/images/Tab-img/t10.png"
  },
  {
    title: "Issue Economic Register Certificate - Commercial",
    img: "/images/Tab-img/t11.png"
  },
  {
    title: "Reserving Economic Name",
    img: "/images/Tab-img/t12.png"
  },
  {
    title: "Issue Economic Licence - Branches",
    img: "/images/Tab-img/t13.png"
  },
  {
    title: "Renewal of Economic Licence - Commercial",
    img: "/images/Tab-img/t14.png"
  },
  {
    title: "Get Certificate of Conformity",
    img: "/images/Tab-img/t15.png"
  },
  {
    title: "Cancel Economic Licence - Commercial",
    img: "/images/Tab-img/t16.png"
  },
  {
    title: "Verify Economic Licence",
    img: "/images/Tab-img/t3.png"
  },
  {
    title: "Issue Economic Licence - Industrial Leader - Individual",
    img: "/images/Tab-img/t18.png"
  },
  {
    title: "Add a Economic Activity",
    img: "/images/Tab-img/t19.png"
  },
  {
    title: "Renewal of Economic Licence - Industrial",
    img: "/images/Tab-img/t20.png"
  },
  {
    title: "Issue Economic Register Certificate - Industrial",
    img: "/images/Tab-img/t21.png"
  },
  {
    title: "Trademark protection",
    img: "/images/Tab-img/t6.png"
  },
  {
    title: "Cancel Economic Licence - Industrial",
    img: "/images/Tab-img/t23.png"
  },
  {
    title: "Issue Economic Licence - Instant Licence",
    img: "/images/Tab-img/t6.png"
  },
  {
    title: "Economic Licence/Virtual",
    img: "/images/Tab-img/t25.png"
  },
  {
    title: "Trade Name Check",
    img: "/images/Tab-img/t10.png"
  },
  {
    title: "Issue a True Copy of Economic Licence",
    img: "/images/Tab-img/t27.png"
  },
  {
    title: "Qualification Assessment",
    img: "/images/Tab-img/t6.png"
  },
  {
    title: "Compare Industrial Zones",
    img: "/images/Tab-img/t29.png"
  },
  {
    title: "Issue Vehicles Advertisements Permit",
    img: "/images/Tab-img/t30.png"
  },
  {
    title: "Register/Modify Beneficiary",
    img: "/images/Tab-img/t31.png"
  },
  {
    title: "Issue Economic Licence - Industrial Leader - Companies",
    img: "/images/Tab-img/t32.png"
  },
  {
    title: "Issue Economic Register Certificate - Commercial",
    img: "/images/Tab-img/t33.png"
  },
  {
    title: "Issue Temporary Kiosk Permit",
    img: "/images/Tab-img/t34.png"
  },
  {
    title: "Partners Share Amendment - Amend Economic ...",
    img: "/images/Tab-img/t35.png"
  },
  {
    title: "Issue Economic Register Certificate - Industrial",
    img: "/images/Tab-img/t36.png"
  },
  {
    title: "Pay Economic Licence Fines - Commercial",
    img: "/images/Tab-img/t37.png"
  }
];

function EconomicDevelopment({ matchingServices = [] }: EconomicDevelopmentProps = {}) {
  const router = useRouter();

  const handleNavigation = (title:any)  => {
    if (title === "Issue Economic Licence - Tajer Abu Dhabi") {
      router.push("/abuDhabi");
    } else if (title === "Issue Economic Licence - Mobdea") {
      router.push("/economic");
    }
    else if (title === "Issue Economic Licence - Dual Licence") {
      router.push("/dual-licence");
    }
    // biji conditions add karo jova mate
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row g-3">
        {services.map((service, index) => {
          // Je services clickable banavvana chhe, eni condition.
          const isClickable =
            service.title === "Issue Economic Licence - Tajer Abu Dhabi" ||
            service.title === "Issue Economic Licence - Mobdea" ||
             service.title === "Issue Economic Licence - Dual Licence";

          const isMatching = matchingServices.includes(service.title);
          
          return (
            <div
              key={index}
              className="col-lg-4 col-md-6 col-12"
              onClick={() => {
                if (isClickable) {
                  handleNavigation(service.title);
                }
              }}
              style={{ cursor: isClickable ? "pointer" : "default" }}
            >
              <div className={`card p-2 border-0 ${isMatching ? 'border-primary shadow-sm' : ''}`}>
                <div className="d-flex align-items-center tab-card-1">
                  <img
                    src={service.img}
                    alt="icon"
                    className="me-2"
                    width={40}
                  />
                  <h6 className={`m-0 ${isMatching ? 'text-primary fw-bold' : ''}`}>{service.title}</h6>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default EconomicDevelopment;
