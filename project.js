const traceMatch = window.location.hash.match(/^#trace=(.+)$/);
if (traceMatch) window.location.replace(`traces/${window.location.hash}`);

const styles = `
  :root {
    color-scheme: light;
    --ink: #172f31;
    --muted: #526467;
    --line: #d8d4c8;
    --paper: #f7f3e9;
    --paper-soft: #fcfaf5;
    --panel: #ffffff;
    --teal: #087b78;
    --teal-dark: #075f5d;
    --serif: Georgia, Cambria, "Times New Roman", serif;
    --sans: "Avenir Next", "Segoe UI", sans-serif;
    --space: 8px;
    --ease: cubic-bezier(.16, 1, .3, 1);
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; scrollbar-color: #98aaa4 var(--paper-soft); }
  body { margin: 0; background: var(--paper-soft); color: var(--ink); font: 16px/1.65 var(--sans); }
  ::selection { background: #c8e4d9; color: #153c36; }
  a { color: inherit; text-underline-offset: .22em; text-decoration-thickness: 1px; }
  a, button, summary { -webkit-tap-highlight-color: transparent; }
  a:focus-visible, button:focus-visible, summary:focus-visible { outline: 2px solid var(--teal); outline-offset: 5px; }
  button { font: inherit; color: inherit; }
  img { display: block; width: 100%; height: auto; }
  svg { flex-shrink: 0; }
  .icon { width: 18px; height: 18px; vertical-align: middle; }
  h1, h2, h3, p, figure { margin: 0; }
  h1, h2, h3 { font-family: var(--serif); font-weight: 500; text-wrap: balance; }
  h2 { font-size: clamp(30px, 3.4vw, 44px); line-height: 1.12; letter-spacing: -.025em; }
  h3 { font-size: 25px; line-height: 1.25; letter-spacing: -.015em; }
  p { max-width: 70ch; }
  strong { font-weight: 650; }
  .wrap { width: min(1120px, calc(100% - 64px)); margin-inline: auto; }
  .skip-link { position: fixed; left: 16px; top: -80px; z-index: 100; background: white; padding: 12px 16px; }
  .skip-link:focus { top: 12px; }
  .site-header { border-bottom: 1px solid var(--line); }
  .header-inner { min-height: 76px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
  .brand { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; }
  .brand-name { display: flex; flex-direction: column; line-height: 1; }
  .brand strong { font: 600 26px var(--serif); letter-spacing: -.025em; }
  .brand small { margin-top: 3px; font-size: 11px; color: var(--muted); letter-spacing: .08em; }
  .brand-symbol { width: 33px; height: 38px; color: var(--teal-dark); }
  .site-nav { display: flex; align-items: center; gap: 28px; }
  .site-nav a { min-height: 44px; display: inline-flex; align-items: center; font-size: 14px; text-decoration: none; transition: color 160ms; }
  .site-nav a:hover, .site-nav [aria-current] { color: var(--teal-dark); }
  .site-nav [aria-current] { text-decoration: underline; }
  /* Static grain sits behind content; figures and controls remain unobscured. */
  .hero-shell, .teaser, .design, .button-link { position: relative; isolation: isolate; }
  .hero-shell::before, .teaser::before, .design::before, .button-link::before {
    content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; border-radius: inherit;
    background: url('assets/project/paper-grain.png') repeat;
    background-size: 192px 192px; opacity: .1; mix-blend-mode: multiply;
  }
  .design::before { opacity: .42; mix-blend-mode: soft-light; }
  .button-link::before { opacity: .3; mix-blend-mode: soft-light; }
  .hero-shell { background: var(--paper); }
  .hero { padding-block: 72px 32px; }
  h1 { max-width: 1040px; font-size: clamp(40px, 5.2vw, 70px); line-height: 1.07; letter-spacing: -.035em; }
  .subtitle { margin-top: 20px; color: var(--teal-dark); font-family: var(--serif); font-size: clamp(21px, 2.2vw, 28px); line-height: 1.35; }
  .hero-intro { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 40px; align-items: end; margin-top: 32px; }
  .hero-lead { max-width: 62ch; color: var(--muted); font-size: 18px; }
  .button-link { display: inline-flex; align-items: center; justify-content: center; gap: 16px; min-height: 48px; padding: 12px 20px; background: var(--teal-dark); color: white; text-decoration: none; font-size: 14px; font-weight: 600; border-radius: 8px; transition: background 160ms; }
  .button-link:hover { background: #0b4947; }
  .button-link:focus-visible { outline-offset: 4px; }
  .button-link .icon { transition: transform 180ms var(--ease); }
  .button-link:hover .icon { transform: translateX(3px); }
  .abstract-disclosure { margin-top: 24px; max-width: 760px; border: 0; }
  .abstract-disclosure summary { width: fit-content; }
  .abstract { padding: 4px 0 20px; color: var(--muted); font-size: 16px; }
  .trace-rule { height: 32px; margin-top: 24px; display: flex; align-items: center; gap: 20px; color: var(--teal); }
  .trace-rule::after { content: ''; height: 1px; background: var(--line); flex: 1; }
  .trace-rule svg { width: 120px; height: 32px; }
  .trace-rule path { stroke-dasharray: 160; stroke-dashoffset: 0; animation: draw-trace 900ms var(--ease) both; }
  @keyframes draw-trace { from { stroke-dashoffset: 160; } to { stroke-dashoffset: 0; } }
  .teaser { padding-block: 16px 64px; background: var(--paper); border-bottom: 1px solid var(--line); }
  .teaser .figure { max-width: 940px; margin-inline: auto; }
  .section { padding-block: 72px; border-bottom: 1px solid var(--line); }
  section[id], article[id] { scroll-margin-top: 32px; }
  .section-heading { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 48px; align-items: start; margin-bottom: 32px; }
  .section-heading p { color: var(--muted); }
  .section-heading h2 { max-width: 18ch; }
  .study-line { margin-block: 24px; color: var(--muted); }
  .study-line strong { color: var(--ink); }
  .figure { width: min(100%, 960px, calc(70svh * var(--figure-ratio))); margin-inline: auto; background: var(--panel); border: 1px solid var(--line); border-radius: 14px; }
  .figure-button { position: relative; display: block; width: 100%; padding: 12px; background: var(--panel); border: 0; border-radius: 14px 14px 0 0; cursor: zoom-in; }
  .figure-button:focus-visible { outline-offset: -4px; }
  .figure-button img { object-fit: contain; }
  .expand-hint { position: absolute; right: 10px; top: 10px; width: 36px; height: 36px; display: grid; place-items: center; background: #ffffffed; color: var(--teal-dark); border: 1px solid var(--line); border-radius: 4px; opacity: .8; transition: opacity 160ms, background 160ms; }
  .figure-button:hover .expand-hint, .figure-button:focus-visible .expand-hint { opacity: 1; background: #e6f1eb; }
  figcaption { padding: 16px 20px; display: flex; align-items: baseline; gap: 20px; border-top: 1px solid var(--line); font-size: 13px; color: var(--muted); }
  figcaption p { max-width: none; flex: 1; }
  figcaption strong { color: var(--ink); }
  details { border-top: 1px solid var(--line); }
  summary { display: flex; justify-content: space-between; align-items: center; gap: 24px; min-height: 56px; padding-block: 12px; color: var(--teal-dark); font-size: 14px; font-weight: 600; cursor: pointer; list-style: none; }
  summary::-webkit-details-marker { display: none; }
  summary .icon { transition: transform 180ms var(--ease); }
  details[open] > summary .icon { transform: rotate(45deg); }
  .details-content { padding-block: 8px 24px; }
  .details-content p + p { margin-top: 16px; }
  .methods-details { margin-top: 24px; }
  .methods-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px 48px; }
  .methods-grid h3 { font-family: var(--sans); font-size: 15px; font-weight: 650; margin-bottom: 8px; }
  .methods-grid p { color: var(--muted); font-size: 14px; }
  .findings { padding-bottom: 0; }
  .finding { padding-block: 56px; border-top: 1px solid var(--line); }
  .finding-intro { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.25fr); gap: 48px; margin-bottom: 28px; }
  .finding-intro h3 { font-size: clamp(27px, 3vw, 35px); max-width: 19ch; }
  .finding-copy { color: var(--muted); }
  .finding-copy p + p { margin-top: 16px; }
  .finding-copy strong { color: var(--ink); }
  .finding details { margin-top: 20px; }
  .behavior-results { margin-top: 40px; padding-top: 32px; border-top: 1px solid var(--line); }
  .behavior-results > h3 { margin-bottom: 24px; }
  .behavior-results .score-scroll { max-width: 720px; margin-inline: auto; }
  .behavior-results .figure { width: min(100%, 720px, 75svh); margin-inline: auto; }
  .score-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px; font-variant-numeric: tabular-nums; }
  .score-table caption { text-align: left; margin-bottom: 8px; color: var(--muted); }
  .score-table th, .score-table td { padding: 10px 12px; text-align: left; border-bottom: 1px solid var(--line); }
  .score-table th { font-weight: 600; }
  .score-table th:not(:first-child), .score-table td { text-align: right; }
  .score-table th[scope="row"] { white-space: nowrap; }
  .metric-note { max-width: 720px; margin: -8px auto 28px; color: var(--muted); font-size: 13px; }
  .model-profiles { display: grid; grid-template-columns: 1fr 1fr; gap: 32px 48px; margin-top: 32px; }
  .model-profile { border-top: 1px solid var(--line); padding-top: 20px; }
  .model-profile h4 { margin: 0 0 12px; font-family: var(--serif); font-size: 23px; font-weight: 500; line-height: 1.3; text-wrap: balance; }
  .model-profile p { color: var(--muted); font-size: 15px; }
  .model-profile p strong { color: var(--ink); }
  .model-profile .example { margin-top: 12px; align-items: start; }
  .model-profile .example .icon { margin-top: 3px; }
  .score-scroll { overflow-x: auto; }
  .examples { list-style: none; padding: 0; margin: 20px 0 0; }
  .examples li + li { border-top: 1px solid var(--line); }
  .example { display: flex; justify-content: space-between; align-items: center; gap: 24px; padding-block: 14px; text-decoration: none; font-size: 14px; }
  .example span { max-width: 75ch; }
  .example strong { color: var(--teal-dark); }
  .example:hover strong { text-decoration: underline; text-underline-offset: .2em; }
  .example .icon { color: var(--teal); }
  .support-note { font-size: 14px; color: var(--muted); margin-top: 20px; max-width: 75ch; }
  .comparison-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; margin-top: 32px; }
  .comparison-grid h3 { margin-bottom: 16px; }
  .comparison-grid p { color: var(--muted); }
  .comparison-grid p + p { margin-top: 16px; }
  .text-link { color: var(--teal-dark); font-weight: 600; }
  .comparison-grid .text-link { display: inline-flex; align-items: center; gap: 10px; min-height: 44px; margin-top: 12px; font-size: 14px; }
  .design { background: #163d3a; color: #f9f6eb; border-bottom: 0; }
  .design h2 { max-width: 30ch; }
  .design > .wrap > p { color: #ccded7; margin-top: 20px; }
  .principles { display: grid; grid-template-columns: 1fr 1fr; gap: 32px 64px; margin-top: 40px; }
  .principles h3 { font-size: 24px; margin-bottom: 8px; }
  .principles p { color: #ccded7; font-size: 15px; }
  .site-footer { padding-block: 24px; }
  .footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 24px; color: var(--muted); font-size: 13px; }
  .footer-inner a { min-height: 44px; display: inline-flex; align-items: center; gap: 8px; }
  dialog { width: min(96vw, 1600px); max-height: 96vh; padding: 56px 20px 20px; background: white; color: var(--ink); border: 0; }
  dialog::backdrop { background: #0c2426dc; }
  dialog[open] { animation: inspect-figure 180ms var(--ease); }
  @keyframes inspect-figure { from { opacity: .7; transform: scale(.985); } to { opacity: 1; transform: scale(1); } }
  dialog img { max-height: 82vh; object-fit: contain; }
  .close-figure { position: absolute; right: 12px; top: 8px; min-height: 44px; padding: 8px 12px; display: inline-flex; gap: 8px; align-items: center; border: 0; background: white; cursor: pointer; font-size: 14px; }
  .close-figure:hover { color: var(--teal-dark); background: var(--paper); }
  @media (max-width: 900px) {
    .hero { padding-top: 56px; }
    .hero-intro { grid-template-columns: 1fr; gap: 24px; }
    .hero-intro .button-link { justify-self: start; }
    .section-heading, .finding-intro { gap: 32px; }
    .finding-intro { grid-template-columns: 1fr 1.2fr; }
  }
  @media (max-width: 640px) {
    .wrap { width: calc(100% - 40px); }
    .header-inner { min-height: 92px; align-items: start; justify-content: center; flex-direction: column; gap: 8px; padding-block: 14px 6px; }
    .brand strong { font-size: 23px; }
    .brand small { font-size: 10px; }
    .brand-symbol { width: 28px; height: 32px; }
    .site-nav { gap: 24px; }
    .hero { padding-block: 40px 16px; }
    h1 { font-size: clamp(36px, 8.5vw, 48px); }
    .subtitle { font-size: 23px; }
    .hero-intro { margin-top: 24px; }
    .hero-lead { font-size: 16px; }
    .teaser { padding-block: 8px 40px; }
    .section { padding-block: 48px; }
    .section-heading, .finding-intro { grid-template-columns: 1fr; gap: 16px; }
    .section-heading h2, .finding-intro h3 { max-width: none; }
    .finding { padding-block: 36px; }
    .findings { padding-bottom: 0; }
    .methods-grid, .comparison-grid, .principles, .model-profiles { grid-template-columns: 1fr; gap: 28px; }
    .comparison-grid { margin-top: 24px; }
    figcaption { padding: 12px 14px; flex-direction: column; gap: 4px; }
    .expand-hint { right: 4px; top: 4px; width: 32px; height: 32px; }
    .score-table th, .score-table td { padding: 8px; font-size: 12px; }
    .footer-inner { align-items: start; flex-direction: column; gap: 8px; }
    dialog { padding-inline: 8px; }
  }
  @media (forced-colors: active) {
    .hero-shell::before, .teaser::before, .design::before, .button-link::before { display: none; }
  }
  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    .trace-rule path, dialog[open] { animation: none; }
    .button-link:hover .icon { transform: none; }
    summary .icon { transition: none; }
  }
`;

const iconPaths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  expand: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
  plus: '<path d="M5 12h14M12 5v14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  up: '<path d="M12 20V4m-6 6 6-6 6 6"/>',
};
function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}
function figure(preview, full, width, height, alt, caption, eager = false) {
  return `<figure class="figure" style="--figure-ratio: ${width / height}"><button class="figure-button" type="button" data-figure="${full}" data-alt="${alt}" aria-label="Expand figure: ${alt}"><img src="${preview}" width="${width}" height="${height}" alt="${alt}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"><span class="expand-hint">${icon('expand')}</span></button><figcaption><p>${caption}</p></figcaption></figure>`;
}
function studyFigure(name, width, height, alt, caption) {
  const base = `assets/project/trials3/${name}`;
  return figure(`${base}.png`, `${base}.svg`, width, height, alt, caption);
}
function example(id, label, text) {
  return `<li><a class="example" href="traces/#trace=${id}"><span><strong>${label}</strong> ${text}</span>${icon('arrow')}</a></li>`;
}

