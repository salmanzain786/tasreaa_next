import "../graphic.css";

const Graphictext = ({ title, description } :any ) => {
  return (
    <div>
      <div className="container-graphic ">
        <div className="container-custom">
          <div className="graphic-content">
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Graphictext;
