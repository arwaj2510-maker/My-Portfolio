import { useState } from "react";


const images = [
    "https://picsum.photos/id/1015/600/400",
    "https://picsum.photos/id/1016/600/400",
    "https://picsum.photos/id/1018/600/400",
    "https://picsum.photos/id/1020/600/400",
];

function Gallery() {
    const [currentIndex, setCurrentIndex] = useState(null);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? images.length - 1 : prev - 1
        );
    };

    return (
        <div className="gallery-section" data-aos="zoom-in-left">
            <h2>Image Gallery</h2>
            <hr className="gallery-hr" data-aos="fade-left" />

            <div className="gallery-grid">
                {images.map((img, index) => (
                    <img
                        key={index}
                        src={img}
                        alt="gallery"
                        onClick={() => setCurrentIndex(index)}
                    />
                ))}
            </div>

            {currentIndex !== null && (
                <div className="modal">
                    <span className="close" onClick={() => setCurrentIndex(null)}>
                        &times;
                    </span>

                    <button className="prev" onClick={prevSlide}>❮</button>

                    <img
                        className="modal-img"
                        src={images[currentIndex]}
                        alt="slider"
                    />

                    <button className="next" onClick={nextSlide}>❯</button>
                </div>
            )}
        </div>
    );
}

export default Gallery;