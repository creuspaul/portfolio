
import { useState } from "react";
import { espaceProjects } from "./espaceData";
import "./espace.css";

const slides = espaceProjects.flatMap((project) =>
  project.images.map((image) => ({
    image,
    project,
  }))
);

export default function EspacePage() {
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
    <main className="espace-page">
      <header className="espace-header">
        <a href="/" className="espace-logo">
          Paul Creus
        </a>
        <span>ESPACE</span>
      </header>

      <section className="espace-gallery">
       <div
  className="espace-image-container"
  key={currentSlide.image}
>
  <img
    src={currentSlide.image}
    alt={project.title}
    className="espace-image"
    onLoad={(event) => {
      event.currentTarget.classList.add("is-loaded");
      event.currentTarget.parentElement?.classList.add("is-loaded");
    }}
    onError={() => {
      console.error("Image impossible à charger :", currentSlide.image);
    }}
  />
</div>

        <div className="espace-controls">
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

        <div className="espace-caption">
          <h2>{project.title}</h2>

          <div className="espace-details">
            {project.year && <span>{project.year}</span>}
            {project.technique && <span>{project.technique}</span>}
            {project.support && <span>{project.support}</span>}
            {project.dimensions && <span>{project.dimensions}</span>}
          </div>
        </div>
      </section>

      <footer className="espace-footer">
        <a href="/">Retour à l'accueil ↗</a>
        <a href="mailto:creuspaul@gmail.com">Contact ↗</a>
      </footer>
    </main>
  );
}
