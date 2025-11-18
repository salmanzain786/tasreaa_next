
const HereToHelp = ({ title, description, buttonText, buttonLink }: any) => {
  return (
    <div className="custom-padding">
      <div className="container-custom">
        <div className="here-box-bg">
          <div className="here-text-group">
            <div className="here-text">
              <h2>{title}</h2>
              <p>{description}</p>
            </div>
          </div>
          <div className="here-button">
            <button>
              <a href={buttonLink}>{buttonText}</a>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HereToHelp;
