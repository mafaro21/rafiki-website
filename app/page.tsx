import Image from "next/image";
import Link from "next/link";
import { clients, services } from "./company";
import HeroVisual from "./hero-visual";
import { Icon } from "./icons";
import { Reveal } from "./motion";
import { Arrow } from "./site-ui";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="shell hero-inner">
          <Reveal className="hero-copy" from="left">
            <h1 id="hero-heading">Your success,<br /><em>our purpose.</em></h1>
            <p>Personalised finance and practical guidance for individuals, civil servants and growing businesses.</p>
            <div className="hero-actions">
              <Link className="button hero-cta" href="/solutions">Explore our solutions <Arrow /></Link>
              <Link className="text-link" href="/about">About Rafiki</Link>
            </div>
          </Reveal>
          <HeroVisual>
            <Image src="/rafiki-lion.png" alt="" width={237} height={237} preload unoptimized />
          </HeroVisual>
        </div>
      </section>

      <section className="audience" aria-labelledby="audience-heading">
        <div className="shell audience-inner">
          <h2 id="audience-heading"><Link href="/who-we-serve">Who we serve</Link></h2>
          <ul>
            {clients.map(({ id, icon, label }) => (
              <li key={id}><Link href={`/who-we-serve#${id}`}><Icon name={icon} />{label}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section solutions" id="solutions" aria-labelledby="solutions-heading">
        <div className="shell">
          <Reveal className="solutions-intro">
            <h2 id="solutions-heading">Finance for your next step.</h2>
            <p className="section-description">Find a financial solution for your household, your business or your community.</p>
          </Reveal>
          <ul className="service-grid">
            {services.map((service, index) => (
              <Reveal as="li" className="service-card" key={service.id} delay={(index % 3) * 0.075}>
                <Link className="service-card-link" href={`/solutions#${service.id}`}>
                  <span className="icon-tile"><Icon name={service.icon} /></span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Arrow diagonal />
                </Link>
              </Reveal>
            ))}
            <Reveal as="li" className="service-card service-photo" delay={0.15}>
              <Link href="/who-we-serve">
                <Image src="/rafiki-community.webp" alt="" fill sizes="(max-width: 430px) 90vw, (max-width: 760px) 45vw, 370px" />
                <h3>Who we serve <Arrow diagonal /></h3>
              </Link>
            </Reveal>
          </ul>
        </div>
      </section>

      <section className="section about" id="about" aria-labelledby="about-heading">
        <div className="shell about-inner">
          <Reveal className="about-image" from="left">
            <Image
              src="/rafiki-about.webp"
              alt="Two colleagues reviewing documents together in an office"
              fill
              sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1260px) 46vw, 550px"
            />
          </Reveal>
          <Reveal className="about-copy" from="right">
            <h2 id="about-heading">A financial partner for the long term.</h2>
            <p className="section-description">
              Rafiki means &ldquo;friend&rdquo; in Swahili. That spirit of partnership shapes how we work with our clients.
            </p>
            <p className="section-description">
              We’re a microfinance institution that provides capital and practical guidance to help people meet immediate needs and plan for the future.
            </p>
            <Link className="text-link" href="/about">More about Rafiki <Arrow /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
