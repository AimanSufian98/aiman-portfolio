import {
  AI_WORKFLOW,
  BRAND_CHAPTERS,
  BRAND_DNA_CARDS,
  CAMPAIGN_REEL,
  CAPABILITIES,
  CAREER_FLOWCHART,
  CASES,
  CONTACT,
  CV_DOWNLOADS,
  EDITIONS,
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
  book: "M3 5c4-1 7 0 9 2 3-2 6-3 9-2v13c-4-1-6 0-9 2-3-2-6-3-9-2V5Zm9 2v13",
  coin: "M12 3a9 9 0 1 0 .01 0M15.5 8.5c-5-3-9 2-4 3.5l1 .3c5 1.5 1 6-4 3.2M12 6v2m0 8v2",
  tools: "m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16",
  spark: "M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2Z",
};

function Icon({ name, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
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

/* Interactive subtle 3D perspective tilt card for Brand 3D edition */
function TiltCard({ className = "", enabled = true, children }) {
  const ref = useRef(null);

  function onMouseMove(e) {
    if (!enabled || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
  }

  function onMouseLeave() {
    if (!ref.current) return;
    ref.current.style.transform = "";
  }

  return (
    <div
      ref={ref}
      className={`card3d ${className}`}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  );
}

function getInitialEdition() {
  const params = new URLSearchParams(window.location.search);
  const q = params.get("edition");
  if (q === "digital" || q === "brand") return q;
  if (window.__INITIAL_EDITION__ === "digital" || window.__INITIAL_EDITION__ === "brand") {
    return window.__INITIAL_EDITION__;
  }
  if (window.location.pathname.includes("/digital")) return "digital";
  return "brand";
}

function Header({ edition, onChangeEdition }) {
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
        .filter((el) => el && el.getBoundingClientRect().top <= window.innerHeight * 0.4)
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
        <span />
      </div>
      <div className="wrap bar">
        <a
          href="#top"
          className="identity"
          id="nav-home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="mark" aria-hidden="true">
            as
          </span>
          <span>
            Aiman<span className="nameRest"> Bin Sufian</span>
          </span>
        </a>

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

        <div className="headerRight">
          <div className="editionSwitch" role="group" aria-label="Portfolio edition">
            <button
              type="button"
              id="switch-brand"
              aria-pressed={edition === "brand"}
              onClick={() => onChangeEdition("brand")}
            >
              Brand 3D
            </button>
            <button
              type="button"
              id="switch-digital"
              aria-pressed={edition === "digital"}
              onClick={() => onChangeEdition("digital")}
            >
              Digital Motion
            </button>
          </div>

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
        </div>
      </div>
    </header>
  );
}

function Hero({ edition, onJumpToCv }) {
  const ed = EDITIONS[edition];
  const is3d = edition === "brand";

  return (
    <div className="heroWrap">
      <section className="hero wrap">
        <div>
          <SectionLabel>{ed.eyebrow}</SectionLabel>
          <h1>
            {HERO.firstName}
            <br />
            {HERO.lastName}
            <span>.</span>
          </h1>
          <p className="role">
            {ed.roleLead}
            <span>{ed.roleTail}</span>
          </p>
          <p className="tagline">{ed.tagline}</p>
          <div className="actions">
            <a href={ed.primaryCta.href} id="cta-primary" className="button primary">
              {ed.primaryCta.label}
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
          <TiltCard className="photoFrame" enabled={is3d}>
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
                <i />
              </span>
            </div>
          </TiltCard>
          <figcaption>
            <span>
              <Icon name="pin" size={14} />
              {HERO.location}
            </span>
            <span>{HERO.timezone}</span>
          </figcaption>
        </figure>
      </section>

      <div className="wrap stats" aria-label="Key commercial and AI efficiency metrics">
        {KPIS.map((item) => (
          <TiltCard
            key={item.value}
            className={`statCard tone-${item.tone}`}
            enabled={is3d}
          >
            <Icon name={item.icon} size={20} />
            <strong>{item.value}</strong>
            <b>{item.label}</b>
            <small>{item.sub}</small>
          </TiltCard>
        ))}
      </div>
    </div>
  );
}

function CareerFlowchartSection() {
  const [selectedIdx, setSelectedIdx] = useState(3); // Default to current Power Root stage
  const current = CAREER_FLOWCHART.steps[selectedIdx];

  return (
    <section id="journey" className="wrap section">
      <SectionLabel>{CAREER_FLOWCHART.eyebrow}</SectionLabel>
      <h2>{CAREER_FLOWCHART.heading}</h2>
      <p className="sectionIntro">{CAREER_FLOWCHART.intro}</p>

      <div className="flowTrackLine" aria-hidden="true" />

      <div
        className="flowchartRail"
        role="tablist"
        aria-label="Career evolution flowchart"
      >
        {CAREER_FLOWCHART.steps.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            role="tab"
            id={`flow-node-${st.id}`}
            aria-selected={selectedIdx === idx}
            aria-controls={`flow-panel-${st.id}`}
            className={`flowNodeBtn tone-${st.tone}`}
            onClick={() => setSelectedIdx(idx)}
          >
            <span className="flowStepNum">
              <span>STAGE {st.step}</span>
              <span>{st.period}</span>
            </span>
            <strong>{st.org}</strong>
            <span className="flowRole">{st.role}</span>
          </button>
        ))}
      </div>

      <div
        id={`flow-panel-${current.id}`}
        role="tabpanel"
        aria-labelledby={`flow-node-${current.id}`}
        className={`flowDetailCard tone-${current.tone}`}
      >
        <div className="flowDetailLeft">
          <div className="byline">
            <img src={HERO.avatarSrc} alt="" />
            <span>
              {current.org} · {current.period}
            </span>
          </div>
          <span className="chapterTag">{current.focus}</span>
          <h3>{current.role}</h3>
          <p>{current.summary}</p>
        </div>
        <div className="flowDetailRight">
          <h4>Key highlights carried</h4>
          <ul>
            {current.highlights.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AiWorkflowSection({ is3d }) {
  return (
    <section id="workflow" className="section workflowSection">
      <div className="wrap">
        <SectionLabel>{AI_WORKFLOW.eyebrow}</SectionLabel>
        <h2>{AI_WORKFLOW.heading}</h2>
        <p className="sectionIntro">{AI_WORKFLOW.intro}</p>

        <div className="pillarGrid">
          {AI_WORKFLOW.pillars.map((p) => (
            <TiltCard
              key={p.kicker}
              className={`pillarCard tone-${p.tone}`}
              enabled={is3d}
            >
              <span className="pillarKicker">{p.kicker}</span>
              <strong>{p.metric}</strong>
              <p>{p.detail}</p>
            </TiltCard>
          ))}
        </div>

        <div className="wfPipeline" aria-label="Lean team AI efficiency pipeline">
          {AI_WORKFLOW.stages.map((st) => (
            <div key={st.step} className={`wfCard tone-${st.tone}`}>
              <span className="wfOwner">
                {st.step} · {st.owner}
              </span>
              <h3>{st.title}</h3>
              <p>{st.detail}</p>
              <div className="tags">
                {st.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandChaptersSection({ is3d }) {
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
    <section id="brands" className="section wrap">
      <SectionLabel>Multi-brand portfolio</SectionLabel>
      <h2>Five iconic brands. One commercial engine.</h2>
      <p className="sectionIntro">
        Combining commercial brand management and activation DNA across Power
        Root (Oligo, XP Energy, Extra Power Root), Nestlé (MILO RTD), and
        Samsung Malaysia. Click any brand card to jump into its chapter below.
      </p>

      <div className="brandDnaGrid" aria-label="Brand showcase cards">
        {BRAND_DNA_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            id={`dna-${card.id}`}
            className={`dnaCard dna-${card.theme}${activeIndex === card.chapterIndex ? " isActive" : ""}`}
            onClick={() => setActiveIndex(card.chapterIndex)}
          >
            <div className="dnaVisual">
              {card.img ? (
                <img
                  src={card.img}
                  alt={`${card.brand} campaign visual`}
                  className={card.imgType === "pack" ? "isPack" : "isHero"}
                />
              ) : (
                <div className="dnaEmblem">
                  <strong>{card.brand}</strong>
                  <span>{card.badge}</span>
                </div>
              )}
            </div>
            <div className="dnaBody">
              <span className="dnaCompany">{card.company}</span>
              <span className="dnaBrandName">{card.brand}</span>
              <span className="dnaMetric">{card.headline}</span>
              <span className="dnaDetail">{card.detail}</span>
            </div>
          </button>
        ))}
      </div>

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
        className={`chapterStage card3d tone-${chapter.tone}`}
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
              <TiltCard
                key={side.brand}
                className={`splitCard tone-${side.tone}`}
                enabled={is3d}
              >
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
              </TiltCard>
            ))}
          </div>
        ) : (
          <div className="brandCardGrid">
            {chapter.cards.map((card) => (
              <TiltCard key={card.title} className="brandCard" enabled={is3d}>
                <small>{card.tag}</small>
                <h4>{card.title}</h4>
                <p>{card.detail}</p>
              </TiltCard>
            ))}
          </div>
        )}

        <div className="chapterFooter">
          {chapter.footerStrip.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function CampaignReelSection({ is3d }) {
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
      <SectionLabel>Campaign proof &amp; media return</SectionLabel>
      <h2>From Absolut Bazaar and Merdeka 118 to Honor of Kings and in-house AI.</h2>
      <p className="sectionIntro">
        Real brand execution across Power Root’s Oligo, XP Energy and EPR—from
        2.2M+ bazaar reach and national Sky Race press coverage to in-game
        esports, fitness communities and self-built AI visual concepts. Click
        any frame to inspect.
      </p>

      <div className="reelGrid">
        {CAMPAIGN_REEL.map((item) => (
          <TiltCard
            key={item.id}
            className={`reelCard tone-${item.tone}`}
            enabled={is3d}
          >
            <button
              type="button"
              id={`reel-open-${item.id}`}
              className="reelMediaBtn"
              aria-label={`View larger image: ${item.title}`}
              onClick={() => setSelected(item)}
            >
              <div className={`reelMedia${item.topFocus ? " topFocus" : ""}`}>
                <img src={item.src} alt={item.alt} loading="lazy" />
              </div>
              <span className="reelZoomHint">Inspect ↗</span>
            </button>
            <div className="reelBody">
              <span className="reelTag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </TiltCard>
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
      <SectionLabel>Featured case studies</SectionLabel>
      <h2>Systems &amp; launches built for real commercial pressure.</h2>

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
      <SectionLabel>Experience &amp; stack</SectionLabel>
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

      <div className="stack" style={{ marginTop: "36px" }}>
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

function ContactFooter({ highlightCv, edition }) {
  const [copyLabel, setCopyLabel] = useState("Copy email");
  const timerRef = useRef(null);
  const primaryIdx = EDITIONS[edition].primaryCvIndex;
  const orderedCvs = [
    CV_DOWNLOADS[primaryIdx],
    CV_DOWNLOADS[1 - primaryIdx],
  ];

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

        <div className={`actions${highlightCv ? " cvHighlight" : ""}`} id="cv">
          {orderedCvs.map((cv, idx) => (
            <a
              key={cv.label}
              className={`button ${idx === 0 ? "primary" : "outline"}`}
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
  const [edition, setEdition] = useState(getInitialEdition);
  const [highlightCv, setHighlightCv] = useState(false);
  const highlightTimer = useRef(null);
  const is3d = edition === "brand";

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
  }, [edition]);

  useEffect(() => () => clearTimeout(highlightTimer.current), []);

  function handleJumpToCv() {
    setHighlightCv(true);
    clearTimeout(highlightTimer.current);
    highlightTimer.current = setTimeout(() => setHighlightCv(false), 1800);
  }

  return (
    <div className={`appShell mode-${edition}`}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <Header edition={edition} onChangeEdition={setEdition} />
      <main id="content">
        <Hero edition={edition} onJumpToCv={handleJumpToCv} />
        {edition === "digital" ? (
          <>
            <AiWorkflowSection is3d={false} />
            <CareerFlowchartSection />
            <WorkSection />
            <CampaignReelSection is3d={false} />
            <BrandChaptersSection is3d={false} />
          </>
        ) : (
          <>
            <CareerFlowchartSection />
            <BrandChaptersSection is3d={true} />
            <CampaignReelSection is3d={true} />
            <AiWorkflowSection is3d={true} />
            <WorkSection />
          </>
        )}
        <PullQuote />
        <ExperienceSection />
      </main>
      <ContactFooter highlightCv={highlightCv} edition={edition} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
