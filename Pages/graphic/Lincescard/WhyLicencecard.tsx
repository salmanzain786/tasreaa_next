import Licence from "../../../components/graphic/WHYchoose/Licence";

type CardData = {
    title: string;
    description: string;
};

type WhyLicencecardProps = {
    cardData: CardData[];
    LeftTitle?: React.ReactNode;
};

const WhyLicencecard: React.FC<WhyLicencecardProps> = ({ 
    cardData, 
    LeftTitle = (
        <>
            Why<br />Licence
        </>
    ) 
}) => {
    // Calculate responsive column size based on number of cards
    const getColumnSize = (totalCards: number) => {
        if (totalCards <= 2) return "col-md-6";
        if (totalCards === 3) return "col-md-4";
        if (totalCards === 4) return "col-md-3";
        if (totalCards <= 6) return "col-md-4";
        if (totalCards <= 8) return "col-md-3";
        return "col-md-2"; // For 9+ cards
    };

    const columnClass = getColumnSize(cardData.length);

    return (
        <div className="container-custom my-5">
            <div className="benefits-section">
                <div className="row g-3 gx-lg-4">
                    <div className="col-12 col-md-2 text-white">
                        <div className="fw-bold fs-1 lh-1 mb-0">
                            {LeftTitle}
                        </div>
                    </div>
                    <div className="col-12 col-md-10">
                        <div className="row g-3 gx-lg-4">
                            {cardData.map((card, idx) => (
                                <div className={`${columnClass} col-12`} key={idx}>
                                    <div className="benefit-box">
                                        <Licence
                                            title={card.title}
                                            description={card.description}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhyLicencecard;
