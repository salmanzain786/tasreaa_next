interface HumanResourcesProps {
  matchingServices?: string[];
}

const services = [
  {
    title: "Issue New Work Permit",
    img: "/images/Tab-img/tab2_1.png"
  },
  {
    title: "Update Establishment/MOHRE",
    img: "/images/Tab-img/tab2_2.png"
  },
  {
    title: "Open a New Establishment",
    img: "/images/Tab-img/tab2_3.png"
  },
  {
    title: "Amend Domestic Worker Contract",
    img: "/images/Tab-img/tab2_4.png"
  },
  {
    title: "Domestic Worker New Contract",
    img: "/images/Tab-img/tab2_5.png"
  },
  {
    title: "Renew Worker Residency",
    img: "/images/Tab-img/tab2_6.png"
  },
  {
    title: "Domestic Worker Work Contract",
    img: "/images/Tab-img/tab2_7.png"
  },
  {
    title: "Amend Domestic Worker Employer",
    img: "/images/Tab-img/tab2_8.png"
  },
  {
    title: "Cancel Worker Entry Permit",
    img: "/images/Tab-img/tab2_9.png"
  },
  {
    title: "Worker Sponsorship File",
    img: "/images/Tab-img/tab2_10.png"
  },
  {
    title: "Domestic Worker Work Permit",
    img: "/images/Tab-img/tab2_11.png"
  },
  {
    title: "Cancel Worker Residency",
    img: "/images/Tab-img/tab2_12.png"
  },
  {
    title: "Renew Domestic Worker Contract",
    img: "/images/Tab-img/tab2_13.png"
  }
];
function HumanResources({ matchingServices = [] }: HumanResourcesProps = {}) {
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

export default HumanResources;
