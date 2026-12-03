import Head from "next/head";
import { Terminal } from "@/components/terminal/Terminal";
import { siteConfig, socials } from "@/data/config";
import { projects } from "@/data/projects";

export default function HomePage() {
  return (
    <>
      <Head>
        <title>{`${siteConfig.name}, CS at UW-Madison`}</title>
        <meta name="description" content={siteConfig.description} />
      </Head>

      <a className="skip" href="#cmd">
        Skip to the prompt
      </a>
      <Terminal />

      <noscript>
        <div className="screen-in">
          <p>This site is a terminal and needs JavaScript. Here are the essentials.</p>
          <ul>
            {projects.map((p) => (
              <li key={p.id}>
                <a className="link" href={p.github}>{p.title}</a>: {p.description}
              </li>
            ))}
          </ul>
          <ul>
            {socials.map((s) => (
              <li key={s.name}>
                <a className="link" href={s.url}>{s.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </noscript>
    </>
  );
}
