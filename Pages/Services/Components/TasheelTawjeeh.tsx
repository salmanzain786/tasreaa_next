interface TasheelTawjeehProps {
  matchingServices?: string[];
}

const services = [
  {
    title: "Issuance of Establishment Card",
    img: "/images/Tab-img/tab5_1.png"
  },
  {
    title: "Issuance of Electronic Signature Cards",
    img: "/images/Tab-img/tab5_2.png"
  },
  {
    title: "Issuance of a Public Relations Officer Card",
    img: "/images/Tab-img/tab5_3.png"
  },
  {
    title: "Work Permit Quotas For Establishments",
    img: "/images/Tab-img/tab5_4.png"
  },
  {
    title: "Updating the Establishment File",
    img: "/images/Tab-img/tab5_5.png"
  },
  {
    title: "Issuance of a New License for Temporary...",
    img: "/images/Tab-img/tab5_6.png"
  },
  {
    title: "Renewal of Recruitment/Temporary Employ...",
    img: "/images/Tab-img/tab5_7.png"
  },
  {
    title: "Amendments to a Recruitment/Temporary Empl...",
    img: "/images/Tab-img/tab5_8.png"
  },
  {
    title: "Issuance a branch of the Recruitment Tempor...",
    img: "/images/Tab-img/tab5_9.png"
  },
  {
    title: "Cancellation of the Recruitment/Temporary...",
    img: "/images/Tab-img/tab5_10.png"
  },
  {
    title: "Issuance of a New Work Permit - Transfer Work...",
    img: "/images/Tab-img/tab5_11.png"
  },
  {
    title: "Cancellation of the Recruitment/Temporary E...",
    img: "/images/Tab-img/tab5_12.png"
  }
];

const tab5 = [
  {
    title: "Labor Law Orientation",
    description:
      "Receive specialized guidance and orientation on UAE labor laws to ensure compliance and smooth business operations."
  },
  {
    title: "Public Awareness Campaigns",
    description:
      "Benefit from informative campaigns and publications to raise awareness of UAE labour laws and societal norms."
  },
  {
    title: "Employer-Employee Awareness",
    description:
      "Enhance understanding of labour laws and regulations among employers and employees, fostering transparent and harmonious work relationships."
  },
  {
    title: "Government Liaison Services",
    description:
      "Serve as a vital link between the Ministry of Human Resources & Emiratisation and employers and employees, facilitating the transmission of essential knowledge and information."
  },
  {
    title: "Legal Document Assistance",
    description:
      "Access support for creating legally sound work contracts, obtaining permits, and managing certificates, ensuring compliance with legal requirements."
  },
  {
    title: "Government Liaison Services",
    description:
      "Serve as a vital link between the Ministry of Human Resources & Emiratisation and employers and employees, facilitating the transmission of essential knowledge and information."
  },
  {
    title: "Comprehensive Support",
    description:
      "Receive assistance in various areas, including work permit issuance, contract creation, and legal documentation, ensuring uninterrupted business operations."
  },
  {
    title: "National Cadre Management",
    description:
      "Operate and manage Tawjeeh centres that employ local talent and contribute to national workforce development and empowerment."
  }
];

function TasheelTawjeeh({ matchingServices = [] }: TasheelTawjeehProps = {}) {
  return (
    <>
      <div className="container-fluid mt-4">
        <h4 className="tabHead5">Tasheel</h4>
        <div className="row g-3">
          {services.map((service, index) => {
            const isMatching = matchingServices.includes(service.title);
            
            return (
              <div key={index} className="col-lg-4 col-md-6 col-12">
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

        <h4 className="tabHead5 mt-5">Tawjeeh</h4>
        <div className="row">
          <div className="col-lg-8">
            <div className="row">
              {tab5.map((tab, i) => {
                const isMatching = matchingServices.includes(tab.title);
                
                return (
                  <div className="col-lg-6" key={i}>
                    <div className={`bg-white bg-card-tab5 mt-3 ${isMatching ? 'border border-primary shadow-sm' : ''}`}>
                      <h4 className={`${isMatching ? 'text-primary fw-bold' : ''}`}>{tab.title}</h4>
                      <p>{tab.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="col-lg-4 position-relative mt-lg-0 mt-4">
            <img
              src="/images/Tab-img/tab5_right.png"
              className="w-100 h-100 tab5_rightImg"
              alt="Image"
            />
            <button type="button" className="btnBook">
              Book a class Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default TasheelTawjeeh;
