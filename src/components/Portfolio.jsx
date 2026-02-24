import React from "react";
import s1 from "../assets/images/s1.png";
import s2 from "../assets/images/s2.png";
import s3 from "../assets/images/s3.png";
import s4 from "../assets/images/s4.png";

function Portfolio() {
    return (
        <section id="portfolio" data-aos="fade-up">
            <h2>My Portfolio</h2>
            <hr className="portfolio-hr" data-aos="fade-right" />
            <p>
                Here are some of my recent projects. I have worked on a variety of web applications, ranging from small business websites to large-scale web platforms.
            </p>
            <div className="projects-links">


                <div>
                    <a href="https://clothif-y-47i2.vercel.app/">
                        <img src={s2} alt="Clothif Y" className="portfolio-image" data-aos="fade-left" />
                    </a>
                </div>
                <div>
                    <a href="https://travel-x-mu.vercel.app/">
                        <img src={s3} alt="Travel X" className="portfolio-image" data-aos="fade-down" />
                    </a>
                </div>
                <div>
                    <a href="https://school-project-9pr6.vercel.app/">
                        <img src={s4} alt="School Project" className="portfolio-image" data-aos="fade-down" />
                    </a>
                </div>
                <div>
                    <a href="https://netcoder-tech.vercel.app/">
                        <img src={s1} alt="Netcoder Tech" className="portfolio-image" data-aos="fade-right" />
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Portfolio;