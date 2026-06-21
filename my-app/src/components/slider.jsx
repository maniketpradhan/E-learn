import { useState, useEffect } from "react";
import "./slider.css";

import img1 from "../assets/course1.jpg";
import img2 from "../assets/course2.jpg";
import img3 from "../assets/course3.jpg";

export default function Slider() {
  const slides = [
    { img: img1, title: "Java Course" },
    { img: img2, title: "Web Development Course" },
    { img: img3, title: "Data Science Course" }
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="slider">
      <div
        className="slides"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((item, i) => (
          <div className="slide" key={i}>
            <img src={item.img} alt={item.title} />
            <h2>{item.title}</h2>
          </div>
        ))}
      </div>

      <button className="prev" onClick={prevSlide}>❮</button>
      <button className="next" onClick={nextSlide}>❯</button>
    </div>
  );
}