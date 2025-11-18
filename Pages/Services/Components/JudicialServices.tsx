import { PlayIcon } from "@heroicons/react/16/solid";

interface JudicialServicesProps {
  matchingServices?: string[];
}

function JudicialServices({ matchingServices = [] }: JudicialServicesProps = {}) {
  return (
    <>
      <div className="tab6-ui">
        <div className="row">
          <div className="col-lg-3 mb-lg-0 mb-3">
            <div className="d-flex bg-ui h-100">
              <img src="/images/Tab-img/tab6_1.png" alt="img" />
              <div className="powerAtt">
                <h5>Power of attorney</h5>
                <ul className="text-gray-500">
                  <li className="flex items-center mb-2 greyListUi">
                    <PlayIcon className="grayIconUi" />
                    <span className={`ms-2 ${matchingServices.includes("Power of attorney") ? 'text-primary fw-bold' : ''}`}>Power of attorney</span>
                  </li>
                  <li className="flex items-center mb-2 greyListUi">
                    <PlayIcon className="grayIconUi" />
                    <span className={`ms-2 ${matchingServices.includes("Cancel POA") ? 'text-primary fw-bold' : ''}`}>Cancel POA</span>
                  </li>
                  <li className="flex items-center mb-2 greyListUi">
                    <PlayIcon className="grayIconUi" />
                    <span className={`ms-2 ${matchingServices.includes("Signature Approval") ? 'text-primary fw-bold' : ''}`}>Signature Approval</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-9">
            <div className="d-flex bg-ui h-100">
              <img src="/images/Tab-img/tab6_2.png" alt="img" />
              <div className="powerAtt">
                <h5>Personal status and civil social status declarations</h5>
                <div className="row mt-4">
                  <ul className="col-lg-4 text-gray-500">
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">
                        Social status, custody, and support
                      </span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Grants and endowments</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">
                        Will and appointment of a guardian
                      </span>
                    </li>
                  </ul>
                  <ul className="col-lg-4 text-gray-500">
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Declaration of parentage</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Declaration of Housing</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">
                        Declaration of Non Objection-Personal status
                      </span>
                    </li>
                  </ul>
                  <ul className="col-lg-4 text-gray-500">
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">
                        Declaration of Islam embracing
                      </span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Monthly income and ownership</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Loan ,Receipt of and Waiver</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">
                        Declaration of Non Objection-Personal status
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mt-3">
            <div className="d-flex bg-ui h-100">
              <img src="/images/Tab-img/tab6_3.png" alt="img" />
              <div className="powerAtt">
                <h5>Marriage and divorce</h5>
                <div className="row mt-4">
                  <ul className="col-lg-6 text-gray-500">
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">
                        Requesdt for a Marriage Contract
                      </span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Continuity of Marriage</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Proof of Marriage</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Discharge/Perform of Dowry</span>
                    </li>
                  </ul>
                  <ul className="col-lg-6 text-gray-500">
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Proof of Divorce</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Post Marriage Request</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Declaration of Divorce</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mt-3">
            <div className="d-flex bg-ui h-100">
              <img src="/images/Tab-img/tab6_4.png" alt="img" />
              <div className="powerAtt">
                <h5>Contracts</h5>
                <div className="row mt-4">
                  <ul className="col-lg-6 mb-lg-0 text-gray-500">
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Sales & Relinquish Contracts</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Proof of Date</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Partnership Contracts</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Other Contracts</span>
                    </li>
                  </ul>
                  <ul className="col-lg-6 mb-lg-0 text-gray-500">
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Mortgage Contract</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Sponsorship</span>
                    </li>
                    <li className="flex items-center mb-2 greyListUi">
                      <PlayIcon className="grayIconUi" />
                      <span className="ms-2">Special Worker Contracts</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mt-3">
            <div className="d-flex bg-ui h-100">
              <img src="/images/Tab-img/tab6_4.png" alt="img" />
              <div className="powerAtt">
                <h5>Duplicate Copy & executive version</h5>
                <ul className="text-gray-500">
                  <li className="flex items-center mb-2 greyListUi">
                    <PlayIcon className="grayIconUi" />
                    <span className="ms-2">Duplicate Copy</span>
                  </li>
                  <li className="flex items-center mb-2 greyListUi">
                    <PlayIcon className="grayIconUi" />
                    <span className="ms-2">
                      Executive version of a judicial document
                    </span>
                  </li>
                  <li className="flex items-center mb-2 greyListUi">
                    <PlayIcon className="grayIconUi" />
                    <span className="ms-2">
                      Certification outside the country
                    </span>
                  </li>
                  <li className="flex items-center mb-2 greyListUi">
                    <PlayIcon className="grayIconUi" />
                    <span className="ms-2">Other Contracts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default JudicialServices;
