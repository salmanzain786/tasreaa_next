// import React from "react";

const img = "/images/Document-Icon.png";

// const RequiredDocuments = () => {
//   return (

//     <div className="custom-padding">
//       <div className="container-custom">
//         <section className="required-documents-container">
//           <h2 className="section-title">
//             Required Documents and Steps to Obtain Your Business License
//           </h2>

//           <div className="documents-box">
//             <p className="section-description">
//               Abu Dhabi has designed the business licensing process to be simple
//               and straightforward. Here is the process for securing your license
//               and the documents you’ll need to have ready:
//             </p>
//             <div className="documents-content">
//               <div className="documents-header">
//                 <img
//                   src="../../../../public/images/Document-Icon.png"
//                   alt="Document Icon"
//                   className="document-icon"
//                 />
//                 <h3>Required Documents</h3>
//               </div>
//               <ul className="documents-list">
//                 <li>Passport Copy of the Shareholder</li>
//                 <li>Proof Of Address of the Shareholders</li>
//                 <li>6 Months Bank Statements of the Shareholders</li>
//                 <li>Personal Profile of the Shareholders</li>
//                 <li>3 Proposed Companies Name</li>
//               </ul>
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// };
const RequiredDocuments = ({
  title = "Required Documents and Steps to Obtain Your Business License",
  description = "Abu Dhabi has designed the business licensing process to be simple and straightforward. Here is the process for securing your license and the documents you’ll need to have ready:",
  documents = [
    "Passport Copy of the Shareholder",
    "Proof Of Address of the Shareholders",
    "6 Months Bank Statements of the Shareholders",
    "Personal Profile of the Shareholders",
    "3 Proposed Companies Name",
  ],
  maxWidth = "600px", // Default max-width
}) => {
  return (
    <div className="custom-padding">
      <div className="container-custom">
        <section className="required-documents-container">
          <h2 className="section-title">{title}</h2>
          <div className="documents-box">
            <p className="section-description">{description}</p>
            <div className="documents-content" style={{ maxWidth }}>
              <div className="documents-header">
                <img src={img} alt="Document Icon" className="document-icon" />
                <h3>Required Documents</h3>
              </div>
              <ul className="documents-list">
                {documents.map((doc, index) => (
                  <li key={index}>{doc}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default RequiredDocuments;
