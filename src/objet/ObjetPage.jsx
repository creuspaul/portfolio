
import { useState } from "react";
import { objetProjects } from "./objetData";
import "./objet.css";

const slides = objetProjects.flatMap((project) =>
  project.images.map((image) => ({
    image,
    project,
  }))
);

export default function ObjetPage() {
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
    <main className="objet-page">
      <header className="objet-header">
        <a href="/" className="objet-logo">
          Paul Creus
        </a>
        <span>OBJET</span>
      </header>

      <section className="objet-gallery">
        <div
  className="objet-image-container"
  key={currentSlide.image}
>
  <img
    src={currentSlide.image}
    alt={project.title}
    className="objet-image"
    onLoad={(event) => {
      event.currentTarget.classList.add("is-loaded");
      event.currentTarget.parentElement?.classList.add("is-loaded");
    }}
    onError={() => {
      console.error("Image impossible à charger :", currentSlide.image);
    }}
  />
</div>

        <div className="objet-controls">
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

        <div className="objet-caption">
          <h2>{project.title}</h2>

          <div className="objet-details">
            {project.year && <span>{project.year}</span>}
            {project.technique && <span>{project.technique}</span>}
            {project.support && <span>{project.support}</span>}
            {project.dimensions && <span>{project.dimensions}</span>}
          </div>
        </div>
      </section>

      <footer className="objet-footer">
        <a href="/">Retour à l'accueil ↗</a>
        <a href="mailto:creuspaul@gmail.com">Contact ↗</a>
      </footer>
    </main>
  );
}
