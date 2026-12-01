
import { useState } from "react";
import "./portfolio.css";

const slides = [
  "/images/portfolio/home-01.jpg",
  "/images/portfolio/home-02.jpg",
  "/images/portfolio/home-03.jpg",
  "/images/portfolio/home-04.jpg",
  "/images/portfolio/home-05.jpg",
  "/images/portfolio/home-06.jpg",
  "/images/portfolio/home-07.jpg",
  "/images/portfolio/home-08.jpg",
  "/images/portfolio/home-09.jpg",
  "/images/portfolio/home-10.jpg",
  "/images/portfolio/home-11.jpg",
  "/images/portfolio/home-12.jpg",
  "/images/portfolio/home-13.jpg",
  "/images/portfolio/home-14.jpg",
  "/images/portfolio/home-15.jpg",
];

const categories = [
  {
    title: "PRINT",
    subtitle: "",
    image: "/images/portfolio/print.jpg",
    link: "/print",
  },
  {
    title: "OBJET",
    subtitle: "",
    image: "/images/portfolio/objet.jpg",
    link: "/objet",
  },
  {
    title: "ESPACE",
    subtitle: "",
    image: "/images/portfolio/espace.jpg",
    link: "/espace",
  },
];

export default function PortfolioGrid() {
  const [activeSlide, setActiveSlide] = useState(() =>
    Math.floor(Math.random() * slides.length)
  );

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

  const currentSlide = slides[activeSlide];

  return (
    <main className="portfolio">

      {/* HEADER */}
      <header className="portfolio-header">
        <a href="/" className="portfolio-logo">
          <span className="portfolio-name">Paul Creus</span>
          <span className="portfolio-subtitle"></span>
        </a>

        <nav className="portfolio-nav">
          <a href="/print">Print</a>
          <a href="/espace">Espace</a>
          <a href="/objet">Objet</a>
          <a href="#bio">Bio</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

{/* HERO CARROUSEL */}
<section className="portfolio-hero">

  <div className="hero-image">
    <img
      key={currentSlide}
      src={currentSlide}
      alt="Travail de Paul Creus"
      onLoad={(event) =>
        event.currentTarget.classList.add("is-loaded")
      }
    />
  </div>

        <div className="hero-overlay">

          <div className="hero-topline">
            ART VISUEL 
          </div>

          <div className="hero-controls">
            <button
              onClick={previousSlide}
              aria-label="Image précédente"
            >
              ←
            </button>

            <span>
              {String(activeSlide + 1).padStart(2, "0")}
              {" / "}
              {String(slides.length).padStart(2, "0")}
            </span>

            <button
              onClick={nextSlide}
              aria-label="Image suivante"
            >
              →
            </button>
          </div>

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="portfolio-categories" id="categories">

        {categories.map((category) => (
          <a
            href={category.link}
            className="category-card"
            key={category.title}
          >
            <img
              src={category.image}
              alt={category.title}
            />

            <div className="category-overlay">

              <span className="category-index">
                
              </span>

              <h2>{category.title}</h2>

              <p>{category.subtitle}</p>

              <span className="category-link">
              </span>

            </div>
          </a>
        ))}

      </section>

      {/* BIO */}
      <section className="portfolio-bio" id="bio">

        <div className="bio-text">
          <span className="section-label">BIO / 01</span>

          <h2>Paul Creus</h2>

          <p>
            
            Artiste visuel originaire de Strasbourg et installé à Nantes depuis 2019, je développe un travail d'exploration plastique et technologique qui s'intéresse aux différents états de la matière et du tangible, en ouvrant des espaces parallèles étranges et oniriques.
          </p>

          <p>
            Pour découvrir mon travail de soclage et de
            scénographie, ainsi que mes activités de formation
            et d'accompagnement de projets, rendez-vous sur
            mon site{" "}
            <a href="https://paulcreus.com/atelier">
              Atelier
            </a>{" "}
            ↗.
          </p>
        </div>

        <div className="bio-image">
          <img
            src="/images/portfolio/bio.jpg"
            alt="Vue d'un espace de travail ou d'exposition"
          />
        </div>

      </section>

      {/* CONTACT / FOOTER */}
      <footer className="portfolio-footer" id="contact">

        <div className="footer-contact">
          <span>Contact</span>
          <a href="mailto:creuspaul@gmail.com">
            creuspaul@gmail.com
          </a>
          <span>Nantes · France</span>
        </div>

        <div className="footer-links">
          <a
            href="https://www.instagram.com/paul.creus/"
            target="_blank"
            rel="noreferrer"
          >
            Instagram ↗
          </a>


          <a href="/atelier">
            Atelier ↗
          </a>

          <a
            href="https://projeta.fr"
            target="_blank"
            rel="noreferrer"
          >
            Atelier Projéta ↗
          </a>
        </div>

      </footer>

    </main>
  );
}
