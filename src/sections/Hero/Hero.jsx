
import Container from "../../components/ui/Container/Container";
import heroImage from "../../assets/images/Hero/bettafish7.png";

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
                        />

                    </div>

                </div>

            </Container>

        </section>
    );
}

export default Hero;
