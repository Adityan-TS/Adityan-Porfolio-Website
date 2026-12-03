"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import inputShot from "@/hybridnet-input.png";
import enhancedShot from "@/hybridnet-enhanced.png";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const [active, setActive] = useState(0);
  const current = featured[active];
  const shot = current?.screenshots?.[0];

  return (
    <section id="projects" className="section section--l">
      <div className="container">
        <div className="head">
          <h2>Four repos, opened up.</h2>
          <p className="lead">Built and deployed applications, research models and tools. Each row opens its repository.</p>
        </div>

        <figure className="diff">
          <div className="diff-head">
            <span>--- a/robot_input.png</span>
            <span>+++ b/enhanced.png</span>
          </div>
          <div className="diff-shots">
            <figure>
              <Image src={inputShot} alt="A dark, low-light street photo of a parked car, as the robot camera sees it" fill sizes="(min-width: 60rem) 45vw, 50vw" style={{ objectFit: "cover" }} />
            </figure>
            <figure>
              <Image src={enhancedShot} alt="The same photo after HybridEnhancementNet, the car and street clearly visible" fill sizes="(min-width: 60rem) 45vw, 50vw" style={{ objectFit: "cover" }} />
            </figure>
          </div>
          <ol className="diff-lines" aria-label="What HybridEnhancementNet changes">
            <li className="del"><span className="mark" aria-hidden="true">-</span><span>robotic vision lost in low light</span></li>
            <li className="add"><span className="mark" aria-hidden="true">+</span><span>Zero-DCE and CIDNet, combined in one network</span></li>
            <li className="add"><span className="mark" aria-hidden="true">+</span><span>PSNR 27.46 dB and SSIM 0.956 on the LOL dataset</span></li>
          </ol>
          <figcaption className="diff-foot">
            <span>HybridEnhancementNet, Cambridge Centre for International Research</span>
            <a className="link" href="https://github.com/Adityan-TS/HybridEnhancementNet" target="_blank" rel="noopener noreferrer">
              Read the code
            </a>
          </figcaption>
        </figure>

        <div className="index">
          <ol className="index-list" aria-label="Projects">
            {featured.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                active={index === active}
                onActivate={setActive}
              />
            ))}
          </ol>
          <figure className="preview" aria-live="polite">
            <div className="preview-frame" data-kind="product">
              <div className="preview-inner">
              {shot ? (
                <Image
                  key={current.id}
                  src={shot}
                  alt={`${current.title} screenshot`}
                  fill
                  sizes="(min-width: 60rem) 36vw, 90vw"
                  priority={active === 0}
                  style={{ objectFit: "contain" }}
                />
              ) : null}
              </div>
            </div>
            <figcaption>{current?.title}, {current?.typeLabel ?? "Mobile App"}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
