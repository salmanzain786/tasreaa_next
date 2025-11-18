import "./graphic.css";
const quoteLeft = "/images/quote-left.svg";
const quoteRight = "/images/quote-right.svg";

const GraphicTitle = ({
  title,
  subtitle,
  showSubtitle,
  useFlex,
  customClass,
  zIndex,
  maxWidth,
  align,
  titleClass,
  subtitleClass,
  quoteLeftClass,
  quoteRightClass,
}: any) => {
  const markup = { __html: title };

  return (
    <>
      {/* graphic text */}
      <div className="custom-padding ">
        <div className="container-custom">
          <div
            className={`brand-container  ${useFlex ? "flex-container" : ""} ${
              customClass || ""
            }`}
          >
            <div
              className={`brand-content responsive-max-width`}
              style={{
                zIndex: zIndex !== undefined ? zIndex : "auto",
                maxWidth: maxWidth || "600px",
                textAlign: align || "center",
              }}
            >
              {/* Quote images positioned properly */}
              <div className="quote-wrapper">
                <img
                  src={quoteLeft}
                  alt="Quote Left"
                  className={`quote-img quote-left ${quoteLeftClass || ""}`}
                />
                <div>
                  <h2
                    className={titleClass}
                    dangerouslySetInnerHTML={markup}
                  ></h2>
                  {showSubtitle && <p className={subtitleClass}>{subtitle}</p>}
                  {/* Only show if showSubtitle is true */}
                </div>
                <img
                  src={quoteRight}
                  alt="Quote Right"
                  className={`quote-img quote-right ${quoteRightClass || ""}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GraphicTitle;
