import { GlyphPicture } from "@/components/GlyphPicture";
import { mriRows } from "@/data/glyphs";

const glyphText =
  "NeuroMedic deep learning system for brain tumor prediction using CT and MRI data achieving 96% accuracy CNN medical imaging pipeline Dyne Research Abu Dhabi ";

export function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-text">
          <h1>
            Adityan Thirumani Srinivasan
          </h1>
          <p className="lead">
            Turning ideas into AI research, browser tools and apps at UW-Madison.
          </p>
          <div className="actions">
            <a
              className="btn btn--primary"
              href="https://github.com/Adityan-TS"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open my GitHub
            </a>
            <a className="btn" href="#projects">
              View projects
            </a>
          </div>
        </div>
        <figure className="hero-art">
          <GlyphPicture
            rows={mriRows}
            text={glyphText}
            label="A sagittal MRI of a human head from the NeuroMedic test set, drawn in green characters"
          />
          <figcaption>
            A NeuroMedic test scan, printed in the words of its own project notes. Move across it.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
