
import Container from "../../components/ui/Container/Container";
import heroImage from "../../assets/Optimized images/Hero/bettafish7_result.webp";

import "./Hero.css";

function Hero() {
    return (
        <section className="hero">

            <Container>

                <div className="hero-content">

                    <div className="hero-text">

                        <span className="hero-eyebrow">
                            EXPERIENCE
                        </span>

                        <h1 className="hero-heading">
                            PRAMOD

                            <span className="hero-heading-bottom">
                                <span className="hero-aqua">AQUA</span>
                                <span className="hero-life">LIFE</span>
                            </span>
                        </h1>

                        <div className="hero-overview">

                            <h2>Discover</h2>

                            <p>
                                Discover the Beauty of Ornamental Fish
                            </p>

                        </div>

                    </div>

                    <div className="hero-image">

                        <img
                            src={heroImage}
                            alt="Beautiful ornamental Betta fish"
                            className="hero-image-img"
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                            width="1600"
                            height="1200"
                        />

                    </div>

                </div>

                <button
                    className="hero-scroll"
                    onClick={() => {
                        document.getElementById("fish")?.scrollIntoView({
                            behavior: "smooth"
                        });
                    }}
                    aria-label="Scroll down to explore our fish"
                >

                    <span className="hero-scroll-text">
                        SCROLL TO EXPLORE
                    </span>

                    <span className="hero-scroll-icon">

                        <svg
                            viewBox="0 0 24 24"
                            width="22"
                            height="22"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M12 5v14" />
                            <path d="m19 12-7 7-7-7" />
                        </svg>

                    </span>

                </button>

            </Container>

        </section>
    );
}

export default Hero;
