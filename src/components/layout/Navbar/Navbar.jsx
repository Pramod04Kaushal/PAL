
import { useEffect, useState } from "react";
import "./Navbar.css";

import Logo from "../../ui/Logo/Logo";
import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";

import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const isFishPage = location.pathname.startsWith("/fish/");

    const [activeSection, setActiveSection] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    /* ==========================================
       SCROLL DETECTION
    ========================================== */

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    /* ==========================================
       ACTIVE SECTION DETECTION
    ========================================== */

    useEffect(() => {
        // Keep Our Fish active on fish variety pages
        if (isFishPage) {
            setActiveSection("fish");
            return;
        }

        const sections = document.querySelectorAll(
            "section[id], footer[id]"
        );

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-120px 0px -55% 0px",
                threshold: 0,
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });

        return () => {
            observer.disconnect();
        };
    }, [location.pathname, isFishPage]);

    /* ==========================================
       HOME SECTION NAVIGATION
    ========================================== */

    const handleNavigation = (section) => {
        setMenuOpen(false);

        if (location.pathname !== "/") {
            // Navigate to Home page with the requested section
            navigate("/", {
                state: { scrollToSection: section },
            });

            return;
        }

        // Already on Home page
        const targetSection = document.getElementById(section);

        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }
    };

    /* ==========================================
       HANDLE NAVIGATION AFTER PAGE CHANGE
    ========================================== */

    useEffect(() => {
        const section = location.state?.scrollToSection;

        if (!section || location.pathname !== "/") return;

        // Wait for the Home page to render
        const timeout = setTimeout(() => {
            const targetSection = document.getElementById(section);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }

            navigate(location.pathname, {
                replace: true,
                state: null,
            });
        }, 100);

        return () => clearTimeout(timeout);
    }, [location.pathname, location.state, navigate]);

    /* ==========================================
       RENDER
    ========================================== */

    return (
        <header
            className={`navbar ${isScrolled ? "navbar-scrolled" : ""
                }`}
        >
            <div className="container navbar-container">

                {/* LOGO */}

                <div className="navbar-logo">
                    <Logo />
                </div>

                {/* NAVIGATION */}

                <nav
                    className={`navbar-links ${menuOpen ? "open" : ""
                        }`}
                >
                    {/* HOME */}

                    <a
                        href="/#home"
                        className={
                            activeSection === "home" && !isFishPage
                                ? "active"
                                : ""
                        }
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavigation("home");
                        }}
                    >
                        Home
                    </a>

                    {/* OUR FISH */}

                    <a
                        href="/#fish"
                        className={activeSection === "fish" ? "active" : ""}
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavigation("fish");
                        }}
                    >
                        Our Fish
                    </a>

                    {/* ABOUT US */}

                    <a
                        href="/#about"
                        className={
                            activeSection === "about" && !isFishPage
                                ? "active"
                                : ""
                        }
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavigation("about");
                        }}
                    >
                        About Us
                    </a>

                    {/* CONTACT */}

                    <a
                        href="/#contact"
                        className={
                            activeSection === "contact" && !isFishPage
                                ? "active"
                                : ""
                        }
                        onClick={(e) => {
                            e.preventDefault();
                            handleNavigation("contact");
                        }}
                    >
                        Contact
                    </a>

                </nav>

                {/* RIGHT SIDE */}

                <div className="navbar-right">

                    <ThemeToggle />

                    <button
                        className={`navbar-menu-button ${menuOpen ? "open" : ""
                            }`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                </div>

            </div>
        </header>
    );
}

export default Navbar;
