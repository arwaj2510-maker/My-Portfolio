// import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Left Section */}
                <div className="footer-about">
                    <h2>Arwaj Khan .</h2>
                    <p>
                        Passionate Web Developer building modern, responsive and
                        user-friendly web applications.
                    </p>
                </div>

                {/* Quick Links */}
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <a href="#hero">Home</a>
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#portfolio">Portfolio</a>
                    <a href="#contact">Contact</a>
                </div>

                {/* Social Links */}
                <div className="footer-social">
                    <h3>Follow Me</h3>
                    <a href="https://github.com/arwaj2510-maker">GitHub</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">Instagram</a>
                    <a href="#">Twitter</a>
                </div>
            </div>

            {/* Bottom Section */}
            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Arwaj Khan. All Rights Reserved.</p>
            </div>
        </footer>
    );
}

export default Footer;