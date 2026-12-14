
import { Link } from "react-router-dom";
import "./Footer.css";

import {
    Phone,
    Mail,
    MapPin,
    Clock3,
} from "lucide-react";

import {
    FaFacebookF,
    FaYoutube,
    FaWhatsapp,
} from "react-icons/fa";

function Footer() {
    return (
        <footer className="footer" id="contact">

            {/* MAIN FOOTER */}
            <div className="footer-main">

                <div className="container footer-container">

                    {/* COLUMN 1 - BRAND */}
                    <div className="footer-brand">

                        <Link to="/" className="footer-logo">
                            <span className="footer-logo-main">
                                PAL
                            </span>

                            <span className="footer-logo-sub">
                                FISH FARM
                            </span>
                        </Link>

                        <p className="footer-description">
                            Premium freshwater fish farm in Sri Lanka.
                            Healthy fish, natural environment and
                            quality you can trust.
                        </p>

                        {/* SOCIAL MEDIA */}
                        <div className="footer-socials">

                            <a
                                href="https://www.facebook.com/profile.php?id=61556134812388"
                                className="footer-social"
                                aria-label="Facebook"
                                data-label="Facebook"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaFacebookF size={18} />
                            </a>

                            <a
                                href="https://www.youtube.com/@PAL-AquaLife"
                                className="footer-social"
                                aria-label="YouTube"
                                data-label="YouTube"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaYoutube size={18} />
                            </a>

                            <a
                                href="https://wa.me/94760769334"
                                className="footer-social"
                                aria-label="WhatsApp"
                                data-label="WhatsApp"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <FaWhatsapp size={18} />
                            </a>

                        </div>

                    </div>


                    {/* COLUMN 2 - CONTACT INFO */}
                    <div className="footer-column footer-contact">

                        <h3>Contact Info</h3>

                        {/* PHONE */}
                        <div className="footer-contact-item">

                            <div className="footer-contact-icon">
                                <Phone size={18} />
                            </div>

                            <div>
                                <span>Call Us</span>

                                <a href="tel:+94760769334">
                                    +94 76 032 9334
                                </a>
                            </div>

                        </div>


                        {/* EMAIL */}
                        <div className="footer-contact-item">

                            <div className="footer-contact-icon">
                                <Mail size={18} />
                            </div>

                            <div>
                                <span>Email Us</span>

                                <a href="mailto:contact.palservice@gmail.com">
                                    contact.palservice@gmail.com
                                </a>
                            </div>

                        </div>

                    </div>


                    {/* COLUMN 3 - VISIT US */}
                    <div className="footer-column footer-visit">

                        <h3>Visit Us</h3>

                        {/* GOOGLE MAPS */}
                        <div className="footer-contact-item">

                            <div className="footer-contact-icon">
                                <MapPin size={18} />
                            </div>

                            <div>
                                <span>Our Location</span>

                                <a
                                    href="https://maps.app.goo.gl/ztNsXC4seWsqoeeF8"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Negombo, Sri Lanka
                                </a>
                            </div>

                        </div>


                        {/* WORKING HOURS */}
                        <div className="footer-contact-item">

                            <div className="footer-contact-icon">
                                <Clock3 size={18} />
                            </div>

                            <div>
                                <span>Working Hours</span>

                                <p>
                                    Mon - Sat : 8:00 AM - 6:00 PM
                                </p>
                            </div>

                        </div>


                    </div>

                </div>

            </div>


            {/* BOTTOM BAR */}
            <div className="footer-bottom">

                <div className="container footer-bottom-container">

                    <p>
                        © 2026 PAL Fish Farm. All Rights Reserved.
                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;
