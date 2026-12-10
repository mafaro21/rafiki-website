import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { clients } from "../company";
import { Icon } from "../icons";
import { Reveal } from "../motion";
import { Arrow, PageIntro } from "../site-ui";

export const metadata: Metadata = {
  title: "Who we serve",
  description: "See how Rafiki Capital supports individuals, civil servants, and small and medium enterprises.",
};

export default function ClientsPage() {
  return (
    <>
      <PageIntro
        title="Who we serve"
        description="People come to Rafiki with different goals. We work with individuals, civil servants and small to medium enterprises to find finance and practical guidance that fit their circumstances."
        image={{ src: "/rafiki-clients.webp", alt: "Two women talking at a table with a laptop" }}
      />
      <section className="section detail-section" aria-label="Our clients">
        <div className="shell">
          <nav className="jump-nav" aria-label="Jump to a client group">
            <ul>
              {clients.map(({ id, label }) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}
            </ul>
          </nav>
          <div className="client-grid">
            {clients.map(({ id, icon, image, label, title, description, solutions }, index) => (
              <Reveal as="article" className="client-card" id={id} key={id} delay={index * 0.085}>
                <div className="client-card-image">
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 92vw, (max-width: 1260px) 30vw, 390px" />
                </div>
                <div className="client-card-copy">
                  <span className="icon-tile"><Icon name={icon} /></span>
                  <h2>{label}</h2>
                  <p className="client-title">{title}</p>
                  <p>{description}</p>
                  <ul aria-label={`Solutions for ${label.toLowerCase()}`}>
                    {solutions.map((solution) => (
                      <li key={solution.id}>
                        <Link className="text-link" href={`/solutions#${solution.id}`}>{solution.title} <Arrow /></Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
