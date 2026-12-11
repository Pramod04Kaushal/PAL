
import "./About.css";
import Container from "../../components/ui/Container/Container";

import { ArrowUpRight } from "lucide-react";

import farmImage from "../../assets/images/Farm/1.jpg";

function About() {
    return (
        <section className="about">
            <Container>

                <div className="about-content">

                    {/* FARM IMAGE */}
                    <div className="about-image">

                        <img
                            src={farmImage}
                            alt="PAL Fish Farm breeding facilities"
                            className="about-farm-photo"
                            loading="lazy"
                        />

                    </div>


                    {/* ABOUT CONTENT */}
                    <div className="about-text">

                        <span className="about-eyebrow">
                            OUR STORY
                        </span>

                        <h2 className="about-title">
                            Passion for Ornamental Fish
                            <span> Since 2000.</span>
                        </h2>

                        <p className="about-description">
                            PAL | Pramod Aqua Life Fish Farm was
                            established in 2000, building years of
                            experience in ornamental fish breeding
                            and farming.
                        </p>

                        <p className="about-description">
                            We specialise in premium Guppies and
                            Mollies, focusing on vibrant colours,
                            healthy fish and exceptional quality.
                            Serving local and international markets,
                            we proudly export ornamental fish to
                            destinations including Japan and the
                            United States.
                        </p>


                        {/* BUSINESS STATISTICS */}
                        <div className="about-stats">

                            <div className="about-stat">
                                <h3>2000</h3>
                                <span>Established</span>
                            </div>

                            <div className="about-stat">
                                <h3>25+</h3>
                                <span>Years of Experience</span>
                            </div>

                            <div className="about-stat">
                                <h3>Global</h3>
                                <span>Export Markets</span>
                            </div>

                        </div>


                        {/* SOCIAL MEDIA */}
                        <div className="about-social">

                            <div className="about-social-heading">
                                <h3>Connect With Us</h3>


                            </div>


                            <div className="about-social-links">

                                {/* YouTube */}
                                <a
                                    href="https://www.youtube.com/@YOUR_CHANNEL"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="about-social-link youtube"
                                    aria-label="Visit PAL Fish Farm on YouTube"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        width="21"
                                        height="21"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fill="#FF0000"
                                            d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8Z"
                                        />
                                        <path
                                            fill="#FFFFFF"
                                            d="m9.6 15.6 6.3-3.6-6.3-3.6v7.2Z"
                                        />
                                    </svg>

                                    <span>YouTube</span>

                                    <ArrowUpRight size={16} />
                                </a>


                                {/* Facebook */}
                                <a
                                    href="https://www.facebook.com/YOUR_PAGE"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="about-social-link facebook"
                                    aria-label="Visit PAL Fish Farm on Facebook"
                                >
                                    <span className="facebook-mark">f</span>

                                    <span>Facebook</span>

                                    <ArrowUpRight size={16} />
                                </a>

                            </div>


                        </div>

                    </div>

                </div>

            </Container>
        </section>
    );
}

export default About;
