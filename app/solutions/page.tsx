import type { Metadata } from "next";
import { enquiryEmail, services } from "../company";
import { Icon } from "../icons";
import { Reveal } from "../motion";
import { Arrow, PageIntro } from "../site-ui";

export const metadata: Metadata = {
  title: "Our solutions",
  description: "Explore Rafiki Capital’s personal finance, business and micro-enterprise loans, community savings, and financial planning services.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageIntro
        title="Our financial solutions"
        description="Explore financing and savings support for personal needs, growing businesses and communities working toward shared goals."
        image={{ src: "/rafiki-solutions.webp", alt: "Hands holding a banknote above a clear savings container" }}
        dark
      />
      <section className="section detail-section" aria-label="Products and services">
        <div className="shell">
          <nav className="jump-nav" aria-label="Jump to a financial solution">
            <ul>
              {services.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}
            </ul>
          </nav>
          <div className="detail-list">
            {services.map(({ id, icon, title, description, detail }) => (
              <Reveal as="article" className="detail-row" key={id} id={id}>
                <div className="detail-heading">
                  <span className="icon-tile"><Icon name={icon} /></span>
                  <h2>{title}</h2>
                </div>
                <div className="detail-copy">
                  <p>{description}</p>
                  <p>{detail}</p>
                  <a className="text-link" href={enquiryEmail(title)} aria-label={`Email us about ${title.toLowerCase()}`}>
                    Enquire by email <Arrow diagonal />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
