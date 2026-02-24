import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function Hero() {
    useEffect(() => {
        AOS.init({ duration: 1000 });
    }, []);
    return (
        <header id="hero">
            <div className="overlay" data-aos="fade-up">
                <h1>Hi, I'm Arwaj Khan 👋</h1>
                <p>
                    I Build Fast, Responsive & User-Friendly Web Experiences That Make an Impact.
                </p>
                <p className="para" data-aos="fade-right">
                    Design. <span style={{ color: "#ff5722", fontSize: "33px" }}
                    >Develop.</span> Deploy.
                </p>
            </div>
        </header>
    );
}

export default Hero;