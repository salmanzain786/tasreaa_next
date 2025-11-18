interface MunicipalTransportProps {
  matchingServices?: string[];
}

const services = [
  {
    title: "Manage an Advertising Permit",
    img: "/images/Tab-img/tab7_1.png"
  },
  {
    title: "Issuing Off-Plan Sale Advertisement Permit",
    img: "/images/Tab-img/tab7_2.png"
  },
  {
    title: "Exhibition Stand Licence to Promote and ...",
    img: "/images/Tab-img/tab7_3.png"
  },
  {
    title: "Open a Company Account in Department...",
    img: "/images/Tab-img/tab7_4.png"
  },
  {
    title: "Add Company Signatory",
    img: "/images/Tab-img/tab7_5.png"
  },
  {
    title: "Activate a Company's Department of Muni...",
    img: "/images/Tab-img/tab7_6.png"
  },
  {
    title: "Opening an Account for Department of Muni...",
    img: "/images/Tab-img/tab7_7.png"
  },
  {
    title: "Add Agent Request",
    img: "/images/Tab-img/tab7_8.png"
  },
  {
    title: "Register Escrow Trustee Account",
    img: "/images/Tab-img/tab7_9.png"
  },
  {
    title: "Register an Escrow Account Agreement",
    img: "/images/Tab-img/tab7_10.png"
  },
  {
    title: "Tawtheeq Account Management",
    img: "/images/Tab-img/tab7_11.png"
  },
  {
    title: "Cancel Agent Request",
    img: "/images/Tab-img/tab7_12.png"
  },
  {
    title: "Transport Account Verification",
    img: "/images/Tab-img/tab7_13.png"
  },
  {
    title: "Cancel Guardian Request",
    img: "/images/Tab-img/tab7_14.png"
  },
  {
    title: "Firm Users Management",
    img: "/images/Tab-img/tab7_15.png"
  },
  {
    title: "Create and Manage Profile",
    img: "/images/Tab-img/tab7_16.png"
  },
  {
    title: "Municipal Profiles Hub",
    img: "/images/Tab-img/tab7_17.png"
  },
  {
    title: "Pay or Appeal for Municipal Violations",
    img: "/images/Tab-img/tab7_18.png"
  },
  {
    title: "Refund Insurance Deposit",
    img: "/images/Tab-img/tab7_19.png"
  },
  {
    title: "Refund of Fees and Amounts",
    img: "/images/Tab-img/tab7_20.png"
  },
  {
    title: "Register Endowment",
    img: "/images/Tab-img/tab7_21.png"
  },
  {
    title: "Register an Escrow Account Agreement",
    img: "/images/Tab-img/tab7_22.png"
  },
  {
    title: "Musataha Contract Termination",
    img: "/images/Tab-img/tab7_23.png"
  },
  {
    title: "Endowment Termination",
    img: "/images/Tab-img/tab7_24.png"
  },
  {
    title: "Register for Estidama and Other Department...",
    img: "/images/Tab-img/tab7_25.png"
  },
  {
    title: "Reserve a Beach Area",
    img: "/images/Tab-img/tab7_26.png"
  },
  {
    title: "Reserve a Garden or Park Area",
    img: "/images/Tab-img/tab7_27.png"
  },
  {
    title: "Request a Building Permit",
    img: "/images/Tab-img/tab7_28.png"
  },
  {
    title: "Issue a Site Plan",
    img: "/images/Tab-img/tab7_29.png"
  },
  {
    title: "Building Project Registration",
    img: "/images/Tab-img/tab7_30.png"
  },
  {
    title: "Occupational Safety and Health Plan Approval",
    img: "/images/Tab-img/tab7_31.png"
  },
  {
    title: "Building Permit Issuance",
    img: "/images/Tab-img/tab7_32.png"
  },
  {
    title: "Building Project or Permit Cancelation",
    img: "/images/Tab-img/tab7_33.png"
  },
  {
    title: "Plot Location Identification",
    img: "/images/Tab-img/tab7_34.png"
  },
  {
    title: "Issuing Maintenance Permit",
    img: "/images/Tab-img/tab7_35.png"
  },
  {
    title: "Issuing Car Shed Installation Inside the Plot",
    img: "/images/Tab-img/tab7_36.png"
  },
  {
    title: "Approval of New Structural Building Systems",
    img: "/images/Tab-img/tab7_37.png"
  },
  {
    title: "Issuing Demolition Permit",
    img: "/images/Tab-img/tab7_38.png"
  },
  {
    title: "Merge Plots",
    img: "/images/Tab-img/tab7_39.png"
  },
  {
    title: "Technical Site Inspection",
    img: "/images/Tab-img/tab7_40.png"
  },
  {
    title: "Amend Building Permit",
    img: "/images/Tab-img/tab7_41.png"
  },
  {
    title: "Issuing Preliminary Planning Approvals for ...",
    img: "/images/Tab-img/tab7_42.png"
  },
  {
    title: "Approval for Executive Plansl",
    img: "/images/Tab-img/tab7_43.png"
  },
  {
    title: "Appointing Contractor / Consultant for Supervision",
    img: "/images/Tab-img/tab7_44.png"
  },
  {
    title: "Site Clearance and Approval",
    img: "/images/Tab-img/tab7_45.png"
  },
  {
    title: "Opening a Certificate of Completion",
    img: "/images/Tab-img/tab7_46.png"
  },
  {
    title: "Issuing Building Work Permit",
    img: "/images/Tab-img/tab7_47.png"
  },
  {
    title: "Issue Vacant Plot Certificate",
    img: "/images/Tab-img/tab7_48.png"
  }
];

function MunicipalTransport({ matchingServices = [] }: MunicipalTransportProps = {}) {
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

export default MunicipalTransport;
