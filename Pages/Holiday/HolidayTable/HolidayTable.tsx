import "./style.css";

import Tablesetup from "../../../components/HolidayCom/Tablesetup";
// import Tablesetup from "../../../components/HolidayCom/Tablesetup";

const HolidayTable = () => {
  return (
    <div>
      <div className="hol-ui">
        <div className="holiday-container">
          <div className="container-custom">
            <div className="row">
              <div className="col-lg-7">
                <div className="tabletext">
                  <h2 className="border-title">Table of Contents</h2>
                </div>
              </div>
            </div>

            {/* holiday component */}

            <Tablesetup />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HolidayTable;
