import Image from "next/image";
import { BugleBanner } from "./_components/bugle-masthead";
import { EditionIntro } from "./_components/edition-intro";
import { Envelope, Fingerprint, Paperclip, PencilMark } from "./_components/editorial-details";
import { PhotoLoupe } from "./_components/photo-loupe";
import { Dateline, RunningPress, ScrollReveals } from "./_components/press";
import { ResumeDossier } from "./_components/resume-dossier";
import { SectionLink } from "./_components/section-link";
import { edition, type Project } from "./_data/edition";

function ProjectPhoto({
  project,
  sizes,
  loupe = false,
}: {
  project: Project;
  sizes: string;
  loupe?: boolean;
}) {
  if (!project.image) return null;

  const photo = (
    <div className="photo project-photo printed-photo">
      <Image
        className="photo-print"
        src={project.image.src}
        alt={project.image.alt}
        fill
        sizes={sizes}
      />
    </div>
  );

  return (
    <figure className="project-figure">
      {loupe ? (
        <PhotoLoupe src={project.image.src}>{photo}</PhotoLoupe>
      ) : (
        photo
      )}
      {project.paperclip && <Paperclip gradientId={`clip-metal-${project.id}`} />}
      <figcaption>{project.image.caption}</figcaption>
    </figure>
  );
}

function ProjectCopy({ project }: { project: Project }) {
  return (
    <div className="project-copy">
      <p className="folio rubric">
        {project.desk} <span> / </span> {project.name}
      </p>
      <h3>{project.headline}</h3>
      <p>{project.description}</p>
      <p className="project-stack">{project.stack}</p>
      {project.date && (
        <p className="project-filed folio">Filed: {project.date}</p>
      )}
      {(project.repository || project.action) && (
        <div className="article-links">
          {project.repository && (
            <a href={project.repository} aria-label={`${project.name} source on GitHub`}>
              Source on GitHub
            </a>
          )}
          {project.action && <a href={project.action.url}>{project.action.label}</a>}
        </div>
      )}
    </div>
  );
}

