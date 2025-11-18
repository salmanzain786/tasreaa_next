const GraphicService = ({ title, description }:any) => {
  return (
    <div className="height h-100">
      <div className="graphiccard h-100">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default GraphicService;
