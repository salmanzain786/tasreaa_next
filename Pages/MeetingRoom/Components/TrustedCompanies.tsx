const companies = "/images/companies.png";
const TrustedCompanies = () => {
    return (
        <section className="TrustedCompanies-section py-5">
            <div className="container text-lg-start">
                <div className="row mb-4">
                    <h2 className="fw-bold">Trusted by the world’s largest companies.</h2>
                </div>

                <div className="row justify-content-center">
                    <div className="col-auto">
                        <img
                            className="img-fluid"
                            src={companies}
                            alt="Trusted Company Logo"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustedCompanies;
