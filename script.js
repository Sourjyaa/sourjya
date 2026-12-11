/* Sourjya Mukherjee — personal portfolio */
:root {
  color-scheme: dark;
  --bg: #080808;
  --panel: #101010;
  --panel-2: #141414;
  --text: #efefeb;
  --muted: #a1a19b;
  --faint: #777771;
  --line: #282825;
  --line-soft: #1d1d1b;
  --accent: #d6d6ce;
  --max: 1160px;
  --header-h: 76px;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: calc(var(--header-h) + 22px); }
body { margin: 0; background: var(--bg); color: var(--text); font-family: "DM Sans", sans-serif; font-size: 15px; line-height: 1.75; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
button { font: inherit; }

::selection {
  background: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

.container { width: min(var(--max), calc(100% - 64px)); margin-inline: auto; }
.site-header { position: fixed; z-index: 20; inset: 0 0 auto; height: var(--header-h); background: rgba(8, 8, 8, 0.92); border-bottom: 1px solid rgba(255, 255, 255, 0.06); backdrop-filter: blur(16px); }
.nav { height: 100%; display: flex; align-items: center; justify-content: space-between; }

.brand {
  display: inline-flex;
  align-items: center;
  color: var(--text);
  transition: opacity 0.2s ease, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.brand:hover {
  opacity: 0.8;
  transform: translateY(-1px);
}
.brand-logo {
  display: block;
  width: 28px;
  height: 28px;
}

.nav-links { display: flex; align-items: center; gap: clamp(14px, 2.1vw, 29px); list-style: none; margin: 0; padding: 0; }
.nav-link { position: relative; color: #a6a69f; font-size: 11px; letter-spacing: .045em; transition: color .2s ease; }
.nav-link:hover, .nav-link.active { color: var(--text); }
.nav-link::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: -5px;
  width: 100%;
  height: 1px;
  background: #d4d4cc;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}
.nav-link:hover::after, .nav-link.active::after {
  transform: scaleX(1);
  transform-origin: left;
}

.menu-toggle { display: none; border: 0; background: transparent; padding: 10px; cursor: pointer; }
.menu-toggle span { display: block; width: 22px; height: 1px; margin: 6px; background: var(--text); transition: transform .2s ease; }
.skip-link { position: absolute; top: -50px; left: 16px; z-index: 30; padding: 8px 12px; background: var(--text); color: var(--bg); }
.skip-link:focus { top: 10px; }

.section { padding: 120px 0; border-bottom: 1px solid var(--line-soft); scroll-margin-top: var(--header-h); }
.section-alt { background: #0c0c0c; }

/* Minimalist Section Watermarks */
.has-watermark {
  position: relative;
  overflow: hidden;
}
.section-watermark {
  position: absolute;
  top: 3.5rem;
  right: max(2rem, 6vw);
  width: clamp(90px, 12vw, 150px);
  height: auto;
  color: rgba(255, 255, 255, 0.24);
  pointer-events: none;
  user-select: none;
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), color 0.4s ease;
}
.has-watermark:hover .section-watermark {
  color: rgba(255, 255, 255, 0.32);
  transform: translateY(-4px);
}

/* Hero */
.hero { min-height: 100svh; display: flex; align-items: center; padding-top: calc(var(--header-h) + 60px); position: relative; }
.hero-inner { padding-bottom: 10px; }
.hero h1 {
  max-width: none;
  margin: 0;
  font: 600 clamp(58px, 10vw, 128px)/.98 Manrope, sans-serif;
  letter-spacing: -.085em;
}
.hero h1 span { color: #bdbdb5; }
.hero-greeting { margin: 28px 0 0; color: #92928b; font-size: 13px; letter-spacing: .01em; }
.scroll-cue { display: inline-flex; align-items: center; gap: 13px; margin-top: 66px; color: #85857e; font-size: 9px; letter-spacing: .16em; }
.scroll-cue span { width: 42px; height: 1px; background: #77776f; transition: width 0.3s ease, background-color 0.3s ease; }
.scroll-cue:hover span { width: 56px; background: var(--text); }

/* Headings & Typography */
.section-grid { display: grid; grid-template-columns: .85fr 1.15fr; gap: 9%; }
.section-heading { align-self: start; }
.section-heading h2,
.full-heading h2 {
  margin: 14px 0 0;
  color: var(--text);
  font: 650 clamp(39px, 5vw, 58px)/1.1 Manrope, sans-serif;
  letter-spacing: -.065em;
}
.full-heading { margin-bottom: 48px; }
.section-content { max-width: 690px; padding-top: 8px; }
p { margin: 0 0 20px; color: var(--muted); }
.lead { color: #deded8; font: 400 clamp(18px, 2vw, 22px)/1.65 Manrope, sans-serif; letter-spacing: -.025em; }
.about-copy .lead { margin-bottom: 24px; }
.meta-label { color: var(--faint); font-size: 9px; font-weight: 600; letter-spacing: .14em; }

/* Academics */
.academic-overview { display: grid; grid-template-columns: 1fr 1fr; gap: 8%; max-width: 980px; margin-bottom: 64px; }
.academic-overview .lead { margin: 0; }
.academic-overview p:last-child { align-self: end; margin: 0; }
.subsection-head { display: flex; align-items: baseline; gap: 22px; margin: 10px 0 25px; }
.subsection-head h3 { margin: 0; font: 600 19px Manrope, sans-serif; letter-spacing: -.035em; }
.timeline { max-width: 920px; margin-left: 5px; border-left: 1px solid #3c3c38; }
.timeline-item { display: grid; grid-template-columns: 145px 1fr; gap: 35px; padding: 0 0 48px 30px; position: relative; }
.timeline-item:last-child { padding-bottom: 0; }
.timeline-marker { position: absolute; width: 7px; height: 7px; border: 1px solid #d2d2c9; border-radius: 50%; background: var(--bg); left: -4px; top: 8px; }
.timeline-date { color: #aaa99f; font-size: 10px; letter-spacing: .13em; padding-top: 2px; }
.timeline-body h4 { margin: 0 0 12px; font: 500 17px Manrope, sans-serif; }
.timeline-body ul { margin: 0; padding-left: 17px; color: var(--muted); }
.timeline-body li { padding: 3px 0; }
.timeline-body strong { color: #e8e8e2; font-weight: 600; }

.board-result {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 25px;
  padding: 23px 26px;
  background: #111111;
  border: 1px solid var(--line);
  border-radius: 3px;
  max-width: 630px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}
.board-result:hover {
  transform: translateY(-3px);
  border-color: rgba(255, 255, 255, 0.22);
}
.result-main { display: grid; gap: 2px; }
.big-number { font: 600 clamp(48px, 6vw, 70px)/1.1 Manrope, sans-serif; letter-spacing: -.07em; }
.big-number small { font-size: .48em; color: #bdbdb5; }
.result-caption { color: var(--muted); font-size: 12px; }
.result-detail { display: grid; gap: 7px; text-align: right; padding-bottom: 6px; }
.result-detail strong { font: 600 27px Manrope, sans-serif; }
.result-detail strong span { color: var(--faint); font-size: 14px; }

/* Chess */
.chess-intro { display: grid; grid-template-columns: 1fr 1fr; gap: 8%; max-width: 1000px; margin-bottom: 74px; }
.chess-intro .lead { margin: 0; }
.chess-intro p:last-child { align-self: end; margin: 0; }
.rating-columns { display: grid; grid-template-columns: 1fr 1fr; gap: 26px; align-items: stretch; }
.rating-group { min-width: 0; background: transparent; padding: 23px 0 0; border: 0; border-top: 1px solid #3c3c38; border-radius: 0; }
.group-title { display: flex; align-items: center; justify-content: space-between; gap: 15px; margin-bottom: 18px; }
.group-title h4 { margin: 0; font: 600 18px Manrope, sans-serif; }
.group-title > span { color: var(--faint); font-size: 9px; letter-spacing: .12em; }
.rating-cards { display: grid; gap: 10px; }
.rating-cards.two { grid-template-columns: repeat(2, 1fr); }
.rating-cards.three { grid-template-columns: repeat(3, 1fr); }

.rating-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 19px 16px 16px;
  background: #101010;
  border: 1px solid #262624;
  border-radius: 2px;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}
.rating-card:hover {
  transform: translateY(-3px);
  border-color: rgba(255, 255, 255, 0.22);
}
.rating-label { color: var(--faint); font-size: 9px; letter-spacing: .13em; }
.rating-card strong { margin-top: 5px; font: 600 clamp(25px, 3vw, 35px)/1.2 Manrope, sans-serif; letter-spacing: -.055em; }
.status { color: #85857e; font-size: 10px; margin-top: 3px; }

.fide-id { display: flex; justify-content: space-between; margin: 17px 0 0; padding-top: 13px; border-top: 1px solid var(--line); font-size: 11px; }
.fide-id span { color: var(--faint); letter-spacing: .1em; font-size: 9px; }
.fide-id strong { color: #d5d5ce; font-weight: 500; }

.username-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 76px;
  padding: 14px 17px;
  margin-bottom: 10px;
  border: 1px solid #44443f;
  border-radius: 2px;
  background: #101010;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background .2s ease, border-color .2s ease;
}
.username-link:hover {
  background: #1a1a18;
  border-color: #a3a39a;
  transform: translateX(4px);
}
.username-link span:first-child { display: grid; gap: 1px; }
.username-link small { color: var(--faint); font-size: 8px; letter-spacing: .14em; }
.username-link strong { font: 600 23px Manrope, sans-serif; letter-spacing: -.025em; }
.external-mark { color: #bdbdb4; font-size: 20px; display: inline-block; transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1); }
.username-link:hover .external-mark { transform: translate(3px, -3px); }

.chesscom-group .rating-card { padding: 13px 10px; }
.chesscom-group .rating-card strong { font-size: clamp(21px, 2.4vw, 29px); }

.accomplishments-head { margin-top: 78px; }
.achievement-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
.achievement-card {
  display: grid;
  grid-template-columns: 65px 1fr;
  gap: 20px;
  padding: 24px;
  min-height: 145px;
  border: 1px solid #262624;
  background: transparent;
  border-radius: 0;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, background-color 0.25s ease;
}
.achievement-card:hover {
  background: #0e0e0e;
  border-color: rgba(255, 255, 255, 0.22);
  transform: translateY(-3px);
}
.achievement-year { color: #999990; font-size: 10px; letter-spacing: .12em; padding-top: 3px; }
.achievement-card h4 { margin: 0 0 10px; font: 500 16px/1.5 Manrope, sans-serif; }
.achievement-category { color: var(--faint); font-size: 11px; margin: -5px 0 3px; }
.achievement-result { color: #e0e0d9; font-size: 13px; margin: 0; }
.achievement-extra { min-height: 125px; }
.chess-note { max-width: 760px; margin: 25px 0 0; font-size: 13px; }

/* Interests */
.interests-copy {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 11%;
  row-gap: 22px;
  max-width: 1000px;
}
.interests-copy p { margin: 0; max-width: 470px; }
.interests-copy .lead { grid-column: 1 / -1; max-width: 760px; margin-bottom: 8px; }

/* Pursuits */
.pursuits-content { padding-top: 8px; }
.pursuits-content .lead { margin-bottom: 16px; }

/* Contact & Footer */
.contact-section .full-heading { margin-bottom: 35px; }
.contact-layout { display: block; max-width: 780px; }
.contact-links { width: 100%; border-top: 1px solid var(--line); }
.contact-link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 22px 2px;
  border-bottom: 1px solid var(--line);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), padding 0.25s ease;
}
.contact-link:hover {
  padding-inline: 9px;
  transform: translateX(4px);
}
.contact-link > span:first-child { display: grid; gap: 4px; }
.contact-link small { color: var(--faint); font-size: 9px; letter-spacing: .14em; }
.contact-link strong { font: 500 clamp(14px, 1.7vw, 18px) Manrope, sans-serif; overflow-wrap: anywhere; }
.contact-arrow { color: #aaa99f; font-size: 19px; display: inline-block; transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1); }
.contact-link:hover .contact-arrow { transform: translate(3px, -3px); }

.footer { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-top: 80px; padding-top: 22px; border-top: 1px solid var(--line); }
.footer p { margin: 0; font-size: 10px; color: #777770; }
.footer .brand-logo { width: 24px; height: 24px; }
.back-top { color: #999990; font-size: 13px; letter-spacing: .13em; transition: color .2s, transform 0.25s cubic-bezier(0.22, 1, 0.36, 1); }
.back-top:hover { color: var(--text); transform: translateY(-3px); }

.reveal { opacity: 0; transform: translateY(16px); transition: opacity .65s ease, transform .65s ease; }
.reveal.is-visible { opacity: 1; transform: none; }

@media (max-width: 900px) {
  .nav-links { gap: 13px; }
  .nav-link { font-size: 10px; }
  .section-grid { gap: 6%; }
  .rating-columns { gap: 14px; }
}

@media (max-width: 700px) {
  :root { --header-h: 66px; }
  .container { width: min(100% - 40px, var(--max)); }
  .menu-toggle { display: block; }
  .nav-links { display: none; position: absolute; top: var(--header-h); left: 0; right: 0; padding: 15px 20px 22px; background: #0c0c0c; border-bottom: 1px solid var(--line); flex-direction: column; align-items: stretch; gap: 0; }
  .nav-links.open { display: flex; }
  .nav-links li { border-bottom: 1px solid #1f1f1c; }
  .nav-link { display: block; padding: 11px 2px; font-size: 12px; }
  .nav-link::after { display: none; }
  .menu-toggle[aria-expanded="true"] span:first-child { transform: translateY(3.5px) rotate(45deg); }
  .menu-toggle[aria-expanded="true"] span:last-child { transform: translateY(-3.5px) rotate(-45deg); }
  .hero { min-height: 88svh; }
  .hero h1 { font-size: clamp(54px, 13vw, 82px); }
  .hero-greeting { max-width: 280px; line-height: 1.7; }
  .scroll-cue { margin-top: 65px; }
  .section { padding: 85px 0; }
  .section-watermark { top: 2rem; right: 1.25rem; width: 84px; }
  .section-grid { grid-template-columns: 1fr; gap: 28px; }
  .section-heading h2 br { display: none; }
  .section-heading.full-heading { margin-bottom: 34px; }
  .section-content { padding-top: 0; }
  .academic-overview, .chess-intro { grid-template-columns: 1fr; gap: 15px; margin-bottom: 52px; }
  .timeline-item { grid-template-columns: 100px 1fr; gap: 15px; padding-left: 22px; }
  .board-result { padding: 18px; }
  .rating-columns { grid-template-columns: 1fr; }
  .rating-group { padding-top: 18px; }
  .achievement-grid { grid-template-columns: 1fr; }
  .interests-copy { grid-template-columns: 1fr; row-gap: 18px; }
  .interests-copy .lead { grid-column: auto; margin-bottom: 3px; }
  .footer { margin-top: 75px; }
}

@media (max-width: 420px) {
  .container { width: calc(100% - 32px); }
  .hero h1 { font-size: 37px; }
  .timeline-item { grid-template-columns: 1fr; gap: 7px; padding-bottom: 35px; }
  .board-result { align-items: flex-start; flex-direction: column; }
  .result-detail { text-align: left; }
  .rating-card { padding: 13px 10px; }
  .rating-cards.three { gap: 6px; }
  .rating-cards.three .rating-card strong { font-size: 22px; }
  .achievement-card { grid-template-columns: 48px 1fr; gap: 12px; padding: 19px; }
  .footer { flex-wrap: wrap; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
  .reveal { opacity: 1; transform: none; }
}
