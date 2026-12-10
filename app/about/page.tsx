import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { principles, values } from "../company";
import { Icon } from "../icons";
import { Reveal } from "../motion";
import { Arrow, PageIntro } from "../site-ui";

export const metadata: Metadata = {
  title: "About us",
  description: "Learn about Rafiki Capital’s mission, vision and approach to inclusive microfinance.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        title="About Rafiki Capital"
        description="Rafiki means “friend” in Swahili. That spirit of partnership guides our work as a microfinance institution. We help individuals, civil servants and small to medium enterprises meet immediate needs and make lasting financial progress."
        image={{ src: "/rafiki-about.webp", alt: "Two colleagues reviewing documents together in an office" }}
      />
      <section className="section" aria-label="Vision and mission">
        <div className="shell purpose-grid">
          <Reveal className="purpose-image" from="left">
            <Image src="/rafiki-team.webp" alt="A team meeting around a table during a presentation" fill sizes="(max-width: 760px) 92vw, 46vw" />
          </Reveal>
          <Reveal as="article" className="purpose-card" from="right">
            <span className="icon-tile"><Icon name="compass" /></span>
            <h2>Our vision</h2>
            <p>To help lead the way in inclusive finance, drive sustainable economic growth and make financial freedom accessible to all.</p>
            <p>We want individuals to secure their futures, civil servants to plan with confidence, and businesses to grow with lasting impact. We work toward that vision by expanding access to finance and supporting enterprise across communities.</p>
          </Reveal>
          <Reveal as="article" className="purpose-card" from="right" delay={0.1}>
            <span className="icon-tile"><Icon name="target" /></span>
            <h2>Our mission</h2>
            <p>To provide accessible, innovative and personalised financial solutions that help individuals and businesses achieve economic independence.</p>
            <p>Whether you’re stabilising household finances, planning for the future or expanding a business, we tailor our support to your goals. We work to reduce barriers to finance so you can act on opportunities with confidence.</p>
          </Reveal>
        </div>
      </section>

      <section className="section principles-section" aria-labelledby="values-heading">
        <div className="shell values-layout">
          <Reveal from="left">
            <h2 id="values-heading">Our values</h2>
            <dl className="definition-list">
              {values.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
            </dl>
          </Reveal>
          <Reveal from="right" delay={0.08}>
            <h2>How we work</h2>
            <dl className="definition-list">
              {principles.map(({ title, detail }) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
            </dl>
            <Link className="text-link" href="/who-we-serve">Who we serve <Arrow /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
