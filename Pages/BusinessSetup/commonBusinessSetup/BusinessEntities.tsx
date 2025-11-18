
const BusinessEntities = () => {
  const entities = [
    ["Sole Proprietorship", "Limited Liability Company (LLC)", "Partnership"],
    ["Joint Ventures", "Local Branch (UAE)", "Foreign Branch"],
    [
      "Public Shareholding Company",
      "Foreign Representative Office",
      "Free Zone Company",
    ],
  ];

  return (
    <div className="custom-padding">
      <div className="container-custom">
        <div className="business-entities-container">
          <h2 className="entities-title">
            Business Entities Permitted in Abu Dhabi
          </h2>
          <p className="entities-description">
            When you form a business in Abu Dhabi’s Mainland, you’ll have
            several choices of business structure, including:
          </p>
          <div className="entities-box">
            {entities.map((group, index) => (
              <ul className="entities-list" key={index}>
                {group.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessEntities;
