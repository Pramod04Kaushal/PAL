
import "./FishCard.css";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function FishCard({ fish }) {

    const isAvailable = fish.status?.toLowerCase() === "available";

    return (
        <article className="fish-card">

            <div className="fish-image">

                <img
                    src={fish.image}
                    alt={fish.name}
                    loading="lazy"
                />

                {fish.status && (
                    <span
                        className={`fish-status ${isAvailable ? "available" : "unavailable"
                            }`}
                    >
                        <span className="fish-status-dot"></span>
                        {fish.status}
                    </span>
                )}

            </div>

            <div className="fish-info">

                <span className="fish-category">
                    {fish.category}
                </span>

                <h3 className="fish-name">
                    {fish.name}
                </h3>

                <p className="fish-description">
                    {fish.description}
                </p>

                <Link
                    to={`/fish/${fish.slug}`}
                    className="fish-button"
                >
                    View Varieties

                    <ArrowRight
                        size={18}
                        className="fish-arrow"
                    />
                </Link>

            </div>

        </article>
    );
}

export default FishCard;
