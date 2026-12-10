import Image from "next/image";
import Link from "next/link";
import { email, phones } from "./company";
import { Reveal } from "./motion";

const mainLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About us" },
  { href: "/solutions", label: "Our solutions" },
] as const;

function Brand() {
  return (
    <Link className="brand" href="/" aria-label="Rafiki Capital home">
      <Image src="/rafiki-lion.png" alt="" width={48} height={48} unoptimized />
      <Image src="/rafiki-wordmark.png" alt="" width={105} height={28} unoptimized />
    </Link>
  );
}

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className={diagonal ? "arrow arrow-diagonal" : "arrow"} />;
}

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header" id="home">
        <div className="shell header-inner">
          <Brand />
          <nav className="main-nav" aria-label="Main navigation">
            {mainLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
          </nav>
          <Link className="button button-outline" href="/contact">Get in touch <Arrow diagonal /></Link>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Microfinance and practical guidance for individuals, civil servants and growing businesses.</p>
          </div>
          <nav className="footer-nav" aria-labelledby="footer-nav-heading">
            <h2 id="footer-nav-heading">Explore Rafiki</h2>
            <ul>
              {mainLinks.map(({ href, label }) => <li key={href}><Link href={href}>{label}</Link></li>)}
              <li><Link href="/who-we-serve">Who we serve</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <section className="footer-contact" aria-labelledby="footer-contact-heading">
            <h2 id="footer-contact-heading">Contact us</h2>
            <ul>
              <li><a href={`mailto:${email}`}>{email} <Arrow diagonal /></a></li>
              {phones.map(({ href, label }) => <li key={href}><a href={href}>{label} <Arrow diagonal /></a></li>)}
            </ul>
          </section>
        </div>
        <div className="footer-bottom">
          <p>© Rafiki Capital</p>
          <a className="text-link" href="#home">Back to top <span className="back-arrow"><Arrow /></span></a>
        </div>
      </div>
    </footer>
  );
}

export function PageIntro({ title, description, image, dark = false }: {
  title: string;
  description: string;
  image: { src: string; alt: string };
  dark?: boolean;
}) {
  return (
    <section className={`page-intro${dark ? " page-intro-dark" : ""}`} aria-labelledby="page-heading">
      <div className="shell page-intro-inner">
        <Reveal from="left">
          <h1 id="page-heading">{title}</h1>
          <p>{description}</p>
        </Reveal>
        <Reveal className="page-intro-image" from="right">
          <Image src={image.src} alt={image.alt} fill preload sizes="(max-width: 760px) 92vw, (max-width: 1260px) 46vw, 560px" />
        </Reveal>
      </div>
    </section>
  );
}
