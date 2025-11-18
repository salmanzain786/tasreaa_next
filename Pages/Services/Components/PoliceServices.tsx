interface PoliceServicesProps {
  matchingServices?: string[];
}

const services = [
  {
    title: "Traffic Fines Payment",
    img: "/images/Tab-img/tab4_1.png"
  },
  {
    title: "Transfer Traffic Points to Driving Licence",
    img: "/images/Tab-img/tab4_2.png"
  },
  {
    title: "Traffic Fines Statement",
    img: "/images/Tab-img/tab4_3.png"
  },
  {
    title: "Payment of Vehicle Impound Period",
    img: "/images/Tab-img/tab4_4.png"
  },
  {
    title: "Smart Vehicle Impounding",
    img: "/images/Tab-img/tab4_5.png"
  },
  {
    title: "Traffic Fines Receipts List",
    img: "/images/Tab-img/tab4_6.png"
  },
  {
    title: "Issue a Certificate for Releasing Impounded...",
    img: "/images/Tab-img/tab4_7.png"
  },
  {
    title: "Issue a Traffic Fines Clearance Certificate",
    img: "/images/Tab-img/tab4_8.png"
  },
  {
    title: "Handover Driving Licence",
    img: "/images/Tab-img/tab4_9.png"
  },
  {
    title: "Traffic Accident Report",
    img: "/images/Tab-img/tab4_10.png"
  },
  {
    title: "Pay Ground Fees for the Period Exceeding the ...",
    img: "/images/Tab-img/tab4_11.png"
  },
  {
    title: "Traffic Fines History",
    img: "/images/Tab-img/tab4_12.png"
  },
  {
    title: "Payment Receipt Inquiry",
    img: "/images/Tab-img/tab4_13.png"
  },
  {
    title: "Fines' Materials Inquiry",
    img: "/images/Tab-img/tab4_14.png"
  },
  {
    title: "Waiver of Firearms to General Command of...",
    img: "/images/Tab-img/tab4_15.png"
  },
  {
    title: "Issue a New Firearms licence",
    img: "/images/Tab-img/tab4_16.png"
  },
  {
    title: "Transfer of Firearm ownership",
    img: "/images/Tab-img/tab4_17.png"
  },
  {
    title: "Vehicle Ownership Issuance",
    img: "/images/Tab-img/tab4_18.png"
  },
  {
    title: "Request to Renew Vehicle Licence",
    img: "/images/Tab-img/tab4_19.png"
  },
  {
    title: "Transfer Vehicle Ownership",
    img: "/images/Tab-img/tab4_20.png"
  },
  {
    title: "Transfer Vehicle File in UAE",
    img: "/images/Tab-img/tab4_21.png"
  },
  {
    title: "Cancel Vehicle Registration",
    img: "/images/Tab-img/tab4_22.png"
  },
  {
    title: "Amend Vehicle Licence Details",
    img: "/images/Tab-img/tab4_23.png"
  },
  {
    title: "Vehicle Number Change",
    img: "/images/Tab-img/tab4_24.png"
  },
  {
    title: "Issue Vehicle Insurance Refund Certificate",
    img: "/images/Tab-img/tab4_25.png"
  },
  {
    title: "Issue Certificate for Vehicle Within UAE",
    img: "/images/Tab-img/tab4_26.png"
  },
  {
    title: "Issue a Certificate for Releasing Impounded ...",
    img: "/images/Tab-img/tab4_27.png"
  },
  {
    title: "Issue a Replacement for a Lost Vehicle Owne...",
    img: "/images/Tab-img/tab4_28.png"
  },
  {
    title: "Police and Traffic Services",
    img: "/images/Tab-img/tab4_29.png"
  },
  {
    title: "Renew Driving Licence",
    img: "/images/Tab-img/tab4_30.png"
  },
  {
    title: "Traffic Profile Certificate",
    img: "/images/Tab-img/tab4_31.png"
  },
  {
    title: "Rent Citizens' Vehicles to Companies",
    img: "/images/Tab-img/tab4_32.png"
  },
  {
    title: "Open Traffic File",
    img: "/images/Tab-img/tab4_33.png"
  },
  {
    title: "Driving Licence Test",
    img: "/images/Tab-img/tab4_34.png"
  },
  {
    title: "Book Driving Test Date",
    img: "/images/Tab-img/tab4_35.png"
  },
  {
    title: "Reactivate Try File",
    img: "/images/Tab-img/tab4_36.png"
  },
  {
    title: "Issue Mobility Permit of Heavy Vehicle",
    img: "/images/Tab-img/tab4_37.png"
  },
  {
    title: "Issue Permit to Secure Heavy Vehicle Route",
    img: "/images/Tab-img/tab4_38.png"
  },
  {
    title: "Issue a Temporary Evening Work Permit",
    img: "/images/Tab-img/tab4_39.png"
  }
];

function PoliceServices({ matchingServices = [] }: PoliceServicesProps = {}) {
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

export default PoliceServices;
