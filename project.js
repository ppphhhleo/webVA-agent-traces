const traceMatch = window.location.hash.match(/^#trace=(.+)$/);
if (traceMatch) {
  window.location.replace(`traces/${window.location.hash}`);
}

const styles = `
  :root {
    --ink: #17272a;
    --muted: #667477;
    --line: #d8d1c3;
    --paper: #f7f3e9;
    --paper-soft: #fbf8f1;
    --panel: #fffdf8;
    --teal: #087b78;
    --teal-dark: #075f5d;
    --blue: #2a79ad;
    --amber: #d99a16;
    --purple: #7555a7;
    --rose: #c96f98;
    --orange: #c35b39;
    --serif: Georgia, Cambria, "Times New Roman", serif;
    --sans: Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  }

  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { margin: 0; color: var(--ink); background: var(--paper-soft); font-family: var(--sans); font-size: 15px; line-height: 1.6; }
  img { display: block; max-width: 100%; }
  a { color: inherit; }
  button { font: inherit; }
  .skip-link { position: fixed; left: 12px; top: -80px; z-index: 100; padding: 8px 12px; background: #fff; border: 1px solid var(--ink); }
  .skip-link:focus { top: 12px; }

  .site-header { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 20px; height: 64px; padding: 0 24px; background: #fcfaf5; border-bottom: 1px solid var(--line); }
  .brand { display: flex; gap: 11px; align-items: center; color: inherit; text-decoration: none; }
  .brand > span:last-child { display: flex; flex-direction: column; line-height: 1.05; }
  .brand strong { font-family: var(--serif); font-size: 23px; letter-spacing: -.02em; }
  .brand small { margin-top: 5px; color: var(--muted); font-size: 10px; letter-spacing: .16em; text-transform: uppercase; }
  .brand-mark { position: relative; display: block; width: 30px; height: 30px; border: 1px solid var(--teal); border-radius: 50%; }
  .brand-mark i { position: absolute; width: 6px; height: 6px; background: var(--teal); border-radius: 50%; }
  .brand-mark i:nth-child(1) { left: 6px; top: 7px; }
  .brand-mark i:nth-child(2) { right: 5px; top: 11px; }
  .brand-mark i:nth-child(3) { left: 10px; bottom: 4px; }
  .site-nav { display: flex; align-items: center; gap: 18px; }
  .site-nav a { color: var(--ink); font-size: 13px; text-decoration: none; }
  .site-nav a:hover, .site-nav a:focus-visible, .site-nav .nav-current { color: var(--teal-dark); }
  .site-nav .nav-current { font-weight: 700; }
  .github-link { padding-bottom: 2px; border-bottom: 1px solid var(--line); }

  .wrap { width: min(1040px, calc(100% - 40px)); margin: 0 auto; }
  .hero-shell { background: var(--paper); border-bottom: 1px solid var(--line); }
  .hero { max-width: 1220px; margin: 0 auto; padding: 62px 20px 52px; text-align: center; }
  .eyebrow { margin: 0 0 10px; color: var(--teal-dark); font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; }
  h1, h2, h3 { font-family: var(--serif); }
  h1 { max-width: none; margin: 0 auto; font-size: clamp(30px, 3.4vw, 40px); line-height: 1.14; letter-spacing: -.022em; }
  .subtitle { margin: 10px 0 0; color: #415154; font-size: clamp(17px, 1.8vw, 21px); }
  .abstract { max-width: 790px; margin: 24px auto 0; color: #394b4e; font-size: 16px; line-height: 1.68; }
  .section-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px 24px; margin-top: 24px; }
  .method-notes { margin-top: 24px; color: #405154; }
  .method-notes p { margin: 0 0 16px; }
  .method-notes p:last-child { margin-bottom: 0; }
  .finding-copy p + p { margin-top: 18px; }
  .finding-copy p + .finding-list { margin-top: 18px; }
  .finding-copy + .figure, .stat-row + .figure { margin-top: 28px; }
  .finding > .figure + .figure { margin-top: 18px; }

  main section { scroll-margin-top: 20px; }
  .section { padding: 70px 0; border-bottom: 1px solid var(--line); }
  .section-head { max-width: 760px; margin-bottom: 28px; }
  .section-head.centered { margin-right: auto; margin-left: auto; text-align: center; }
  .teaser .section-head { max-width: 1000px; }
  .section-head h2 { margin: 0; font-size: clamp(24px, 2.5vw, 31px); line-height: 1.18; letter-spacing: -.016em; }
  .section-head p:last-child { margin: 13px 0 0; color: var(--muted); font-size: 16px; }

  .figure { margin: 0; background: var(--panel); border: 1px solid var(--line); }
  .figure-button { width: 100%; padding: 0; cursor: zoom-in; background: var(--panel); border: 0; }
  .figure img { width: 100%; height: auto; object-fit: contain; background: var(--panel); }
  .figure figcaption { display: flex; gap: 12px; padding: 12px 15px; color: var(--muted); background: var(--panel); border-top: 1px solid var(--line); font-size: 13px; }
  .figure figcaption b { color: var(--ink); }
  .teaser .figure, .finding > .figure { width: min(92%, 960px); margin-right: auto; margin-left: auto; }
  .teaser .figure { box-shadow: 0 8px 24px rgba(25, 54, 58, .07); }

  .text-link { color: var(--teal-dark); font-weight: 700; text-decoration-thickness: 1px; text-underline-offset: 3px; }

  .findings-title { padding-bottom: 26px; }
  .finding { padding: 64px 0; border-top: 1px solid var(--line); }
  .finding-head { display: grid; grid-template-columns: 52px minmax(0, 760px); gap: 18px; align-items: start; margin-bottom: 26px; }
  .finding-number { padding-top: 5px; color: var(--teal-dark); font-family: var(--mono); font-size: 15px; }
  .finding-head h3 { margin: 0; font-size: clamp(22px, 2.3vw, 28px); line-height: 1.2; }
  .finding-copy { max-width: 850px; margin-left: 70px; color: #405154; font-size: 16px; }
  .finding-copy p { margin: 0; }
  .finding-list { margin: 0; padding-left: 1.2em; }
  .finding-list li { margin: 0 0 12px; padding-left: 5px; line-height: 1.55; }
  .finding-list li:last-child { margin-bottom: 0; }
  .finding-list strong { color: var(--ink); }
  .stat-row { display: grid; grid-template-columns: repeat(4, 1fr); margin: 28px 0; border: 1px solid var(--line); background: var(--panel); }
  .stat-row div { padding: 15px; border-right: 1px solid var(--line); }
  .stat-row div:last-child { border-right: 0; }
  .stat-row span, .stat-row small { display: block; }
  .stat-row span { color: var(--muted); font-size: 12px; font-weight: 700; text-transform: uppercase; }
  .stat-row b { color: var(--teal-dark); font-family: var(--mono); font-size: 21px; }
  .stat-row small { color: var(--muted); font-size: 12px; }
  .figure-pair { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 28px; }
  .figure-pair + .figure { margin-top: 18px; }
  .examples { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 18px; }
  .examples.two { grid-template-columns: repeat(2, 1fr); }
  .example { display: block; min-height: 126px; padding: 15px; background: var(--panel); border: 1px solid var(--line); text-decoration: none; }
  .example:hover, .example:focus-visible { border-color: #6da7a4; outline: 2px solid #d6ecea; }
  .example span, .example small { display: block; }
  .example span { margin-bottom: 7px; color: var(--teal-dark); font-size: 12px; font-weight: 800; text-transform: uppercase; }
  .example strong { font-size: 14px; line-height: 1.45; }
  .example small { margin-top: 10px; color: var(--muted); }
  .profile-grid { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 18px; border: 1px solid var(--line); }
  .profile-grid div { padding: 14px; border-right: 1px solid var(--line); }
  .profile-grid div:last-child { border-right: 0; }
  .profile-grid b, .profile-grid span { display: block; }
  .profile-grid b { font-size: 14px; }
  .profile-grid span { margin-top: 4px; color: var(--muted); font-size: 12px; }

  .design { background: var(--paper); }
  .principles { display: grid; grid-template-columns: repeat(2, 1fr); border: 1px solid var(--line); background: var(--panel); }
  .principles article { padding: 22px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .principles article:nth-child(even) { border-right: 0; }
  .principles article:nth-last-child(-n+2) { border-bottom: 0; }
  .principles span { color: var(--teal-dark); font-family: var(--mono); font-size: 12px; }
  .principles h3 { margin: 4px 0 6px; font-size: 21px; }
  .principles p { margin: 0; color: var(--muted); font-size: 14px; }

  dialog { width: min(94vw, 1500px); max-height: 94vh; padding: 42px 16px 16px; border: 1px solid #829496; background: #fff; }
  dialog::backdrop { background: rgba(15, 35, 38, .78); }
  dialog img { width: 100%; max-height: 82vh; object-fit: contain; background: #fff; }
  dialog button { position: absolute; right: 12px; top: 10px; padding: 5px 9px; background: #fff; border: 1px solid var(--line); cursor: pointer; }

  @media (max-width: 820px) {
    .site-header { height: auto; min-height: 64px; padding: 10px 16px; }
    .site-nav { gap: 12px; }
    .site-nav .github-link { display: none; }
    .hero { padding-top: 48px; }
    .figure-pair { grid-template-columns: 1fr; }
    .teaser .figure, .finding > .figure { width: 100%; }
    .examples, .examples.two { grid-template-columns: 1fr; }
    .stat-row { grid-template-columns: repeat(2, 1fr); }
    .stat-row div:nth-child(2) { border-right: 0; }
    .stat-row div:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
    .profile-grid { grid-template-columns: repeat(2, 1fr); }
    .profile-grid div:nth-child(2) { border-right: 0; }
    .profile-grid div:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
    .resource-grid { grid-template-columns: repeat(2, 1fr); }
    .resource-grid a:nth-child(2) { border-right: 0; }
    .resource-grid a:nth-child(-n+2) { border-bottom: 1px solid var(--line); }
  }

  @media (min-width: 900px) {
    .hero h1, .teaser .section-head h2 { white-space: nowrap; }
  }

  @media (max-width: 560px) {
    .wrap { width: min(100% - 28px, 1040px); }
    h1 { font-size: 28px; white-space: normal !important; overflow-wrap: anywhere; }
    .hero { padding: 42px 16px 38px; }
    .section { padding: 50px 0; }
    .finding { padding: 48px 0; }
    .finding-head { grid-template-columns: 36px 1fr; gap: 10px; }
    .finding-copy { margin-left: 46px; font-size: 15px; }
    .stat-row, .profile-grid, .principles, .resource-grid { grid-template-columns: 1fr; }
    .stat-row div, .profile-grid div, .principles article, .resource-grid a { border-right: 0; border-bottom: 1px solid var(--line); }
    .stat-row div:last-child, .profile-grid div:last-child, .principles article:last-child, .resource-grid a:last-child { border-bottom: 0; }
    .site-header { grid-template-columns: 1fr; gap: 8px; }
    .site-nav { justify-content: flex-start; flex-wrap: wrap; column-gap: 22px; row-gap: 6px; }
  }

  @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
`;

const markup = `
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <a class="brand" href="./" aria-label="WebVA project home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span><span><strong>WebVA</strong><small>Agent Traces</small></span></a>
    <nav class="site-nav" aria-label="Primary navigation"><a class="nav-current" href="./" aria-current="page">Project</a><a href="analysis/">Analysis</a><a href="traces/">All traces</a><a href="gaia/">GAIA</a><a class="github-link" href="https://github.com/ppphhhleo/webVA-agent-traces" target="_blank" rel="noreferrer">View source <span aria-hidden="true">↗</span></a></nav>
  </header>
  <main id="main">
    <div class="hero-shell" id="top">
      <section class="hero">
        <p class="eyebrow">Agentic visual analytics</p>
        <h1>Do AI Agents Really Conduct Visual Analytics?</h1>
        <p class="subtitle">Tracing hidden trajectories behind successful answers</p>
        <p class="abstract">A correct answer does not necessarily reflect reliable, well-grounded visual analytics. Using <strong>TraLens</strong>, we studied 120 agent and 120 human trajectories on 30 visual-analytics tasks, alongside 120 public general-web agent traces. Similar outcomes concealed different processes: agents often moved analysis into code and raw data, rarely reconciled computed results with the visualization, and sometimes delivered unsupported claims despite visible activity. Our findings motivate trajectory-level evaluation and shared visual-analytics workspaces where people can inspect evidence and steer agent work.</p>
        <nav class="section-links" aria-label="Project sections"><a class="text-link" href="#methods">Study methods</a><a class="text-link" href="#findings">Key findings</a><a class="text-link" href="#design">Design implications</a></nav>
      </section>
    </div>

    <section class="section teaser" aria-labelledby="teaser-title">
      <div class="wrap">
        <header class="section-head centered"><p class="eyebrow">The central problem</p><h2 id="teaser-title">Same question, different analytical paths</h2><p>A human works through the visible interface. Agents mix GUI actions with code, bypass the interface, or substitute prior knowledge. The conclusions may all sound plausible, while their evidence differs sharply.</p></header>
        ${pdfPreview("assets/project/agent-traces-teaser-l.png", "Different analytical paths through the same wine visualization task.")}
      </div>
    </section>

    <section class="section" id="methods" aria-labelledby="methods-title">
      <div class="wrap">
        <header class="section-head"><p class="eyebrow">Study design &amp; methods</p><h2 id="methods-title">Three corpora, one trajectory-level perspective</h2><p>TraLens captures and replays actions, screenshots, tool outputs, and answers so we can examine how evidence is produced, not only whether an answer is correct.</p></header>
        <div class="stat-row" aria-label="Study at a glance"><div><span>Trajectories</span><b>360</b><small>120 VA agent + 120 human + 120 GAIA</small></div><div><span>Web VA tasks</span><b>30</b><small>10 low-level, 10 compound, 10 high-level</small></div><div><span>VA applications</span><b>8</b><small>Public, browser-based analytic interfaces</small></div><div><span>Behavioral codebook</span><b>28 codes</b><small>5 themes · 477 coded instances</small></div></div>
        <div class="principles">
          <article><span>01 · WEB VA AGENTS</span><h3>Four models, the same tasks and tools</h3><p>GPT-5.4, GPT-5.5, Claude Opus 4.8, and Claude Sonnet 5 each completed one trial of all 30 tasks. Every model used the same prompt, ReAct-style loop, GUI, shell, Python, and file tools, with a 100-round limit.</p></article>
          <article><span>02 · HUMAN ANALYSTS</span><h3>A matched desktop environment</h3><p>Four computer-science graduate students each completed all 30 tasks in randomized order while thinking aloud. Humans and agents started from the same application state in a fresh Linux desktop with a 1920 × 1080 display and clean Chromium profile.</p></article>
          <article><span>03 · GENERAL-WEB CONTEXT</span><h3>A separate GAIA comparison</h3><p>Public OpenHands archives supplied 30 tasks, evenly sampled across three difficulty levels, with four model traces per task. This corpus uses GPT-5.4, GPT-5.5, Opus 4.8, and <strong>Sonnet 4.6</strong>; it contextualizes VA behavior rather than repeating the VA experiment.</p></article>
          <article><span>04 · TRAJECTORY REVIEW</span><h3>Inductive, evidence-linked coding</h3><p>The first author open-coded 20 VA agent trajectories; all four authors refined the codebook. The remaining trajectories were coded iteratively, earlier cases revisited, and ambiguities discussed collectively. Each coded instance links a trajectory span to an analytic note.</p></article>
        </div>
        <div class="method-notes"><p><strong>Task suite.</strong> Data Voyager (5 tasks), SandDance (4), Embedding Atlas (4), Gapminder (4), LIT (4), Vitessce (3), LineUp (3), and USGS Earthquakes (3). Three authors independently completed each task and agreed on reference answers and scoring rubrics.</p><p><strong>Analysis.</strong> We combine task scores and tool-use measures with behavioral coding, breakdown-to-evidence pathways, and a visibility-by-grounding characterization. Human patterns were developed independently from recordings, answers, think-aloud transcripts, and observer notes; two authors developed the general-web comparison themes. The evolving, single-coder agent analysis did not include inter-rater reliability.</p><p><a class="text-link" href="analysis/">Explore the analysis →</a> &nbsp; <a class="text-link" href="analysis/#behavior-title">Explore coded behaviors →</a></p></div>
      </div>
    </section>

    <section class="section" id="findings">
      <div class="wrap">
        <header class="section-head findings-title"><p class="eyebrow">Findings</p><h2>Similar outcomes, different analytical trajectories</h2><p>The results follow the paper's three questions: how agents conduct visual analytics, what changes beyond visual analytics, and how agent practices differ from human analysis.</p></header>

        <article class="finding">
          ${findingHead("01", "RQ1.1 · Behavioral signatures", "Comparable outcomes masked different analytical routes")}
          <div class="finding-copy"><p>Across 120 VA agent trajectories, the mean task score was <strong>86.1%</strong>. GPT-5.5 and Opus 4.8 both averaged <strong>95.0%</strong>, yet differed sharply in where they worked and what supported their answers.</p><ul class="finding-list"><li><strong>Where analysis happened:</strong> GPT-5.5 conducted only 33.8% of working rounds on screen, compared with 69.1% for Opus 4.8, 70.7% for Sonnet 5, and 88.5% for GPT-5.4.</li><li><strong>When agents left the interface:</strong> GPT-5.5 substituted code before GUI friction in 19/30 trajectories, compared with 6/30 each for Opus and Sonnet. GPT-5.4 most often retreated to code after GUI friction (8/30). Code augmentation of visual analysis was rare: at most 3/30 for any model.</li><li><strong>What supported the answer:</strong> GPT-5.5 delivered computed evidence in 17/30 trajectories versus grounded in-app visual evidence in 8/30. Opus showed the reverse pattern: 11 computed versus 16 visual.</li></ul></div>
          <div class="stat-row" aria-label="Mean VA task score by model"><div><span>GPT-5.4</span><b>72.7%</b><small>Mean score · 30 tasks</small></div><div><span>GPT-5.5</span><b>95.0%</b><small>Mean score · 30 tasks</small></div><div><span>Opus 4.8</span><b>95.0%</b><small>Mean score · 30 tasks</small></div><div><span>Sonnet 5</span><b>81.7%</b><small>Mean score · 30 tasks</small></div></div>
          ${figure("assets/project/working-round-share.png", "assets/project/working-round-share.png", 2148, 795, "Mean share of on-screen and off-screen working rounds for each model, overall and by task type.", "Work visibility", "Means across 30 trajectories per model, with 10 per task type. Task scores above are mean rubric scores; unfinished trajectories receive zero.")}
          ${figure("assets/project/behavior-trace-prevalence-preview.png", "assets/project/behavior-trace-prevalence.svg", 1200, 1148, "Prevalence of coded agent behaviors by model and task type.", "Behavior signatures", "Trace prevalence of on-screen work, channel switching, off-screen work, answer delivery, and task interpretation.")}
          <div class="examples two">${example("tr_759cc42b6b434d91", "GPT‑5.5 · LineUp", "Inspects bundles and browser state, then analyzes the recovered data in code.", "Off-screen substitution")}${example("tr_aee13c5d7b73c83c", "Opus 4.8 · LIT", "Repairs the visual route, then independently checks the result with code.", "Visual repair + computed verification")}</div>
        </article>

        <article class="finding">
          ${findingHead("02", "RQ1.2 · Friction handling", "Agents often displaced friction instead of resolving it")}
          <div class="finding-copy"><p>Of <strong>46 GUI-friction episodes across 43 traces</strong>, 17 shifted to code, 12 recovered in the interface, 4 alternated between channels, and 13 (28%) went unrepaired. Moving off screen introduced another failure surface: <strong>49 trajectories contained engineering errors</strong>, and 12 never recovered.</p><p>GUI friction ended in fabricated or misgrounded evidence in <strong>13/46 episodes</strong>, compared with <strong>3/49 engineering-error traces</strong>. These are different units of analysis: repeated engineering errors are consolidated per trace. Recovering an answer did not necessarily repair the interface or restore an inspectable evidence trail.</p></div>
          ${figure("assets/project/friction-flows.png", "assets/project/friction-flows.png", 2148, 1545, "GUI friction and engineering errors flow through recovery responses to the evidence supporting final answers.", "Breakdown → response → evidence", "Top: 46 GUI-friction episodes across 43 traces. Bottom: 49 engineering-error traces. Ribbon widths encode frequency; the pathways are descriptive, not causal.")}
          <div class="examples">${example("tr_7aa582985ead8650", "Opus 4.8 · SandDance", "A failed dropdown leads to a broken code bypass, then a return to successful GUI work.", "Cross-channel recovery")}${example("tr_730f0dfa05bca83d", "GPT‑5.4 · USGS", "After a misgrounded manipulation, it computes the result without repairing the view.", "Answer recovered; view unrepaired")}${example("tr_424243bfa9d320a5", "GPT‑5.5 · Gapminder", "Changes dependencies and data sources before recomputing a grounded result.", "Engineering recovery")}</div>
        </article>

        <article class="finding">
          ${findingHead("03", "RQ1.3 · Evidence grounding", "Visibility and grounding reveal different auditability profiles")}
          <div class="finding-copy"><p><strong>Action visibility</strong> is the share of working rounds conducted through the rendered interface; <strong>evidence grounding</strong> describes the basis of the final claim. Considering them together distinguishes four profiles, rather than treating visible activity as proof of reliable analysis.</p><p>Opus 4.8 combined at least 60% visibility with grounded visual evidence in <strong>16/30 trajectories</strong>. GPT-5.5 kept visibility at or below 25% while delivering primarily computed evidence in <strong>15/30</strong>. Conversely, GPT-5.4 spent at least half its work on screen in <strong>13/30</strong> trajectories whose answers rested on prior knowledge, misgrounded evidence, or fabrication.</p></div>
          ${figure("assets/project/evidence-visibility-both-preview.png", "assets/project/evidence-visibility-both.svg", 1200, 654, "Action visibility plotted against evidence grounding by agent and task type.", "Visibility × grounding", "Each dot is one trajectory; the two panels summarize differences by agent and task type.")}
          <div class="profile-grid"><div><b>Visible + grounded</b><span>Readily inspectable evidence.</span></div><div><b>Hidden + grounded</b><span>Supported, but costly to audit.</span></div><div><b>Visible + ungrounded</b><span>Activity without support.</span></div><div><b>Hidden + ungrounded</b><span>Neither process nor evidence is reliable.</span></div></div>
          <div class="examples">${example("tr_ac736c74cc47e0c9", "Grounded visual", "The claim is read from a visible Gapminder tooltip.", "Cheap to inspect")}${example("tr_c953e1cb79849f1f", "Computed evidence", "The result comes from code without in-app reconciliation.", "Grounded, but opaque")}${example("tr_475d111272ead831", "Visible but fabricated", "Repeated Vitessce clicks never repair the target, yet the answer claims a comparison.", "Misplaced trust")}</div>
        </article>

        <article class="finding">
          ${findingHead("04", "RQ2 · General web", "Tool switching is common on the web, but in VA it can replace the analysis")}
          <div class="finding-copy"><p>Across the <strong>120 GAIA trajectories</strong>, web search accounted for <strong>28.4%</strong> and shell for <strong>32.9%</strong> of the <strong>1,924 categorized calls</strong>; direct GUI manipulation accounted for only <strong>1.8%</strong>. Off-screen substitution was therefore common beyond VA.</p><p>What it replaces differs. In general-web tasks, it often changes the route to existing information. In VA, transformations, aggregations, and visual comparisons can themselves constitute the evidence. Replacing those steps with hidden computation changes how an answer is produced and how a collaborator can reconstruct its basis.</p><p><a class="text-link" href="gaia/">Review GAIA action summaries →</a></p></div>
        </article>

        <article class="finding">
          ${findingHead("05", "RQ3 · Humans and agents", "Humans worked through the interface; agents often worked around it")}
          <div class="finding-copy"><p>Participants averaged <strong>94.0%</strong>, compared with the agents’ <strong>86.1%</strong>. Agents were faster at the median (73 vs. 136 seconds), but mean times were similar (156 vs. 152 seconds) because some agent runs entered prolonged loops.</p><ul class="finding-list"><li><strong>Learning and operating the interface:</strong> humans explored unfamiliar controls and built answers through comparatively continuous interface interaction. Agents sometimes recognized the right control quickly but failed to operate it. Off-screen work appeared in 67/120 agent trajectories, with visual–computational switching in 61.</li><li><strong>Managing perceptual uncertainty:</strong> humans estimated patterns, ranges, and correlations by eye, sometimes leaving claims partly verified. Agents either persisted with uncertain visual evidence or substituted computation; 47/120 ultimately grounded claims in computed evidence.</li><li><strong>Revising prior expectations:</strong> humans used prior beliefs as hypotheses to refine against visible evidence. Agents injected prior knowledge in 37/120 trajectories and often translated an initial interpretation into a specific entity or computation to pursue.</li></ul></div>
        </article>
      </div>
    </section>

    <section class="section design" id="design">
      <div class="wrap"><header class="section-head"><p class="eyebrow">Design implications</p><h2>Keep visual and computational work connected</h2><p>Reliable collaboration requires shared goals, inspectable evidence, and ways to revise the analysis as it unfolds.</p></header><div class="principles"><article><span>01</span><h3>Make intent steerable</h3><p>Expose assumptions and proposed scope changes. Let human selections, corrections, and rejections update the agent’s interpretation of the task.</p></article><article><span>02</span><h3>Reconcile work visually</h3><p>Bring off-screen computation back as editable filters, views, or annotations linked to sources and transformation history.</p></article><article><span>03</span><h3>Make evidence mutually legible</h3><p>Expose visual mappings and uncertainty, compare perceptual and computed evidence, and make disagreements open to revision.</p></article><article><span>04</span><h3>Support asynchronous branches</h3><p>Preserve scope, evidence, provenance, and unresolved assumptions for each branch so people can compare, merge, revise, or reject agent contributions.</p></article></div><div class="method-notes"><p><strong>Evaluate the process.</strong> Task success should be accompanied by evidence of interface-state grounding, traceability, exploration, recovery, and human handoff.</p><p><strong>Validate agents as user proxies.</strong> Similar scores do not establish human-like behavior. Agent-based VA studies should validate exploration, evidence seeking, revision, and recovery, including differences in visualization literacy, domain knowledge, and perceptual confidence.</p></div></div>
    </section>

    <section class="section" id="limitations" aria-labelledby="limitations-title">
      <div class="wrap"><header class="section-head"><p class="eyebrow">Scope &amp; limitations</p><h2 id="limitations-title">An empirical account of these tasks and configurations</h2><p>The findings are bounded by eight interfaces, 30 VA tasks, four graduate-student participants, and the studied models, prompts, and tools. Agent behavior may change with model updates and access configurations. Qualitative coding does not readily scale, and the human comparison does not represent all levels of expertise.</p></header><div class="method-notes"><p>Humans and agents worked independently. The shared-workspace designs are empirically grounded proposals, not evaluated collaboration features. Future work should test broader populations and tasks, automated behavior detection, and longitudinal human–agent collaboration.</p><p><a class="text-link" href="traces/">Explore Web VA traces →</a> &nbsp; <a class="text-link" href="analysis/">Inspect cross-trace analysis →</a></p></div></div>
    </section>

  </main>
  <dialog id="lightbox" aria-label="Expanded figure"><button type="button" aria-label="Close figure">Close ×</button><img alt=""></dialog>
`;

function figure(previewSrc, fullSrc, width, height, alt, label, caption) {
  return `<figure class="figure"><button class="figure-button" type="button" data-figure="${fullSrc}" data-alt="${alt}" aria-label="Expand figure"><img src="${previewSrc}" width="${width}" height="${height}" alt="${alt}" loading="lazy" decoding="async" fetchpriority="low"></button><figcaption><b>${label}</b><span>${caption}</span></figcaption></figure>`;
}

function pdfPreview(previewSrc, alt) {
  return `<figure class="figure"><button class="figure-button" type="button" data-figure="${previewSrc}" data-alt="${alt}" aria-label="Expand figure"><img src="${previewSrc}" width="1467" height="810" alt="${alt}" loading="eager" decoding="async" fetchpriority="high"></button></figure>`;
}

function findingHead(number, kicker, title) {
  return `<header class="finding-head"><span class="finding-number">${number}</span><div><p class="eyebrow">${kicker}</p><h3>${title}</h3></div></header>`;
}

function example(traceId, label, description, kind) {
  return `<a class="example" href="traces/#trace=${traceId}"><span>${label}</span><strong>${description}</strong><small>${kind}</small></a>`;
}

document.head.insertAdjacentHTML("beforeend", `<style>${styles}</style>`);
document.body.innerHTML = markup;

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox?.querySelector("img");
document.querySelectorAll("[data-figure]").forEach(button => {
  button.addEventListener("click", () => {
    lightboxImage.src = button.dataset.figure;
    lightboxImage.alt = button.dataset.alt || "Expanded research figure";
    lightbox.showModal();
  });
});
lightbox?.querySelector("button")?.addEventListener("click", () => lightbox.close());
lightbox?.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
