import React from "react";

function Services() {
    return (
        <section id="services">
            <h2>At Your Service</h2>
            <hr className="services-hr" data-aos="fade-right" />
            <div className="sr">
                <div className="sr1" data-aos="zoom-in-right">
                    <i className="fa-regular fa-gem"></i>
                    <h3>Sturdy Themes</h3>
                    <p>Our themes are updated regularly to keep them bug free!</p>
                </div>
                <div className="sr1" data-aos="zoom-in-right">
                    <i className="fa-solid fa-laptop-code"></i>
                    <h3>Up to Date</h3>
                    <p>All dependencies are kept current to keep things fresh.</p>
                </div>
                <div className="sr1" data-aos="zoom-in-left">
                    <i className="fa-solid fa-globe"></i>
                    <h3>Ready to Publish</h3>
                    <p>You can use this design as is, or you can make changes!</p>
                </div>
                <div className="sr1" data-aos="zoom-in-left">
                    <i className="fa-solid fa-heart"></i>
                    <h3>Made with Love</h3>
                    <p>Is it really open source if it's not made with love?</p>
                </div>
            </div>
        </section>
    );
}
export default Services;