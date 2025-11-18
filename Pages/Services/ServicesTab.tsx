"use client";

import { useState, useMemo } from "react";
import EconomicDevelopment from "./Components/EconomicDevelopment";
import HumanResources from "./Components/HumanResources";
import IdentityCitizenship from "./Components/IdentityCitizenship";
import PoliceServices from "./Components/PoliceServices";
import TasheelTawjeeh from "./Components/TasheelTawjeeh";
import MunicipalTransport from "./Components/MunicipalTransport";
import JudicialServices from "./Components/JudicialServices";

// Centralized data structure with all services
const tabData = [
  {
    id: 1,
    title: "Department of Economic Development",
    tags: ["Business", "Certificates", "Licenses"],
    imgMain: "/images/aTab1.png",
    services: [
      "Issue Economic Licence - Tajer Abu Dhabi",
      "Issue Economic Licence - Industrial Leader - Companies",
      "Cancel Economic Licence - Commercial",
      "Issue Economic Licence - Mobdea",
      "Issue Economic Licence - Commercial",
      "Cancel Economic Licence - Industrial",
      "Issue Economic Licence - Dual Licence",
      "Issue a List of Economic Licences",
      "Amend Economic Licence - Commercial",
      "Issue Economic Licence - Technology Licence",
      "Issue Economic Register Certificate - Commercial",
      "Reserving Economic Name",
      "Issue Economic Licence - Branches",
      "Renewal of Economic Licence - Commercial",
      "Get Certificate of Conformity",
      "Cancel Economic Licence - Commercial",
      "Verify Economic Licence",
      "Issue Economic Licence - Industrial Leader - Individual",
      "Add a Economic Activity",
      "Renewal of Economic Licence - Industrial",
      "Issue Economic Register Certificate - Industrial",
      "Trademark protection",
      "Cancel Economic Licence - Industrial",
      "Issue Economic Licence - Instant Licence",
      "Economic Licence/Virtual",
      "Trade Name Check",
      "Issue a True Copy of Economic Licence",
      "Qualification Assessment",
      "Compare Industrial Zones",
      "Issue Vehicles Advertisements Permit",
      "Register/Modify Beneficiary",
      "Issue Economic Licence - Industrial Leader - Companies",
      "Issue Economic Register Certificate - Commercial",
      "Issue Temporary Kiosk Permit",
      "Partners Share Amendment - Amend Economic ...",
      "Issue Economic Register Certificate - Industrial",
      "Pay Economic Licence Fines - Commercial"
    ]
  },
  {
    id: 2,
    title: "Ministry of Human Resources & Emiratisation",
    tags: ["Business", "Residency"],
    imgMain: "/images/aTab2.png",
    services: [
      "Issue New Work Permit",
      "Update Establishment/MOHRE",
      "Open a New Establishment",
      "Amend Domestic Worker Contract",
      "Domestic Worker New Contract",
      "Renew Worker Residency",
      "Domestic Worker Work Contract",
      "Amend Domestic Worker Employer",
      "Cancel Worker Entry Permit",
      "Worker Sponsorship File",
      "Domestic Worker Work Permit",
      "Cancel Worker Residency",
      "Renew Domestic Worker Contract"
    ]
  },
  {
    id: 3,
    title: "Federal Authority for Identity, Citizenship",
    tags: ["Residency", "Citizenship", "Identification"],
    imgMain: "/images/aTab3.png",
    services: [
      "Open a Sponsorship File",
      "Issue Citizen's Emirates ID",
      "IssueRenew Citizen Passports",
      "Renew Citizen's Emirates ID",
      "New Family Book/by Marriage",
      "Humanitarian Case Exception",
      "Family Residency VISA/Government",
      "Family Residency VISA/Citizen",
      "Amend Residency File Status",
      "Family Residency VISA/Investor",
      "Family Residency Visa/Private",
      "Residency & EID/Investor",
      "Residency & EID/Government Employee",
      "Residency & EID/Private Employee",
      "Residency & EID/Citizen Sponsor",
      "Golden Visa Nomination",
      "Establishment Card Approval"
    ]
  },
  {
    id: 4,
    title: "Abu Dhabi Police",
    tags: ["Business", "Consulting"],
    imgMain: "/images/aTab4.png",
    services: [
      "Traffic Fines Payment",
      "Transfer Traffic Points to Driving Licence",
      "Traffic Fines Statement",
      "Payment of Vehicle Impound Period",
      "Smart Vehicle Impounding",
      "Traffic Fines Receipts List",
      "Issue a Certificate for Releasing Impounded...",
      "Issue a Traffic Fines Clearance Certificate",
      "Handover Driving Licence",
      "Traffic Accident Report",
      "Pay Ground Fees for the Period Exceeding the ...",
      "Traffic Fines History",
      "Payment Receipt Inquiry",
      "Fines' Materials Inquiry",
      "Waiver of Firearms to General Command of...",
      "Issue a New Firearms licence",
      "Transfer of Firearm ownership",
      "Vehicle Ownership Issuance",
      "Request to Renew Vehicle Licence",
      "Transfer Vehicle Ownership",
      "Transfer Vehicle File in UAE",
      "Cancel Vehicle Registration",
      "Amend Vehicle Licence Details",
      "Vehicle Number Change",
      "Issue Vehicle Insurance Refund Certificate",
      "Issue Certificate for Vehicle Within UAE",
      "Issue a Certificate for Releasing Impounded ...",
      "Issue a Replacement for a Lost Vehicle Owne...",
      "Police and Traffic Services",
      "Renew Driving Licence",
      "Traffic Profile Certificate",
      "Rent Citizens' Vehicles to Companies",
      "Open Traffic File",
      "Driving Licence Test",
      "Book Driving Test Date",
      "Reactivate Try File",
      "Issue Mobility Permit of Heavy Vehicle",
      "Issue Permit to Secure Heavy Vehicle Route",
      "Issue a Temporary Evening Work Permit"
    ]
  },
  {
    id: 5,
    title: "Tasheel & Tawjeeh",
    tags: ["Labour", "Work Permit", "Licenses"],
    imgMain: "/images/aTab5.png",
    services: [
      "Issuance of Establishment Card",
      "Issuance of Electronic Signature Cards",
      "Issuance of a Public Relations Officer Card",
      "Work Permit Quotas For Establishments",
      "Updating the Establishment File",
      "Issuance of a New License for Temporary...",
      "Renewal of Recruitment/Temporary Employ...",
      "Amendments to a Recruitment/Temporary Empl...",
      "Issuance a branch of the Recruitment Tempor...",
      "Cancellation of the Recruitment/Temporary...",
      "Issuance of a New Work Permit - Transfer Work...",
      "Cancellation of the Recruitment/Temporary E...",
      "Labor Law Orientation",
      "Public Awareness Campaigns",
      "Employer-Employee Awareness",
      "Government Liaison Services",
      "Legal Document Assistance",
      "Comprehensive Support",
      "National Cadre Management"
    ]
  },
  {
    id: 6,
    title: "Judicial Department",
    tags: ["Enforcement", "Prosecution", "Courts"],
    imgMain: "/images/aTab1.png",
    services: [
      "Power of attorney",
      "Cancel POA",
      "Signature Approval",
      "Social status, custody, and support",
      "Grants and endowments",
      "Will and appointment of a guardian",
      "Declaration of parentage",
      "Declaration of Housing",
      "Declaration of Non Objection-Personal status",
      "Declaration of Islam embracing",
      "Monthly income and ownership",
      "Loan ,Receipt of and Waiver",
      "Requesdt for a Marriage Contract",
      "Continuity of Marriage",
      "Proof of Marriage",
      "Discharge/Perform of Dowry",
      "Proof of Divorce",
      "Post Marriage Request",
      "Declaration of Divorce",
      "Sales & Relinquish Contracts",
      "Proof of Date",
      "Partnership Contracts",
      "Other Contracts",
      "Mortgage Contract",
      "Sponsorship",
      "Special Worker Contracts",
      "Duplicate Copy",
      "Executive version of a judicial document",
      "Certification outside the country"
    ]
  },
  {
    id: 7,
    title: "Department of Municipalities and Transport",
    tags: ["Municipal", "Transport", "Licenses"],
    imgMain: "/images/aTab1.png",
    services: [
      "Manage an Advertising Permit",
      "Issuing Off-Plan Sale Advertisement Permit",
      "Exhibition Stand Licence to Promote and ...",
      "Open a Company Account in Department...",
      "Add Company Signatory",
      "Activate a Company's Department of Muni...",
      "Opening an Account for Department of Muni...",
      "Add Agent Request",
      "Register Escrow Trustee Account",
      "Register an Escrow Account Agreement",
      "Tawtheeq Account Management",
      "Cancel Agent Request",
      "Transport Account Verification",
      "Cancel Guardian Request",
      "Firm Users Management",
      "Create and Manage Profile",
      "Municipal Profiles Hub",
      "Pay or Appeal for Municipal Violations",
      "Refund Insurance Deposit",
      "Refund of Fees and Amounts",
      "Register Endowment",
      "Register an Escrow Account Agreement",
      "Musataha Contract Termination",
      "Endowment Termination",
      "Register for Estidama and Other Department...",
      "Reserve a Beach Area",
      "Reserve a Garden or Park Area",
      "Request a Building Permit",
      "Issue a Site Plan",
      "Building Project Registration",
      "Occupational Safety and Health Plan Approval",
      "Building Permit Issuance",
      "Building Project or Permit Cancelation",
      "Plot Location Identification",
      "Issuing Maintenance Permit",
      "Issuing Car Shed Installation Inside the Plot",
      "Approval of New Structural Building Systems",
      "Issuing Demolition Permit",
      "Merge Plots",
      "Technical Site Inspection",
      "Amend Building Permit",
      "Issuing Preliminary Planning Approvals for ...",
      "Approval for Executive Plansl",
      "Appointing Contractor / Consultant for Supervision",
      "Site Clearance and Approval",
      "Opening a Certificate of Completion",
      "Issuing Building Work Permit",
      "Issue Vacant Plot Certificate"
    ]
  },
];

