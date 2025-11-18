import "./whyLicence.css";

const Licence = ({ title, description }:any) => {
  return (
    <div>
      <div className="licencecard">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default Licence;