const markup = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" id="top"><div class="wrap header-inner">
    <a class="brand" href="./" aria-label="WebVA project home"><svg class="brand-symbol" viewBox="0 0 36 40" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M6 30 17 20 29 10M17 20l12 10"/><circle cx="6" cy="30" r="3" fill="currentColor"/><circle cx="17" cy="20" r="3" fill="var(--paper-soft)"/><circle cx="29" cy="10" r="3" fill="currentColor"/><circle cx="29" cy="30" r="3" fill="var(--paper-soft)"/></svg><span class="brand-name"><strong>WebVA</strong><small>Agent Traces</small></span></a>
    <nav class="site-nav" aria-label="Primary navigation"><a href="./" aria-current="page">Project</a><a href="traces/">Trace examples</a><a href="gaia/">GAIA</a><!-- <a class="github-link" href="https://github.com/ppphhhleo/webVA-agent-traces" target="_blank" rel="noreferrer">View source</a> --></nav>
  </div></header>
  <main id="main">
    <div class="hero-shell"><section class="hero wrap" aria-labelledby="project-title">
      <h1 id="project-title">Do AI Agents Really Conduct Visual Analytics?</h1>
      <p class="subtitle">Tracing hidden trajectories behind successful answers</p>
      <div class="hero-intro"><p class="hero-lead">A correct answer can hide an unsupported analysis. We traced <strong>360 agent runs</strong> across 30 visual-analytics tasks to understand how agents explore, switch tools, and ground their claims.</p><a class="button-link" href="#findings">Explore the findings ${icon('arrow')}</a></div>
      <details class="abstract-disclosure"><summary>Read the abstract ${icon('plus')}</summary><p class="abstract">AI agents are increasingly used to conduct visual analytics (VA) tasks, yet existing studies report task success and overlook the open-ended, multi-step process behind it. It remains unclear whether a correct answer reflects reliable, well-grounded VA. We collected 480 visual-analytics trajectories (360 agent and 120 human) on 30 VA tasks, plus 120 public general-web agent traces, and developed <strong>TraLens</strong> to analyze this corpus spanning 21.0 hours of VA activity and 13,718 VA agent actions. Agents frequently moved analysis to raw data and code; computational routes could support answers while leaving their basis outside the shared interface. Visible activity also failed to ensure grounding: misgrounded claims were more common than fabricated evidence, often involving unnoticed interface-state errors. Evidence categories and visibility varied even across repeated runs of the same model and task. These findings motivate shared VA workspaces that expose agent activity, reconcile visual and computational evidence, and support human steering.</p></details>
      <div class="trace-rule" aria-hidden="true"><svg viewBox="0 0 120 32" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 16h35c17 0 17-12 34-12h45M38 16c17 0 17 12 34 12h45"/><circle cx="3" cy="16" r="2" fill="currentColor"/><circle cx="117" cy="4" r="2" fill="currentColor"/><circle cx="117" cy="28" r="2" fill="currentColor"/></svg></div>
    </section></div>
    <section class="teaser" aria-label="Illustrative analytical trajectories"><div class="wrap">
      ${figure('assets/project/agent-traces-teaser-l.png', 'assets/project/agent-traces-teaser-l.png', 1467, 810, 'Different routes through the same wine-analysis task.', '<strong>Same question. Different evidence.</strong> A human works through the interface; agents also use code, raw data, and prior knowledge.', true)}
    </div></section>

    <section class="section" id="methods" aria-labelledby="methods-title"><div class="wrap">
      <header class="section-heading"><h2 id="methods-title">One task suite.<br>Many ways through it.</h2><p>Four models, 30 tasks, three trials each. We compare the <strong>360 agent runs</strong> with 120 human runs and 120 archival GAIA traces. TraLens connects actions, screen states, and answers across the study.</p></header>
      ${studyFigure('study-design', 2200, 608, 'Study design and annotation pipeline.', '<strong>600 trajectories in context.</strong> The VA corpus spans 21.0 hours and 13,718 agent actions. GAIA provides a separate general-web comparison.')}
      <details class="methods-details"><summary>Study methods and annotation ${icon('plus')}</summary><div class="details-content methods-grid">
        <div><h3>Shared tasks and tools</h3><p>GPT-5.4, GPT-5.5, Opus 4.8, and Sonnet 5 ran three trials per task with shared GUI, shell, Python, and file tools, under a 100-round limit. Humans and agents used standardized Linux desktops and application starting states.</p></div>
        <div><h3>Eight visual-analytics applications</h3><p>Data Voyager, SandDance, Embedding Atlas, Gapminder, LIT, Vitessce, LineUp, and USGS Earthquakes. Tasks span 10 low-level, 10 compound, and 10 high-level objectives. Three authors agreed on reference answers and rubrics.</p></div>
        <div><h3>Validated behavioral coding</h3><p>Inductive review produced 29 behaviors in five themes. After five training traces, two reviewers coded 30 evaluation traces: behavior-level Jaccard .837 and Krippendorff’s α .785. GPT-6.1 Sol scaled the annotation to all 360 runs after comparison with human labels.</p></div>
        <div><h3>Human and general-web comparisons</h3><p>Four participants each completed 30 tasks while thinking aloud. GAIA supplied 30 archived tasks across four models, using Sonnet 4.6 alongside the three matching model versions. Human strategies were reviewed independently.</p></div>
      </div></details>
    </div></section>

    <section class="section findings" id="findings" aria-labelledby="findings-title"><div class="wrap">
      <header class="section-heading"><h2 id="findings-title">What success scores leave out</h2><p>All quantitative figures use the expanded <strong>360-run VA corpus</strong>: 90 runs per model, with three repetitions of each task.</p></header>
      <article class="finding">
        <div class="finding-intro"><h3>Similar outcomes.<br>Different analytical routes.</h3><div class="finding-copy"><p>Agents averaged <strong>78.7% mean score</strong>. GPT-5.5 and Opus 4.8 both succeeded on 93.3% of tasks at least once across three trials, yet GPT-5.5 worked on screen for only <strong>30.6%</strong> of its working rounds, versus <strong>69.9%</strong> for Opus.</p><p>Leaving the interface was often preemptive: GPT-5.5 substituted code before GUI friction in <strong>66.7%</strong> of runs.</p></div></div>
        ${studyFigure('work-visibility', 2200, 815, 'On-screen and off-screen work across 360 agent runs.', '<strong>Where the work happens.</strong> Mean share of working rounds per trajectory, excluding neutral rounds. N = 90 per model; 30 per task type per model.')}
        <section class="behavior-results" aria-labelledby="behaviors-title"><h3 id="behaviors-title">Model scores and all 29 behaviors</h3>
          <div class="score-scroll"><table class="score-table"><caption>30 tasks × 3 trials · 90 runs per model</caption><thead><tr><th scope="col">Model</th><th scope="col">Mean score</th><th scope="col">pass@1</th><th scope="col">pass@3</th></tr></thead><tbody>
            <tr><th scope="row">GPT-5.4</th><td>59.5%</td><td>50.0%</td><td>66.7%</td></tr>
            <tr><th scope="row">GPT-5.5</th><td>85.3%</td><td>82.2%</td><td>93.3%</td></tr>
            <tr><th scope="row">Opus 4.8</th><td>90.6%</td><td>85.6%</td><td>93.3%</td></tr>
            <tr><th scope="row">Sonnet 5</th><td>79.2%</td><td>78.9%</td><td>83.3%</td></tr>
          </tbody></table></div>
          <p class="metric-note">Mean score includes partial credit. pass@1 is average binary success per run; pass@3 is success on a task at least once across three trials.</p>
          ${studyFigure('behavior-profiles', 2200, 2161, 'Prevalence of 29 behaviors across 360 runs.', '<strong>Behavioral profiles.</strong> Gray bars: prevalence; ticks: cross-agent mean; colored bands: deviations in percentage points. Asterisks: exploratory within-task paired permutation tests, Holm-adjusted p &lt; .05.')}
          <div class="model-profiles">
            <article class="model-profile"><h4>GPT-5.4 · Visible work, fragile grounding</h4><p>Misgrounded GUI manipulation appears in <strong>70.0%</strong> of runs and misgrounded final evidence in <strong>52.2%</strong>. Staying in the interface often leaves silent state errors unresolved: a click or apparent selection does not establish that the intended view is active.</p><a class="example" href="traces/#trace=tr_7eaf20e2ecf1282f"><span><strong>Embedding Atlas · Unverified visual claims.</strong> Repeated clicks and scrolling end in a full-credit wine summary that describes charts the agent never successfully built.</span>${icon('arrow')}</a></article>
            <article class="model-profile"><h4>GPT-5.5 · Computation before interaction</h4><p>Preemptive code substitution appears in <strong>66.7%</strong> of runs, and <strong>56.7%</strong> deliver computed evidence. The agent often replaces the rendered view with data and code before GUI friction arises, leaving the answer’s basis outside the shared interface.</p><a class="example" href="traces/#trace=tr_759cc42b6b434d91"><span><strong>LineUp · Recovering the underlying data.</strong> Inspects application resources and JavaScript bundles, then computes the soccer result from the extracted dataset.</span>${icon('arrow')}</a></article>
            <article class="model-profile"><h4>Opus 4.8 · Visual work with code support</h4><p>Visual inspection appears in <strong>71.1%</strong> of runs. Code supplements visual analysis in <strong>14.4%</strong>, the highest share among models. This mixed strategy can support cross-checking between a visible result and an independent computation.</p><a class="example" href="traces/#trace=tr_16accedd47386226"><span><strong>LIT · Checking both routes.</strong> Repairs a table search, checks the selected penguins in code, and uses the interface’s indexes in its answer.</span>${icon('arrow')}</a></article>
            <article class="model-profile"><h4>Sonnet 5 · Persistent switching, costly loops</h4><p>Visual inspection appears in <strong>77.8%</strong> of runs, code retreat after GUI friction in <strong>34.4%</strong>, and stalled engineering in <strong>32.2%</strong>. Frequent inspection and recovery attempts can become extended loops without producing an answer.</p><a class="example" href="traces/#trace=tr_4c29dca0e244dc14"><span><strong>LineUp · Recovery without completion.</strong> Alternates between data-access attempts and GUI interaction, reaching the 100-round limit without a final answer.</span>${icon('arrow')}</a></article>
          </div>
          <p class="support-note">Profiles summarize behavior prevalence across 90 runs per model. Each replay illustrates one first-trial trajectory; the behavioral figure covers all 360 runs.</p>
        </section>
      </article>
      <article class="finding">
        <div class="finding-intro"><h3>Switching tools can move the failure.</h3><div class="finding-copy"><p>Agents recovered in the interface, switched to code, or left GUI failures unresolved. Misgrounded or fabricated evidence followed <strong>97/259 GUI-friction records</strong> and <strong>28/130 engineering-error trajectories</strong>.</p><p>A recovery route did not necessarily restore valid evidence. The two counts use different units and describe pathways, not a causal advantage for code.</p></div></div>
        ${studyFigure('friction-pathways', 2200, 1583, 'Breakdowns, responses, and evidence outcomes.', '<strong>Breakdown → response → evidence.</strong> 259 GUI-friction records and 130 engineering-error trajectories. Human-verified heuristic routes link behavior annotations to final evidence; width encodes frequency.')}
        <details><summary>Follow three recovery attempts ${icon('plus')}</summary><div class="details-content"><ul class="examples">${example('tr_7aa582985ead8650', 'Opus 4.8 · SandDance.', 'A failed dropdown and broken code bypass lead back to successful GUI work.')}${example('tr_730f0dfa05bca83d', 'GPT-5.4 · USGS.', 'Computes an answer while leaving the view unrepaired.')}${example('tr_424243bfa9d320a5', 'GPT-5.5 · Gapminder.', 'Changes dependencies and sources before recomputing.')}</ul></div></details>
      </article>
      <article class="finding">
        <div class="finding-intro"><h3>Visible activity is not grounded evidence.</h3><div class="finding-copy"><p>Misgrounded claims appeared in <strong>24.7% of runs</strong> (89/360), compared with <strong>3.1%</strong> for fabrication (11/360). A visible click did not establish that the right filter, sort, or metric was active.</p><p>Evidence labels also changed across repetitions in <strong>49.2% of model–task pairs</strong> (59/120). One run can hide substantial variation.</p></div></div>
        ${studyFigure('evidence-visibility', 2200, 1199, 'Visibility and evidence labels across 360 trajectories.', '<strong>Visibility × grounding.</strong> The same 360 runs, grouped by model and task type. Rings and approximate 95% mean ellipses summarize the displayed category encoding. Visibility does not measure human verification performance.')}
        <details><summary>Inspect the evidence behind three answers ${icon('plus')}</summary><div class="details-content"><ul class="examples">${example('tr_ac736c74cc47e0c9', 'Wrong measure.', 'Uses GDP per capita to answer a question about average daily income.')}${example('tr_c953e1cb79849f1f', 'Computed evidence.', 'Calculates revenue relationships absent from the in-app charts.')}${example('tr_475d111272ead831', 'Misread spatial pattern.', 'Transfers compact embedding groups to interspersed tissue coordinates.')}</ul><p class="support-note">Visibility varied by at least 25 percentage points across repetitions in 33/120 model–task pairs (27.5%).</p></div></details>
      </article>
    </div></section>

    <section class="section" id="comparisons" aria-labelledby="comparisons-title"><div class="wrap">
      <h2 id="comparisons-title">The interface plays a different role.</h2>
      <div class="comparison-grid"><article><h3>For people, an analytical workspace</h3>
        <p>Across 120 human and 360 agent runs, participants averaged <strong>94.0%</strong>, versus <strong>78.7%</strong> for agents. Mean acting times were similar: 152 seconds for people and 159 seconds for agents.</p>
        <p>People explored unfamiliar controls, estimated patterns from position, shape, and color, and revised hypotheses as evidence accumulated. Their analysis stayed comparatively continuous in the shared interface; agents moved off screen in <strong>55.0% of runs</strong>.</p>
        <p>Recognizing a control did not guarantee using it successfully. In a Gapminder task, agents quickly found the year slider but edited the URL instead, while three participants found it more slowly and operated it successfully.</p>
        <a class="text-link" href="traces/">Explore trace examples ${icon('arrow')}</a></article>
      <article><h3>For web agents, a route to information</h3>
        <p>Across 120 GAIA traces, search and shell accounted for <strong>28.4%</strong> and <strong>32.9%</strong> of 1,924 calls; direct GUI manipulation accounted for only <strong>1.8%</strong>.</p>
        <p>On the general web, off-screen work can replace the route to existing information. In visual analytics, it can replace the procedure that creates the evidence: filtering, transforming, aggregating, and comparing data.</p>
        <p>For the same movie-analysis task, some agents computed correlations from raw data while others inspected or built charts. Similar answers therefore need not leave an equally inspectable record of how they were produced.</p>
        <a class="text-link" href="gaia/">Explore GAIA summaries ${icon('arrow')}</a></article></div>
      <p class="support-note">Linked replay examples retain the original first-trial collection; the figures above cover all three trials.</p>
    </div></section>

    <section class="section design" id="design" aria-labelledby="design-title"><div class="wrap">
      <h2 id="design-title">Takeaways for Reliable Human–Agent Collaboration</h2><p>Shared VA workspaces should make AI agents’ actions and evidence visible so people can inspect, revise, and steer the analysis.</p>
      <div class="principles"><article><h3>Make agent intent steerable</h3><p>Expose AI agents’ assumptions, goals, and scope changes so people can redirect the analysis as evidence develops.</p></article><article><h3>Reconcile agent work visually</h3><p>Bring AI agents’ off-screen computations back into the shared interface as editable filters, views, and source-linked annotations.</p></article><article><h3>Make agent evidence legible</h3><p>Connect AI agents’ claims to their visual and computed evidence, making uncertainty and disagreements visible for human review.</p></article><article><h3>Keep agent contributions revisable</h3><p>Let people compare alternative analytical paths and merge, revise, or reject AI agents’ contributions before forming a shared conclusion.</p></article></div>
    </div></section>
  </main>
  <footer class="site-footer"><div class="wrap footer-inner"><span>WebVA Agent Traces · TraLens</span><a href="#top">Back to top ${icon('up')}</a></div></footer>
  <dialog id="lightbox" aria-label="Expanded research figure"><button class="close-figure" type="button" aria-label="Close figure">Close ${icon('close')}</button><img alt=""></dialog>
`;

document.head.insertAdjacentHTML('beforeend', `<style>${styles}</style>`);
document.body.innerHTML = markup;

const lightbox = document.querySelector('#lightbox');
const lightboxImage = lightbox.querySelector('img');
document.querySelectorAll('[data-figure]').forEach(button => {
  button.addEventListener('click', () => {
    lightboxImage.src = button.dataset.figure;
    lightboxImage.alt = button.dataset.alt;
    lightbox.showModal();
  });
});
lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target !== lightbox) return;
  const bounds = lightbox.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) lightbox.close();
});
