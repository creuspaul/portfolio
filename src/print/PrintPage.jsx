
import { useState } from "react";
import { printProjects } from "./PrintData";
import "./print.css";

const slides = printProjects.flatMap((project) =>
  project.images.map((image) => ({
    image,
    project,
  }))
);

export default function PrintPage() {
  const [activeSlide, setActiveSlide] = useState(0);

  const currentSlide = slides[activeSlide];
  const project = currentSlide.project;

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % slides.length
    );
  };

  return (
    <main className="print-page">
      <header className="print-header">
        <a href="/" className="print-logo">
          Paul Creus
        </a>
        <span>PRINT</span>
      </header>

      <section className="print-gallery">

        
<div className="print-image-container">
  <img
    key={currentSlide.image}
    src={currentSlide.image}
    alt={project.title}
    className="print-image"
    onLoad={(event) => {
      event.currentTarget.classList.add("is-loaded");
      event.currentTarget.parentElement?.classList.add("is-loaded");
    }}
    onError={() => {
      console.error("Image impossible à charger :", currentSlide.image);
    }}
  />
</div>


        <div className="print-controls">
          <button
            onClick={previousSlide}
            aria-label="Image précédente"
          >
            ←
          </button>

          <span>
            {activeSlide + 1} / {slides.length}
          </span>

          <button
            onClick={nextSlide}
            aria-label="Image suivante"
          >
            →
          </button>
        </div>

        <div className="print-caption">
          <h2>{project.title}</h2>

          <div className="print-details">
            {project.year && <span>{project.year}</span>}
            {project.technique && <span>{project.technique}</span>}
            {project.support && <span>{project.support}</span>}
            {project.dimensions && <span>{project.dimensions}</span>}
          </div>
        </div>
      </section>

      <footer className="print-footer">
        <a href="/">Retour à l'accueil ↗</a>
        <a href="mailto:creuspaul@gmail.com">Contact ↗</a>
      </footer>
    </main>
  );
}
