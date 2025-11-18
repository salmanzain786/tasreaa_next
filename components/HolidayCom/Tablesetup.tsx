import "./table.css";
const Tablesetup = () => {
  const steps = [
    { number: "01", text: "What Is a Holding Company?" },
    { number: "02", text: "Benefits of Holding Company in the UAE" },
    { number: "03", text: "Varieties of Setting up Holding a Company in UAE" },
    { number: "04", text: "Prerequisites for Holding Companies in UAE" },
    { number: "05", text: "How to register a Holding Company in UAE" },
    { number: "06", text: "Purposes of a Holding Company in UAE" },
    { number: "07", text: "Operational Mechanism of Holding Companies in UAE" },
    { number: "08", text: "Startup Expenses for Establishing Holding Company in Dubai" }
  ];

  return (
    <div>
      <div className="holiday-license-container">
        <div className="table-container">
          {steps.slice(0, 3).map((table, index) => (
            <div className="table-box" key={index}>
              <div className="table-number" data-number={table.number}>
                {table.number}
              </div>
              <p className="table-text">{table.text}</p>
            </div>
          ))}

          <div className="table-box black-box"></div>

          {steps.slice(3).map((table, index) => (
            <div className="table-box" key={index + 3}>
              <div className="table-number" data-number={table.number}>
                {table.number}
              </div>
              <p className="table-text">{table.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tablesetup;
