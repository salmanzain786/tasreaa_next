interface IdentityCitizenshipProps {
  matchingServices?: string[];
}

const services = [
  {
    title: "Open a Sponsorship File",
    img: "/images/Tab-img/tab3_1.png"
  },
  {
    title: "Issue Citizen's Emirates ID",
    img: "/images/Tab-img/tab3_2.png"
  },
  {
    title: "IssueRenew Citizen Passports",
    img: "/images/Tab-img/tab3_3.png"
  },
  {
    title: "Renew Citizen's Emirates ID",
    img: "/images/Tab-img/tab3_4.png"
  },
  {
    title: "New Family Book/by Marriage",
    img: "/images/Tab-img/tab3_5.png"
  },
  {
    title: "Humanitarian Case Exception",
    img: "/images/Tab-img/tab3_6.png"
  },
  {
    title: "Family Residency VISA/Government",
    img: "/images/Tab-img/tab3_7.png"
  },
  {
    title: "Family Residency VISA/Citizen",
    img: "/images/Tab-img/tab3_8.png"
  },
  {
    title: "Amend Residency File Status",
    img: "/images/Tab-img/tab3_9.png"
  },
  {
    title: "Family Residency VISA/Investor",
    img: "/images/Tab-img/tab3_10.png"
  },
  {
    title: "Family Residency Visa/Private",
    img: "/images/Tab-img/tab3_11.png"
  },
  {
    title: "Residency & EID/Investor",
    img: "/images/Tab-img/tab3_12.png"
  },
  {
    title: "Residency & EID/Government Employee",
    img: "/images/Tab-img/tab3_13.png"
  },
  {
    title: "Residency & EID/Private Employee",
    img: "/images/Tab-img/tab3_14.png"
  },
  {
    title: "Residency & EID/Citizen Sponsor",
    img: "/images/Tab-img/tab3_15.png"
  },
  {
    title: "Golden Visa Nomination",
    img: "/images/Tab-img/tab3_16.png"
  },
  {
    title: "Establishment Card Approval",
    img: "/images/Tab-img/tab3_17.png"
  }
];

function IdentityCitizenship({ matchingServices = [] }: IdentityCitizenshipProps = {}) {
  return (
    <>
      <div className="container-fluid mt-4">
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
      </div>
    </>
  );
}

export default IdentityCitizenship;
