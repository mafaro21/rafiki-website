import type { Metadata } from "next";
import Link from "next/link";
import { email, phones } from "../company";
import { Icon } from "../icons";
import { Reveal } from "../motion";
import { Arrow } from "../site-ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rafiki Capital by email or phone to discuss microfinance and financial planning.",
};

export default function ContactPage() {
  return (
    <section className="contact-page" aria-labelledby="contact-heading">
      <div className="shell contact-page-inner">
        <Reveal className="contact-page-intro" from="left">
          <h1 id="contact-heading">Contact Rafiki Capital</h1>
          <p>Whether you’re planning your next personal step, looking for stability as a civil servant, or growing a business, get in touch to discuss how we can help.</p>
          <Link className="text-link" href="/solutions">Explore our solutions <Arrow /></Link>
        </Reveal>
        <Reveal className="contact-options" from="right">
          <div>
            <h2><Icon name="mail" /> Email us</h2>
            <a href={`mailto:${email}`}>{email} <Arrow diagonal /></a>
          </div>
          <div>
            <h2><Icon name="phone" /> Call us</h2>
            <ul>
              {phones.map(({ href, label }) => <li key={href}><a href={href}>{label} <Arrow diagonal /></a></li>)}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
