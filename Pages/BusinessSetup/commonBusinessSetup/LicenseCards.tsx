// import React from "react";
const commercialIcon = "/images/commercial.png";
const industrialIcon = "/images/industrial-img.png";
const professionalIcon = "/images/pr.png";

const LicenseCards = () => {
  const licenses = [
    {
      id: 1,
      title: "Commercial License",
      image: commercialIcon,
      description:
        "This license is for businesses engaged in trading activities, such as buying and selling goods. It allows companies to import, export, distribute, and store goods within Abu Dhabi Mainland.",
    },
    {
      id: 2,
      title: "Industrial License",
      image: industrialIcon,
      description:
        "Businesses involved in manufacturing, processing, or industrial activities require an industrial license in Abu Dhabi Mainland. This license permits companies to set up factories, production facilities, and warehouses for manufacturing goods.",
    },
    {
      id: 3,
      title: "Professional License",
      image: professionalIcon,
      description:
        "Doctors, lawyers, engineers, consultants, and accountants need a professional license to practice their respective professions in Abu Dhabi Mainland. This license ensures that individuals meet the necessary qualifications and adhere to professional standards set by regulatory bodies.",
    },
  ];

  return (
    // <div className="container container-custom">
    <div className="custom-padding mt-4">
      <div className="container-custom">
        <h2 className="license-heading">
          Business Licenses Available in Abu Dhabi
        </h2>
        <div className="row">
          {licenses.map((license) => (
            <div key={license.id} className="col-lg-4 col-md-6 col-12 mb-4">
              <div className="card license-card text-center">
                <div className="license-card-bg"></div>
                <div className="card-body p-0">
                  <div className="d-flex align-items-center image-parant">
                    <img
                      src={license.image}
                      alt={license.title}
                      className="license-image mb-3"
                    />
                    <h5 className="card-title license-title">
                      {license.title}
                    </h5>
                  </div>
                  <p className="card-text license-description">
                    {license.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LicenseCards;
