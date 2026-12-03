import {
  ABOUT,
  BRAND_CHAPTERS,
  CAMPAIGN_REEL,
  CAPABILITIES,
  CASES,
  CONTACT,
  CV_DOWNLOADS,
  EDUCATION,
  EXPERIENCE,
  HERO,
  KPIS,
  NAV_ITEMS,
  PULL_QUOTE,
  WORK_FILTERS,
} from "./content.js";

const { useEffect, useState, useRef } = React;

const ICON_PATHS = {
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "m5 5 14 14M19 5 5 19",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  copy: "M8 8h12v13H8zM16 5V3H3v13h2",
  pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM12 8a2 2 0 1 0 .01 0",
  store: "M3 10h18l-2-6H5l-2 6Zm2 0v10h14V10M9 20v-6h5v6",
  book: "M3 5c4-1 7 0 9 2 3-2 6-3 9-2v13c-4-1-6 0-9 2-3-2-6-3-9-2V5Zm9 2v13",
  coin: "M12 3a9 9 0 1 0 .01 0M15.5 8.5c-5-3-9 2-4 3.5l1 .3c5 1.5 1 6-4 3.2M12 6v2m0 8v2",
  tools: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
};

function Icon({ name, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="label">
      <i aria-hidden="true" />
      {children}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("");
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    }
    function onPointerDown(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    function onScroll() {
      const current = NAV_ITEMS.map((name) =>
        document.getElementById(name.toLowerCase())
      )
        .filter(
          (el) => el && el.getBoundingClientRect().top <= window.innerHeight * 0.4
        )
        .at(-1);
      setActiveId(current?.id || "");
    }
    function onResize() {
      if (window.innerWidth > 780) setMenuOpen(false);
      onScroll();
    }

    onScroll();
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef}>
      <div className="brandSpectrum" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className="wrap bar flex items-center justify-between">
        <a
          href="#top"
          className="identity"
          id="nav-home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="mark" aria-hidden="true">
            as
          </span>
          Aiman Bin Sufian
        </a>

        <button
          ref={toggleRef}
          type="button"
          id="nav-toggle"
          className="hamb"
          aria-controls="navlinks"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        <nav
          id="navlinks"
          className={menuOpen ? "open" : ""}
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${id}`}
                aria-current={activeId === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

function Hero({ onJumpToCv }) {
  return (
    <div className="heroWrap">
      <section className="hero wrap">
        <div>
          <SectionLabel>{HERO.eyebrow}</SectionLabel>
          <h1>
            {HERO.firstName}
            <br />
            {HERO.lastName}
            <span>.</span>
          </h1>
          <p className="role">
            {HERO.roleLead}
            <span>{HERO.roleTail}</span>
          </p>
          <p className="tagline">{HERO.tagline}</p>
          <div className="actions">
            <a href="#work" id="cta-work" className="button primary">
              See the work
            </a>
            <a
              href="#cv"
              id="cta-cv"
              className="button outline"
              onClick={onJumpToCv}
            >
              <Icon name="download" />
              Download CV
            </a>
          </div>
          <div className="heroTracks" aria-label="Brand career chapters">
            {HERO.tracks.map((track) => (
              <span key={track.label} className={`tone-${track.tone}`}>
                <i aria-hidden="true" />
                {track.label}
              </span>
            ))}
          </div>
        </div>

        <figure className="heroPortrait">
          <div className="photoFrame">
            <div className="photo">
              <img
                src={HERO.portraitSrc}
                alt={HERO.portraitAlt}
                fetchPriority="high"
              />
              <span className="photoCorner" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
          <figcaption>
            <span>
              <Icon name="pin" size={14} />
              {HERO.location}
            </span>
            <span>{HERO.timezone}</span>
          </figcaption>
        </figure>
      </section>

      <div className="wrap stats" aria-label="Key commercial and AI metrics">
        {KPIS.map((item) => (
          <div key={item.value} className={`tone-${item.tone}`}>
            <Icon name={item.icon} size={20} />
            <strong>{item.value}</strong>
            <b>{item.label}</b>
            <small>{item.sub}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section id="about" className="wrap section about">
      <div>
        <SectionLabel>{ABOUT.eyebrow}</SectionLabel>
        <h2>{ABOUT.heading}</h2>
      </div>
      <div className="aboutText">
        <div className="byline">
          <img src={HERO.avatarSrc} alt="" loading="lazy" />
          {ABOUT.byline}
        </div>
        {ABOUT.paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>
    </section>
  );
}

function BrandChaptersSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapter = BRAND_CHAPTERS[activeIndex];

  function onTabKeyDown(e, idx) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveIndex((idx + 1) % BRAND_CHAPTERS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveIndex((idx - 1 + BRAND_CHAPTERS.length) % BRAND_CHAPTERS.length);
    }
  }

  return (
    <section id="brands" className="section brandsSection">
      <div className="wrap">
        <SectionLabel>Brand arenas</SectionLabel>
        <h2>Three arenas. One commercial engine.</h2>

        <div
          className="chapterTabs"
          role="tablist"
          aria-label="Brand experience chapters"
        >
          {BRAND_CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              role="tab"
              id={`tab-${ch.id}`}
              aria-selected={activeIndex === idx}
              aria-controls={`panel-${ch.id}`}
              className={`chapterTab tone-${ch.tone}`}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
            >
              <i aria-hidden="true" />
              {ch.tabLabel}
            </button>
          ))}
        </div>

        <div
          id={`panel-${chapter.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${chapter.id}`}
          className={`chapterStage tone-${chapter.tone}`}
        >
          <div className="chapterHead">
            <span className="chapterTag">{chapter.kicker}</span>
            <span className="meta">{chapter.period}</span>
          </div>
          <h3 className="chapterHeadline">{chapter.headline}</h3>
          <p className="chapterSummary">{chapter.summary}</p>

          {chapter.dualSplit ? (
            <div className="dualGrid">
              {chapter.dualSplit.map((side) => (
                <div key={side.brand} className={`splitCard tone-${side.tone}`}>
                  <div className="splitTop">
                    <h4>{side.brand}</h4>
                    <span className="splitMetric">{side.metric}</span>
                  </div>
                  <p className="splitRole">{side.role}</p>
                  <ul>
                    {side.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="brandCardGrid">
              {chapter.cards.map((card) => (
                <article key={card.title} className="brandCard">
                  <small>{card.tag}</small>
                  <h4>{card.title}</h4>
                  <p>{card.detail}</p>
                </article>
              ))}
            </div>
          )}

          <div className="chapterFooter">
            {chapter.footerStrip.map((note) => (
              <span key={note}>{note}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CampaignReelSection() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    function onKeyDown(e) {
      if (e.key === "Escape") setSelected(null);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [selected]);

  return (
    <section id="campaigns" className="section wrap">
      <SectionLabel>Campaign proof &amp; AI creative</SectionLabel>
      <h2>From AI 3D commercials to Merdeka 118 and arena floors.</h2>
      <p className="reelSub">
        Real brand execution across Power Root’s Oligo and XP Energy—spanning
        in-house AI commercial direction, landmark tower-run takeovers, esports
        communities and live fitness activations. Click any frame to inspect.
      </p>

      <div className="reelGrid">
        {CAMPAIGN_REEL.map((item) => (
          <article
            key={item.id}
            className={`reelCard tone-${item.tone}${item.heroWide ? " heroWide" : ""}`}
          >
            <button
              type="button"
              id={`reel-open-${item.id}`}
              className="reelMediaBtn"
              aria-label={`View larger image: ${item.title}`}
              onClick={() => setSelected(item)}
            >
              <div
                className={`reelMedia${item.topFocus ? " topFocus" : ""}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
              <span className="reelZoomHint">Inspect ↗</span>
            </button>
            <div className="reelBody">
              <span className="reelTag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="lightboxBackdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div
            className={`lightboxDialog tone-${selected.tone}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              id="lightbox-close"
              className="lightboxClose"
              aria-label="Close campaign preview"
              onClick={() => setSelected(null)}
            >
              <Icon name="close" />
            </button>
            <div className="lightboxImgWrap">
              <img src={selected.src} alt={selected.alt} />
            </div>
            <div className="lightboxMeta">
              <span className="reelTag">{selected.tag}</span>
              <h3>{selected.title}</h3>
              <p>{selected.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function CaseCard({ item, defaultOpen, index }) {
  return (
    <details
      className={`case tone-${item.tone}`}
      id={`case-${index + 1}`}
      open={defaultOpen || undefined}
    >
      <summary>
        <div className="meta">
          {item.company} · {item.date}
        </div>
        <h3>{item.title}</h3>
        <p>{item.subtitle}</p>
        <span className="expand" aria-hidden="true" />
        <div className="pills">
          {item.pills.map((pill) => (
            <span key={pill}>{pill}</span>
          ))}
        </div>
      </summary>

      <div className="caseBody">
        <div className="caseGrid">
          <div>
            <h4>The problem.</h4>
            <p>{item.problem}</p>
          </div>
          <div>
            <h4>What I built.</h4>
            <p>{item.built}</p>
          </div>
        </div>

        <h4>Impact</h4>
        <ul>
          {item.impact.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="tags">
          {item.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <figure className="flow">
          <ol>
            {item.nodes.map((node) => (
              <li key={node}>{node}</li>
            ))}
          </ol>
          <figcaption>{item.caption}</figcaption>
        </figure>
      </div>
    </details>
  );
}

function WorkSection() {
  const [filter, setFilter] = useState("all");
  const visibleCases =
    filter === "all"
      ? CASES
      : CASES.filter((c) => c.categories.includes(filter));

  return (
    <section id="work" className="section wrap">
      <div className="workHeaderRow">
        <div>
          <SectionLabel>Featured work</SectionLabel>
          <h2>Systems &amp; launches built for real commercial pressure.</h2>
        </div>
      </div>

      <div className="filterBar" role="group" aria-label="Filter case studies">
        {WORK_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            id={`filter-${f.id}`}
            className="filterBtn"
            aria-pressed={filter === f.id}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="list">
        {visibleCases.map((item, idx) => (
          <CaseCard
            key={item.title}
            item={item}
            index={idx}
            defaultOpen={idx === 0}
          />
        ))}
      </div>
    </section>
  );
}

function PullQuote() {
  return (
    <aside className="quote" aria-label="Editorial statement">
      <div className="wrap">
        <div className="quoteBar" aria-hidden="true" />
        <blockquote>{PULL_QUOTE.quote}</blockquote>
        <cite>{PULL_QUOTE.cite}</cite>
      </div>
    </aside>
  );
}

function ExperienceSection() {
  return (
    <section className="section wrap" id="experience">
      <SectionLabel>Experience</SectionLabel>
      <h2>Where the work happened.</h2>
      <div className="timeline">
        {EXPERIENCE.map((item) => (
          <article key={item.company} className={`tone-${item.tone}`}>
            <div className="meta timelineDate">
              <i className="timelineDot" aria-hidden="true" />
              {item.dates}
            </div>
            <div>
              <h3>{item.company}</h3>
              <p className="job">{item.role}</p>
              <ul>
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className="education">
        <h3>Education</h3>
        {EDUCATION.map((ed) => (
          <div key={ed.institution}>
            <h4>{ed.institution}</h4>
            <p>{ed.credential}</p>
            <small>{ed.meta}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="section wrap" id="stack">
      <SectionLabel>Capabilities</SectionLabel>
      <h2>The stack, grouped by what it actually does.</h2>
      <div className="stack">
        {CAPABILITIES.map((cap) => (
          <div key={cap.group} className={`tone-${cap.tone}`}>
            <h3 className="stackTitle">
              <i aria-hidden="true" />
              {cap.group}
            </h3>
            <div className="tags">
              {cap.tools.map((tool) => (
                <span key={tool}>{tool}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ContactFooter({ highlightCv }) {
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  async function handleCopyEmail(e) {
    let copied = false;
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      copied = true;
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT.email;
      textarea.style.cssText = "position:fixed;top:0;left:-9999px";
      document.body.append(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      textarea.remove();
      btn.focus({ preventScroll: true });
    }

    setCopyLabel(copied ? "Copied!" : "Select the email to copy");
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyLabel("Copy email"), 2500);
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <SectionLabel>{CONTACT.eyebrow}</SectionLabel>
        <h2>{CONTACT.heading}</h2>
        <p className="status">
          <i aria-hidden="true" />
          {CONTACT.status}
        </p>

        <div className="contactRow">
          <a href={`mailto:${CONTACT.email}`} id="email-link">
            {CONTACT.email}
          </a>
          <button
            type="button"
            id="copy-email-btn"
            onClick={handleCopyEmail}
            className="button outline"
          >
            <Icon name="copy" />
            <span aria-live="polite">{copyLabel}</span>
          </button>
        </div>

        <div
          className={`actions${highlightCv ? " cvHighlight" : ""}`}
          id="cv"
        >
          {CV_DOWNLOADS.map((cv) => (
            <a
              key={cv.label}
              className="button outline"
              href={cv.href}
              download={cv.filename}
            >
              <Icon name="download" />
              Download CV ({cv.label})
            </a>
          ))}
          <a
            className="linkedin"
            href={CONTACT.linkedinUrl}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

        <div className="footnote">
          <span>Aiman Bin Sufian</span>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [highlightCv, setHighlightCv] = useState(false);
  const highlightTimer = useRef(null);

  useEffect(() => {
    if (
      !window.IntersectionObserver ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    });
    document.querySelectorAll(".section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(highlightTimer.current), []);

  function handleJumpToCv() {
    setHighlightCv(true);
    clearTimeout(highlightTimer.current);
    highlightTimer.current = setTimeout(() => setHighlightCv(false), 1800);
  }

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content">
        <Hero onJumpToCv={handleJumpToCv} />
        <AboutSection />
        <BrandChaptersSection />
        <CampaignReelSection />
        <WorkSection />
        <PullQuote />
        <ExperienceSection />
        <CapabilitiesSection />
      </main>
      <ContactFooter highlightCv={highlightCv} />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
