import { useEffect, useState } from "react";
// import "./Navbar.css";

function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 80) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
            <div className="logo">Arwaj Khan .</div>

            {/* Hamburger */}
            <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? "✖" : "☰"}
            </div>

            <div className={`links ${menuOpen ? "active" : ""}`}>
                <a href="#hero" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
                <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
                <a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a>
                <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            </div>
        </nav>
    );
}

export default Navbar;