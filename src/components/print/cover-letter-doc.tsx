/* eslint-disable @next/next/no-img-element -- print sheets load every image eagerly for the PDF render */
import { person } from "@/content/site";

import { DocFoot } from "./doc-skills";
import { DocSection } from "./doc-parts";
import { contacts } from "./doc-header";

/**
 * One A4 page cover letter in the resume's own style: the same hero card
 * (portrait kept, shorter), then the ink panel. The letter sits in the wide
 * left column; the right column points at the two projects the letter leans on.
 * Local use only: the route is not linked from the site and the PDF is not
 * written to public/downloads.
 */
export function CoverLetterDoc() {
  return (
    <article className="cv cv-letter-page">
      <header className="cv-hero cv-hero-compact">
        <div className="cv-art" aria-hidden="true">
          <span className="cv-art-mark" />
          <img src="/portrait-cutout.webp" alt="" loading="eager" />
        </div>
        <div>
          <p>
            <span className="cv-logo" aria-hidden="true" />
            <span className="cv-hello">Cover letter</span>
          </p>
          <h1 className="cv-name">{person.name}</h1>
          <p>
            <span className="cv-role">{person.role}</span>
            <span className="cv-cursor" aria-hidden="true" />
          </p>
          <p className="cv-intro">Applying for Product Designer at Alta, Jakarta.</p>
          <p className="cv-contacts">
            {contacts("en").map((contact, index) => (
              <span key={contact.href}>
                {index ? <span className="cv-sep"> | </span> : null}
                <a href={contact.href}>{contact.label}</a>
              </span>
            ))}
          </p>
        </div>
      </header>

      <div className="cv-panel">
        <div className="cv-cols cv-cols-letter">
          <div className="cv-col">
            <DocSection label="Hello Alta team">
              <div className="cv-letter">
                <p>
                  I&apos;m applying for the Product Designer role in Jakarta.
                </p>
                <p>
                  I&apos;ve spent the last six years on fintech for Indonesian small shops. Since January 2021 I&apos;ve been the product designer at IMPACTO for LUNAPOS, a point of sale platform. When I joined, 1,000+ merchants were already running on it, and a merchant can&apos;t close the till for a rebuild. So we shipped one app at a time. There are nine now, on one data model, and active merchants are 10,000+. I also design Laba.id, a bookkeeping app, and I look after the design system behind all of it.
                </p>
                <p>
                  Your posting talks about turning complex financial workflows into clear screens. That is most of my day: sales, stock, accounting, reports. I work in Figma, hand off to engineers, and stay after launch to see where people get stuck. I explain my decisions to PMs and developers all the time, so doing it for non-designers is routine.
                </p>
                <p>
                  I also work across the rest of the product cycle: discovery, design system, engineer handoff, and post-launch tracking. I use Jira and Confluence for tickets and specs, and product analytics to see how people behave after release. Claude, ChatGPT, and Figma AI help with research synthesis, UX copy, and quick exploration.
                </p>
                <p>
                  I haven&apos;t designed for an exchange. Investors, issuers, and internal teams read the same data differently, and I would need to learn how from the senior designer and the people who use the product. I&apos;m fine with that.
                </p>
                <p>
                  My Luna POS and Laba.id case studies are at isnul.site/en/work. Happy to go through either one with you.
                </p>
                <p>Thank you,</p>
                <p className="cv-signoff">{person.name}</p>
              </div>
            </DocSection>
          </div>

          <div className="cv-col">
            <DocSection label="Relevant Work">
              <ul className="cv-list">
                <li className="cv-item">
                  <p className="cv-title">
                    Luna POS, <span className="cv-org">Product design, 2021 – Present</span>
                  </p>
                  <p className="cv-text">Active merchants went from 1,000+ to 10,000+ over my time on the product.</p>
                </li>
                <li className="cv-item">
                  <p className="cv-title">
                    Laba.id, <span className="cv-org">Product design, 2021 – Present</span>
                  </p>
                  <p className="cv-text">Released 23 December 2022 and still in active development.</p>
                </li>
              </ul>
            </DocSection>
            <DocSection label="Fits the role">
              <ul className="cv-list">
                <li className="cv-item">
                  <p className="cv-title">Six years in product design</p>
                  <p className="cv-text">Role asks for 2–3.</p>
                </li>
                <li className="cv-item">
                  <p className="cv-title">Fintech shipped at scale</p>
                  <p className="cv-text">Payments, bookkeeping, stock, and reports.</p>
                </li>
                <li className="cv-item">
                  <p className="cv-title">Design system owner</p>
                  <p className="cv-text">One system across nine apps.</p>
                </li>
                <li className="cv-item">
                  <p className="cv-title">Jira, Confluence, analytics</p>
                  <p className="cv-text">Plus Claude, ChatGPT, and Figma AI in daily work.</p>
                </li>
                <li className="cv-item">
                  <p className="cv-title">Figma, with engineers</p>
                  <p className="cv-text">Prototype, handoff, and launch follow-up.</p>
                </li>
              </ul>
            </DocSection>
          </div>
        </div>
      </div>

      <DocFoot locale="en" />
    </article>
  );
}
