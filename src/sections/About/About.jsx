
import "./About.css";
import Container from "../../components/ui/Container/Container";
import { ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";

// ==========================================
// OPTIMIZED FARM IMAGES (WEBP)
// ==========================================

const farmImages = Object.entries(
    import.meta.glob(
        "../../assets/Optimized images/Farm/*_result.webp",
        {
            eager: true,
            query: "?url",
            import: "default",
        }
    )
)
    .sort(([a], [b]) =>
        a.localeCompare(b, undefined, {
            numeric: true,
            sensitivity: "base",
        })
    )
    .map(([, image]) => image);


// ==========================================
// ABOUT COMPONENT
// ==========================================

function About() {

    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [nextImageIndex, setNextImageIndex] = useState(null);
    const [isTransitioning, setIsTransitioning] = useState(false);


    // ======================================
    // FARM IMAGE SLIDESHOW
    // Load next image only when required
    // ======================================

    useEffect(() => {

        if (farmImages.length <= 1 || isTransitioning) return;

        const interval = setInterval(() => {

            const nextIndex =
                (currentImageIndex + 1) % farmImages.length;

            const nextImage = new Image();

            const handleLoad = () => {
                setNextImageIndex(nextIndex);
                setIsTransitioning(true);
            };

            const handleError = () => {
                console.error(
                    "Failed to load farm image:",
                    farmImages[nextIndex]
                );
            };

            nextImage.onload = handleLoad;
            nextImage.onerror = handleError;
            nextImage.decoding = "async";
            nextImage.src = farmImages[nextIndex];

            // Handle images already available in browser cache
            if (nextImage.complete && nextImage.naturalWidth > 0) {
                handleLoad();
            }

        }, 8000);

        return () => clearInterval(interval);

    }, [currentImageIndex, isTransitioning]);


    // ======================================
    // CROSSFADE TRANSITION
    // ======================================

    useEffect(() => {

        if (!isTransitioning || nextImageIndex === null) return;

        const timeout = setTimeout(() => {

            setCurrentImageIndex(nextImageIndex);
            setNextImageIndex(null);
            setIsTransitioning(false);

        }, 500);

        return () => clearTimeout(timeout);

    }, [isTransitioning, nextImageIndex]);


    // ======================================
    // RENDER
    // ======================================

    return (

        <section className="about">

            <Container>

                <div className="about-content">


                    {/* ==================================
                        FARM IMAGE SLIDESHOW
                    ================================== */}

                    <div className="about-image">

                        {farmImages.length > 0 ? (

                            <>

                                {/* Current image */}

                                <img
                                    src={farmImages[currentImageIndex]}
                                    alt="PAL Fish Farm breeding facilities"
                                    className={`about-farm-photo ${isTransitioning
                                            ? "fade-out"
                                            : "visible"
                                        }`}
                                    loading="lazy"
                                    decoding="async"
                                />


                                {/* Next image */}

                                {nextImageIndex !== null && (

                                    <img
                                        src={farmImages[nextImageIndex]}
                                        alt="PAL Fish Farm breeding facilities"
                                        className="about-farm-photo fade-in"
                                        loading="eager"
                                        decoding="async"
                                    />

                                )}

                            </>

                        ) : (

                            <div className="about-image-placeholder">
                                Farm images unavailable
                            </div>

                        )}

                    </div>


                    {/* ==================================
                        ABOUT CONTENT
                    ================================== */}

                    <div className="about-text">


                        <h2 className="about-title">
                            About <span>Us</span>
                        </h2>


                        <p className="about-description">

                            PAL (Pramod Aqua Life) Fish Farm was established in 2000,
                            bringing over 25 years of experience in ornamental fish
                            breeding and farming.

                        </p>


                        <p className="about-description">

                            We specialize in premium Guppies and Mollies, focusing on
                            vibrant colours, healthy fish and exceptional quality.
                            Serving local and international markets, we proudly
                            supply ornamental fish to destinations including Japan
                            and the United States.

                        </p>


                        {/* ==================================
                            BUSINESS STATISTICS
                        ================================== */}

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


                        {/* ==================================
                            SOCIAL MEDIA
                        ================================== */}

                        <div className="about-social">

                            <div className="about-social-heading">
                                <h3>Connect With Us</h3>
                            </div>


                            <div className="about-social-links">


                                {/* YOUTUBE */}

                                <a
                                    href="https://www.youtube.com/@PAL-AquaLife"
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


                                {/* FACEBOOK */}

                                <a
                                    href="https://www.facebook.com/profile.php?id=61556134812388"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="about-social-link facebook"
                                    aria-label="Visit PAL Fish Farm on Facebook"
                                >

                                    <span className="facebook-mark">
                                        f
                                    </span>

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
