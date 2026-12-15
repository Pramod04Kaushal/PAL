import { useTheme } from "../../../context/ThemeContext";

import logoLight from "../../../assets/Optimized images/logo/logo-light_result.webp";
import logoDark from "../../../assets/Optimized images/logo/logo-dark_result.webp";

import "./Logo.css";

function Logo({ size = "medium" }) {

    const { theme } = useTheme();

    const logo = theme === "dark"
        ? logoLight
        : logoDark;

    return (
        <img
            src={logo}
            alt="PAL Fish Farm"
            className={`logo logo-${size}`}
        />
    );
}

export default Logo;
