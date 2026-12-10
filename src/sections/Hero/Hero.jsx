import Container from "../../components/ui/Container/Container";
import Button from "../../components/ui/Button/Button";
import heroImage from "../../assets/images/Farm/bettafish7.png";

import "./Hero.css";

function Hero() {
    return (
        <section className="hero">

            <Container>

                <div className="hero-content">

                    <div className="hero-text">

                        <span className="hero-badge">
                            PAL | Pramod Aqua Life
                        </span>

                        <h1>
                            Quality Fish
                            <br />
                            Raised with Care
                        </h1>

                        <p>
                            Explore our collection of healthy Guppy, Betta, Molly and aquarium fish, carefully bred and raised at PAL Fish Farm in Sri Lanka.
                        </p>

                        <div className="hero-buttons">

                            <Button variant="primary">
                                Explore Fish
                            </Button>

                            <Button variant="secondary">
                                Contact Us
                            </Button>

                        </div>

                    </div>

                    <div className="hero-image">
                        <img
                            src={heroImage}
                            alt="PAL Fish Farm facilities"
                            className="hero-image-img"
                        />
                    </div>

                </div>

            </Container>

        </section>
    );
}

export default Hero;