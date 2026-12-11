
import "./FishVarietyCard.css";

// YouTube logo component
function YoutubeIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
        >
            <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
    );
}

function FishVarietyCard({ variety }) {
    return (
        <article className="fish-variety-card">

            <div className="fish-variety-image">

                <img
                    src={variety.image}
                    alt={variety.name}
                    loading="lazy"
                />

                {variety.status && (
                    <span className="fish-variety-status">
                        <span className="fish-variety-status-dot"></span>
                        {variety.status}
                    </span>
                )}

            </div>

            <div className="fish-variety-info">

                <span className="fish-variety-label">
                    FISH VARIETY
                </span>

                <h3 className="fish-variety-name">
                    {variety.name}
                </h3>

                <div className="fish-variety-footer">

                    {variety.youtubeUrl ? (
                        <a
                            href={variety.youtubeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fish-variety-view"
                            aria-label={`Watch ${variety.name} video on YouTube`}
                        >
                            <span>Watch Video</span>

                            <span className="fish-variety-arrow">
                                <YoutubeIcon />
                            </span>
                        </a>
                    ) : (
                        <div className="fish-variety-view disabled">
                            <span>Video coming soon</span>

                            <span className="fish-variety-arrow">
                                <YoutubeIcon />
                            </span>
                        </div>
                    )}

                </div>

            </div>

        </article>
    );
}

export default FishVarietyCard;