export default function Home() {
  // Start every dateline with the same timestamp so the printed cover matches the live page.
  const printedAt = new Date().toISOString();

  return (
    <>
      <EditionIntro printedAt={printedAt} />
      <SectionLink className="skip-link" section="front-content">
        Skip to front page
      </SectionLink>
      <ScrollReveals />
      <main id="front-page" tabIndex={-1}>
        {/* Front page with the masthead, headline and featured story. */}
        <div className="edition-page front-edition" id="top">
          <header className="max-shell masthead bugle-masthead" role="banner">
            <div className="bugle-ears">
              <SectionLink section="selected-work" className="bugle-ear">
                <span className="bugle-ear-kicker">Fifteen Builds Filed:</span>
                <span className="bugle-ear-title">NO BUG LEFT STANDING</span>
                <span className="bugle-ear-footer">The Tech Beast: PAGE 2</span>
              </SectionLink>
              <SectionLink section="experience" className="bugle-ear">
                <span className="bugle-ear-kicker">Local Student Enters</span>
                <span className="bugle-ear-title">TECH GIANTS &amp; LABS</span>
                <span className="bugle-ear-footer">Internships &amp; Certs: PAGE 6</span>
              </SectionLink>
            </div>
            <div className="edition-line folio bugle-dateline">
              <span>{edition.location}</span>
              <Dateline printedAt={printedAt} />
            </div>
            <BugleBanner />
            <nav className="section-index folio bugle-sub-nav" aria-label="Section index">
              <SectionLink section="front-page" className="index-front">
                Front Page
              </SectionLink>
              <SectionLink section="the-story">Cover Story</SectionLink>
              <SectionLink section="python-desk">Issue #01</SectionLink>
              <SectionLink section="aiml-desk">Issue #02</SectionLink>
              <SectionLink section="fullstack-desk">Issue #03</SectionLink>
              <SectionLink section="others-desk">Issue #04</SectionLink>
              <SectionLink section="experience">The Ledger</SectionLink>
              <SectionLink section="classifieds">Confidentials</SectionLink>
            </nav>
          </header>

          <section
            id="front-content"
            className="bugle-front max-shell"
            aria-labelledby="front-title"
            tabIndex={-1}
          >
            <div className="bugle-front-columns">
              <div className="bugle-left-col">
                <p className="bugle-kicker">THE PERSON OF INTEREST</p>
                <h1 id="front-title" className="bugle-name-headline">
                  <span className="headline-line">
                    <span>{edition.name}</span>
                  </span>
                </h1>

                <div className="bugle-split-story">
                  <p className="bugle-menace-line">
                    <span className="headline-line">
                      <span>MENACE</span>
                    </span>
                    <span className="headline-line">
                      <span>OR</span>
                    </span>
                    <span className="headline-line">
                      <span>SAVIOUR??</span>
                    </span>
                  </p>

                  <p className="bugle-sub-headline">
                    <span className="headline-line">
                      <span>THE MAN</span>
                    </span>
                    <span className="headline-line">
                      <span>BEHIND</span>
                    </span>
                    <span className="headline-line">
                      <span>THE CODE</span>
                    </span>
                    <span className="headline-line">
                      <span>RETURNS!</span>
                    </span>
                  </p>
                </div>

                <ResumeDossier />

                <div className="bugle-black-box">
                  <p>{edition.frontPageDeck}</p>
                </div>
              </div>

              <figure className="front-portrait bugle-photo-col">
                <PhotoLoupe src={edition.portrait.src}>
                  <div className="photo portrait printed-photo bugle-portrait">
                    <Image
                      className="photo-print"
                      src={edition.portrait.src}
                      alt={edition.portrait.alt}
                      fill
                      preload
                      sizes="(max-width: 650px) 92vw, 54vw"
                    />
                  </div>
                </PhotoLoupe>
                <figcaption className="portrait-caption bugle-portrait-caption">
                  {edition.age !== undefined && (
                    <span className="portrait-age">Age: {edition.age}</span>
                  )}
                  <Fingerprint />
                  <span className="portrait-age">{edition.availability}</span>
                </figcaption>
              </figure>
            </div>

            <p className="bugle-bottom-bar">
              DOOMED OR GENIUS?? LOCAL DEV REFUSES TO USE LIGHT MODE.
            </p>

            <p className="bugle-tagline bugle-tagline--bottom">
              Vadodara’s Favorite Fictional Newspaper Since {edition.established}
            </p>
          </section>
        </div>

        <section
          id="the-story"
          className="edition-page max-shell story-edition"
          aria-labelledby="story-title"
          tabIndex={-1}
        >
          <div className="story-copy-edition">
            <div className="section-rail folio">
              <span>Cover Story</span>
              <span>Profile</span>
            </div>
            <h2 id="story-title" className="section-title" data-ink>
              {edition.story.headline}
            </h2>
            <div className="byline folio">
              <span>By the Editorial Desk</span>
              <span>{edition.location}</span>
            </div>
            <div className="cover-copy">
              <div className="cover-lede">
                <p className="subdeck">
                  {edition.story.subheadline}
                </p>
                <p>{edition.introduction}</p>
              </div>
              <div className="cover-col">
                {edition.profile.slice(0, 2).map((paragraph, index) => {
                  if (index === 0 && paragraph.startsWith(`${edition.shortName} `)) {
                    return (
                      <p key={paragraph}>
                        <span className="story-lead-word">{edition.shortName}</span>
                        {paragraph.slice(edition.shortName.length)}
                      </p>
                    );
                  }
                  return <p key={paragraph}>{paragraph}</p>;
                })}
              </div>
              <div className="cover-col cover-col--right">
                {edition.profile.slice(2).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
          <aside className="cover-aside">
            <p className="folio rubric cover-note pencil-anchor" data-pencil>
              Profile notes
              <PencilMark shape="circle" />
            </p>
            <blockquote>
              <p>“{edition.pullQuote}”</p>
              <cite className="folio">{edition.story.quoteCredit}</cite>
            </blockquote>
            <dl className="education">
              {edition.education.map((item) => (
                <div key={item.year}>
                  <dt>{item.year}</dt>
                  <dd>{item.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </section>

        <div id="selected-work" tabIndex={-1}>
          {edition.projectDesks.map((desk, deskIndex) => {
            const flipLead = deskIndex % 2 === 1;
            const inlineOthers = desk.secondaryLead ? desk.others.slice(0, 2) : [];
            const trailingOthers = desk.secondaryLead ? desk.others.slice(2) : desk.others;
            const [railDesk, railCount] = desk.label.split(" · ");

            return (
              <section
                key={desk.id}
                id={desk.id}
                className="project-desk"
                aria-labelledby={`${desk.id}-title`}
              >
                <div
                  id={desk.lead?.id ?? `${desk.id}-header`}
                  className="edition-page max-shell lead-edition"
                  tabIndex={-1}
                >
                  <div className="section-rail folio">
                    <span>{railDesk}</span>
                    {railCount && <span>{railCount}</span>}
                  </div>
                  <h2 id={`${desk.id}-title`} className="section-title" data-ink>
                    {desk.title}
                  </h2>
                  {desk.lead && (
                    <article className={`lead-project${flipLead ? " lead-project--flip" : ""}`}>
                      <ProjectPhoto
                        project={desk.lead}
                        loupe
                        sizes="(max-width: 760px) 92vw, (max-width: 1740px) 63vw, 1050px"
                      />
                      <ProjectCopy project={desk.lead} />
                    </article>
                  )}
                </div>

                {inlineOthers.length > 0 && (
                  <div className="edition-page max-shell secondary-projects desk-subprojects desk-subprojects--inline">
                    {inlineOthers.map((project) => (
                      <article key={project.id} id={project.id}>
                        <ProjectCopy project={project} />
                      </article>
                    ))}
                  </div>
                )}

                {desk.secondaryLead && (
                  <div
                    id={desk.secondaryLead.id}
                    className="edition-page max-shell lead-edition desk-secondary-lead"
                    tabIndex={-1}
                  >
                    <article className="lead-project lead-project--flip">
                      <ProjectPhoto
                        project={desk.secondaryLead}
                        loupe
                        sizes="(max-width: 760px) 92vw, (max-width: 1740px) 63vw, 1050px"
                      />
                      <ProjectCopy project={desk.secondaryLead} />
                    </article>
                  </div>
                )}

                {trailingOthers.length > 0 && (
                  <div className="edition-page max-shell secondary-projects desk-subprojects">
                    {trailingOthers.map((project) => (
                      <article key={project.id} id={project.id}>
                        {project.image && (
                          <ProjectPhoto
                            project={project}
                            loupe
                            sizes="(max-width: 760px) 92vw, 44vw"
                          />
                        )}
                        <ProjectCopy project={project} />
                      </article>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <div className="edition-page max-shell business-grid">
          <section id="experience" aria-labelledby="experience-title">
            <div className="section-rail folio">
              <span>Business Desk</span>
            </div>
            <h2 id="experience-title" className="section-title" data-ink>
              The career chronicles
            </h2>
            <ol className="careers">
              {edition.experience.map((job) => (
                <li key={`${job.date}-${job.role}`}>
                  <p className="folio rubric">{job.date}</p>
                  <div>
                    <h3>{job.role}</h3>
                    <p className="organization">{job.organization}</p>
                    <p>{job.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section id="certificates" aria-labelledby="certificates-title">
            <div className="section-rail folio">
              <span>The Certificates Ledger</span>
            </div>
            <h2 id="certificates-title" className="section-title" data-ink>
              Verified Records
            </h2>
            <dl className="skills certificates-ledger">
              {edition.certificates.map((cert) => (
                <div key={cert.name}>
                  <dt>{cert.name}</dt>
                  <dd>{cert.issuer}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </main>

      <footer id="classifieds" className="edition-page back-edition" tabIndex={-1}>
        <section className="max-shell" aria-labelledby="contact-title">
          <div className="section-rail folio">
            <span>Confidentials</span>
            <span>With great powers comes great responsibilities.</span>
          </div>
          <div className="classified">
            <div>
              <h2 id="contact-title" className="section-title" data-ink>
                Got a lead??
                <br /> Let&apos;s investigate.
              </h2>
              <p>&ldquo;Every great project starts with a conversation.&rdquo;</p>
            </div>
            <div className="contact-block">
              <p className="folio rubric">
                Write to {edition.shortName}
              </p>
              <a className="contact-email" href={`mailto:${edition.email}`}>
                <Envelope />
                {edition.email}
              </a>
              <ul className="article-links">
                {edition.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.url}>{link.label}</a>
                  </li>
                ))}
                {edition.phone && (
                  <li>
                    <a href={`tel:${edition.phone.replace(/\s+/g, "")}`}>
                      Phone
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </section>
        <RunningPress />
        <div className="end-mark max-shell">
          <p>
            <span aria-hidden="true">✦</span> End of this Edition {" "}
            <span aria-hidden="true">✦</span>
          </p>
          <div className="folio end-meta">
            <small>
              © {edition.established} {edition.name}
            </small>
            <SectionLink section="front-page">Back to top</SectionLink>
          </div>
        </div>
      </footer>
    </>
  );
}
