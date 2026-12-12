
import { useEffect, useState } from "react";
import "./Navbar.css";

import Logo from "../../ui/Logo/Logo";
import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";

function Navbar() {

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

    }, []);


    /* ==========================================
       CONTACT NAVIGATION
    ========================================== */

    const handleContactClick = (e) => {

        e.preventDefault();

        setMenuOpen(false);
        setActiveSection("contact");

        const contactSection = document.getElementById("contact");

        if (contactSection) {

            contactSection.scrollIntoView({
                behavior: "smooth",
            });

        } else {

            window.scrollTo({
                top: document.documentElement.scrollHeight,
                behavior: "smooth",
            });

        }

    };


    /* ==========================================
       RENDER
    ========================================== */

    return (

        <header
            className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}
        >

            <div className="container navbar-container">

                {/* LOGO */}

                <div className="navbar-logo">
                    <Logo />
                </div>


                {/* NAVIGATION */}

                <nav className={`navbar-links ${menuOpen ? "open" : ""}`}>

                    <a
                        href="#home"
                        className={activeSection === "home" ? "active" : ""}
                        onClick={() => setMenuOpen(false)}
                    >
                        Home
                    </a>

                    <a
                        href="#fish"
                        className={activeSection === "fish" ? "active" : ""}
                        onClick={() => setMenuOpen(false)}
                    >
                        Our Fish
                    </a>

                    <a
                        href="#about"
                        className={activeSection === "about" ? "active" : ""}
                        onClick={() => setMenuOpen(false)}
                    >
                        About Us
                    </a>

                    <a
                        href="#contact"
                        className={activeSection === "contact" ? "active" : ""}
                        onClick={handleContactClick}
                    >
                        Contact
                    </a>

                </nav>


                {/* RIGHT SIDE */}

                <div className="navbar-right">

                    <ThemeToggle />

                    <button
                        className={`navbar-menu-button ${menuOpen ? "open" : ""}`}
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
