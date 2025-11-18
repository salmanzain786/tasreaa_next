import "./herehelp.css";

const HereToHelp = ({ title, description, buttonText }: any) => {
  return (
    <>
      <div className="container mt-5">
        <div className="row help-banner  rounded-5 p-4 p-lg-5">
          <div className="col-md-6">

            <h3 className="cta-heading">{title}</h3>
            <p className="fs-4 mb-0 text-white">{description}</p>

          </div>
          <div className="col-md-6 d-flex justify-content-end align-items-end">
            <a href="{buttonLink}" className="btn btn-light btn-lg px-4 py-3 fw-semibold rounded-pill shadow-sm">{buttonText}</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default HereToHelp;