interface ServicesTabProps {
  searchQuery?: string;
}

function ServicesTab({ searchQuery = "" }: ServicesTabProps) {
  const [activeTab, setActiveTab] = useState(1);

  const filteredTabs = useMemo(() => {
    if (!searchQuery.trim()) {
      return tabData.map(tab => ({ ...tab, matchingServices: [] as string[] }));
    }
    
    const query = searchQuery.toLowerCase();
    const results = tabData.filter(tab => {
      // Check if tab title or tags match
      const titleMatch = tab.title.toLowerCase().includes(query);
      const tagMatch = tab.tags.some(tag => tag.toLowerCase().includes(query));
      
      // Check if any services match
      const matchingServices = tab.services.filter(service => 
        service.toLowerCase().includes(query)
      );
      
      // Include tab if title/tags match OR if any services match
      return titleMatch || tagMatch || matchingServices.length > 0;
    }).map(tab => {
      // Add matching services to each tab
      const matchingServices = tab.services.filter(service => 
        service.toLowerCase().includes(query)
      );
      return { ...tab, matchingServices };
    });
    
    return results;
  }, [searchQuery]);

  // Reset active tab if current tab is not in filtered results
  useMemo(() => {
    if (filteredTabs.length > 0 && !filteredTabs.find(tab => tab.id === activeTab)) {
      setActiveTab(filteredTabs[0].id);
    }
  }, [filteredTabs, activeTab]);

  // Function to render different content based on activeTab
  const renderTabContent = () => {
    const currentTab = filteredTabs.find(tab => tab.id === activeTab);
    const matchingServices = currentTab?.matchingServices || [];
    
    switch (activeTab) {
      case 1:
        return <EconomicDevelopment matchingServices={matchingServices} />;
      case 2:
        return <HumanResources matchingServices={matchingServices} />;
      case 3:
        return <IdentityCitizenship matchingServices={matchingServices} />;
      case 4:
        return <PoliceServices matchingServices={matchingServices} />;
      case 5:
        return <TasheelTawjeeh matchingServices={matchingServices} />;
      case 6:
        return <JudicialServices matchingServices={matchingServices} />;
      case 7:
        return <MunicipalTransport matchingServices={matchingServices} />;
      default:
        return <p>No content available.</p>;
    }
  };

  return (
    <div className="custom-padding mt-4 main">
      {/* Tabs Section */}
      <div className="tabs-container container-custom">
        {filteredTabs.length > 0 ? (
          <div className="tabs-scroll d-flex gap-2">
            {filteredTabs.map((tab) => (
              <div
                key={tab.id}
                className={`tab-item p-3 text-center d-flex flex-column align-items-center ${
                  activeTab === tab.id ? "active" : ""
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <div className="tabActiveImg mb-3">
                  <img src={tab.imgMain} alt="image" />
                </div>
                <h6 className="tab-title-ui">{tab.title}</h6>
                <div className="tags">
                  {tab.tags.map((tag, index) => (
                    <span key={index} className="badge bg-card-ui m-1">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-5">
            <p className="text-muted">No services found matching "{searchQuery}"</p>
          </div>
        )}
      </div>

      {/* Tab Content Section */}
      <div className="tab-content container-custom p-3 mt-3">
        {filteredTabs.length > 0 ? renderTabContent() : null}
      </div>
    </div>
  );
}

export default ServicesTab;
