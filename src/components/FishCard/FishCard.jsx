
import { Link } from "react-router-dom";
import "./FishCard.css";

function FishCard({ fish, index = 0 }) {
    return (
        <Link
            to={`/fish/${fish.slug}`}
            className="fish-card"
            aria-label={`View ${fish.name} varieties`}
            data-aos="fade-up"
            data-aos-duration="800"
            data-aos-delay={index * 150}
        >

            <div className="fish-image">

                <img
                    src={fish.image}
                    alt={fish.name}
                    loading="lazy"
                />

                <div className="fish-overlay">

                    <div className="fish-info">

                        <div className="fish-title-row">

                            <h3 className="fish-name">
                                {fish.name}
                            </h3>

                            <span className="fish-arrow-button">
                                <svg
                                    viewBox="0 0 24 24"
                                    width="19"
                                    height="19"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M5 12h14" />
                                    <path d="m12 5 7 7-7 7" />
                                </svg>
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </Link>
    );
}

export default FishCard;
