import { LaunchStatus, PaperReferences } from "./launch-status";
import { getTask1PublicConfig } from "./task1/public-config";
import { getTask3PublicConfig } from "./task3/public-config";
import styles from "./homepage.module.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const contactEmail = "zhuohan.xie@mbzuai.ac.ae";

const tasks = [
  {
    number: "01",
    slug: "chain",
    title: "Verifiable Financial Chain Reasoning",
    status: "TASK 1 LIVE",
    description: "Solve multi-step financial problems with a typed final answer and values for the published reasoning steps.",
    detail: "2,900 labeled training cases, 290 labeled local-development cases, 580 unlabeled leaderboard-development questions, and 928 public test questions.",
    metrics: ["Final answer", "Reasoning steps"],
    href: "/task1/",
    link: "Open Task 1 hub",
  },
  {
    number: "02",
    slug: "hedge",
    title: "Market-Neutral Hedging",
    status: "TRAINING DATA AVAILABLE",
    description: "Manage paired asset positions with zero net dollar exposure using point-in-time prices, news, and corporate filings.",
    detail: "HERCULEAN training data is available. Evaluation windows, execution costs, and final submission rules will follow with the scorer.",
    metrics: ["Return", "Sharpe ratio", "Drawdown"],
    href: "https://carolyn-jiang.github.io/Market-Neutral-Hedging-live-trading/",
    link: "Open Task 2 hub",
  },
  {
    number: "03",
    slug: "verify",
    title: "Financial Audit Verification",
    status: "PUBLIC PRACTICE AVAILABLE",
    description: "Verify reported numeric facts against their calculation context in organizer-packaged SEC EDGAR XBRL filings.",
    detail: "Explore the starter kit, validator, and public practice workflow. See the task hub for phase availability and held-out evaluation updates.",
    metrics: ["Accuracy", "Format", "Extraction", "Calculation"],
    href: "/task3/",
    link: "Open Task 3 hub",
  },
];

const launchItems = [
  {
    state: "scheduled",
    label: "Competition submission deadline · All tasks",
    date: "25 OCT · 23:59 AOE",
    detail: "Final system submissions and required solution materials are due. Task 2 live-trading actions must meet their earlier per-round deadlines on 19–23 October.",
  },
  {
    state: "scheduled",
    label: "Verified final results",
    date: "27 OCT",
    detail: "Verified final results are scheduled for 27 October. Task 2 interim performance updates follow its live-trading settlements.",
  },
  {
    state: "scheduled",
    label: "Working Notes due",
    date: "2 NOV · 23:59 AOE",
    detail: "Submit the team’s challenge paper through CyberChair SC03, up to 10 pages total including references.",
  },
  {
    state: "scheduled",
    label: "Review feedback and paper status",
    date: "13 NOV",
    detail: "Review feedback and paper-status updates are planned for 13 November. Reviews are still in progress; not receiving a notification does not mean rejection.",
  },
  {
    state: "scheduled",
    label: "Camera-ready papers due",
    date: "19 NOV · 23:59 AOE",
    detail: "Accepted teams submit their revised, camera-ready papers.",
  },
  {
    state: "scheduled",
    label: "Organizer overview due",
    date: "20 NOV",
    detail: "The organizers submit the challenge overview to the conference.",
  },
  {
    state: "scheduled",
    label: "Winning teams announced",
    date: "25 NOV",
    detail: "Award announcement. Verified final results are scheduled for 27 October.",
  },
  {
    state: "conference",
    label: "IEEE Big Data 2026",
    date: "14–17 DEC",
    detail: "Phoenix, Arizona.",
  },
];

const organizers = [
  { name: "Zhuohan Xie", affiliation: "MBZUAI", photo: "zhuohan-xie.jpg", href: "https://zhuohanx.github.io/" },
  { name: "Yankai Chen", affiliation: "MBZUAI", photo: "yankai-chen.jpg", href: "https://yankai-chen.github.io/" },
  { name: "Xueqing Peng", affiliation: "Yale University", photo: "xueqing-peng.jpg", href: "https://medicine.yale.edu/profile/xueqing-peng/" },
  { name: "Yuechen Jiang", affiliation: "University of Manchester", photo: "yuechen-jiang.jpg", href: "" },
  { name: "Yan Wang", affiliation: "Yale University", photo: "yan-wang.jpg", href: "https://medicine.yale.edu/profile/yan-wang-yw937/" },
  { name: "Lingfei Qian", affiliation: "Yale University", photo: "lingfei-qian.jpg", href: "https://medicine.yale.edu/profile/lingfei-qian/" },
  { name: "Yupeng Cao", affiliation: "Yale University", photo: "yupeng-cao.png", href: "https://cyp0630.github.io/" },
  { name: "Xue (Steve) Liu", affiliation: "MBZUAI", photo: "steve-liu.jpg", href: "https://mbzuai.ac.ae/academics/faculty-directory/steve-liu" },
  { name: "Preslav Nakov", affiliation: "MBZUAI", photo: "preslav-nakov.webp", href: "https://mbzuai.ac.ae/academics/faculty-directory/preslav-nakov" },
];

const faqs = [
  {
    question: "Can I revise my Task 1 Test submission?",
    answer:
      "Yes. Test submissions are unlimited before 25 October 2026, 23:59 Anywhere on Earth, with no daily or total count limit. Keep the same Team Name and Contact Email. Your latest accepted, valid submission replaces earlier versions for final evaluation; invalid or rejected uploads do not. An identical repeat upload returns its original receipt and acceptance time, rather than creating a new revision. This policy was updated on 16 September 2026.",
  },
  {
    question: "What solution materials are required for Task 1?",
    answer:
      "Every Task 1 team seeking final ranking must submit the canonical ZIP containing predictions.jsonl for all 928 Test questions through the Task 1 Test portal by 25 October 2026, 23:59 AoE. Development uploads alone do not qualify. No separate source-code archive, model weights, repository link, or additional report is required by that deadline. Code and reproducibility materials may be shared voluntarily with Working Notes. Teams seeking final ranking and awards must also submit the separate Working Notes paper through CyberChair SC03 by 2 November 2026, 23:59 AoE.",
  },
  {
    question: "Should Working Notes be anonymous?",
    answer:
      "Keep author names and affiliations in your Working Notes PDF. FinReason follows the conference's published single-blind review policy: reviewers can see author identities. Submit through CyberChair SC03 using the IEEE two-column format, up to 10 pages including references.",
  },
  {
    question: "Where do teams submit the challenge paper?",
    answer:
      "Use the official FinReason Cup SC03 track in CyberChair. Teams seeking final ranking and awards must submit Working Notes (a challenge paper) of up to 10 pages total, including references, in the IEEE two-column conference format by 2 November 2026, 23:59 Anywhere on Earth.",
  },
  {
    question: "Is the paper submission also the competition submission?",
    answer:
      "No. Task 1 and Task 3 Test submissions are due through their task-specific competition routes by 25 October 2026, 23:59 Anywhere on Earth. Task 2 is also extended: additional live-trading rounds run on 19–23 October, with the final action due on 23 October at 15:25 New York time. Per-round deadlines still apply. Working Notes use CyberChair SC03 and are due separately on 2 November 2026, 23:59 Anywhere on Earth. Use the participant hubs for current task availability and upload instructions.",
  },
  {
    question: "Is the Working Notes submission open, and which deadlines apply?",
    answer:
      "Initial Working Notes submissions closed on 2 November 2026, 23:59 Anywhere on Earth. Papers may be up to 10 pages including references. Review feedback and paper-status updates are planned for 13 November. The camera-ready deadline is extended to 19 November, 23:59 AoE. The competition submission deadline remains 25 October, 23:59 AoE; Task 2 actions had to meet their earlier per-round deadlines, with the final action due on 23 October at 15:25 New York time.",
  },
  {
    question: "Does submitting a challenge paper guarantee publication?",
    answer:
      "No. The organizers review the Working Notes and decide paper acceptance. Review feedback and paper-status updates are planned for 13 November following a delay in reviewing. Not receiving a notification does not mean rejection. Selected accepted papers may be included in the conference proceedings, subject to conference publication, camera-ready, registration, and presentation requirements. Participation, ranking, or a certificate does not guarantee paper acceptance or proceedings publication.",
  },
  {
    question: "Can a team enter more than one task?",
    answer:
      "Task 1 is open for direct participation now. Multi-task participation and the separate Task 2 and Task 3 submission rules will be published with those starter kits.",
  },
  {
    question: "Where will the competition run?",
    answer:
      "The Task 1 participant hub provides the training, development, and test downloads. Teams upload predictions directly through separate development and test submission pages. Development returns scores and updates the public leaderboard immediately; test shows format feedback and an acceptance receipt, with no online score or rank. The paper route remains separate through CyberChair SC03.",
  },
  {
    question: "What certificates and prizes are available?",
    answer:
      "FinReason does not offer cash prizes. Registration support is not confirmed at this time, and the organizers do not promise registration funding. A team will receive a participation certificate if it submits both (1) at least one valid final solution under the applicable task rules and deadline (25 October 2026, 23:59 AoE for Tasks 1 and 3; the published live-trading deadlines for Task 2) and (2) Working Notes through CyberChair SC03 by 2 November 2026, 23:59 Anywhere on Earth. Winning teams will receive a winner certificate. Additional award categories remain provisional until published. Certificates do not imply paper acceptance or publication.",
  },
  {
    question: "Does Task 1 require registration or a team code?",
    answer:
      "No. Choose a consistent team name and submit directly. Development asks for Team Name and a canonical ZIP. Test asks for the same Team Name, a Contact Email, and a canonical ZIP. The Contact Email is private, is not used as a login, and is used only for submission identification, submission-related support, matching final results to the related challenge paper, and selecting the latest accepted test submission and handling repeat uploads through a non-public pseudonymous identifier.",
  },
  {
    question: "What happens after a Task 1 upload?",
    answer:
      "An accepted development upload immediately shows the Final answer score, Reasoning steps score, receipt ID, and current rank, and updates the public development leaderboard. An accepted test upload shows only a receipt; test scores, ranks, diagnostics, and score-derived signals remain hidden until final results.",
  },
  {
    question: "How can participants contact the organizer team?",
    answer: (
      <>
        Email <a href={`mailto:${contactEmail}`}>{contactEmail}</a> for
        participant support, submission questions, team-name corrections, or
        privacy requests. Include the team name and task number when
        applicable, but do not send a submission archive by
        email.
      </>
    ),
  },
];

export default function Home() {
  const config = getTask1PublicConfig();
  const task1Ready = Boolean(config.siteMode === "final" && config.developmentSpace.state === "ready" && config.testSpace.state === "ready");
  // Task 3's badge used to be the hard-coded string "PUBLIC PRACTICE
  // AVAILABLE", which went stale the moment the development and test phases
  // opened. Derive it, so the card cannot outlive the state it describes.
  const task3Config = getTask3PublicConfig();
  const task3Ready = Boolean(
    task3Config.siteMode === "final" &&
      task3Config.scoringSpace.state === "ready" &&
      task3Config.testSpace.state === "ready",
  );

  const badgeIsLive = (number: string) =>
    (number === "01" && task1Ready) || (number === "03" && task3Ready);
  const badgeLabel = (number: string, fallback: string) => {
    if (number === "01") return task1Ready ? "TASK 1 LIVE" : "PARTICIPANT DATA AVAILABLE";
    if (number === "03") return task3Ready ? "TASK 3 LIVE" : "PUBLIC PRACTICE AVAILABLE";
    return fallback;
  };

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main-content">Skip to main content</a>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <a className={styles.brand} href="#overview" aria-label="FinReason Cup home">
            <span className={styles.brandMark} aria-hidden="true">FR<span>26</span></span>
            <span>FinReason Cup<small>IEEE Big Data 2026</small></span>
          </a>
          <nav className={styles.nav} aria-label="Primary navigation">
            <a href="#tracks">Tasks</a>
            <a href="#timeline">Dates</a>
            <a href="#interest">Working Notes</a>
            <a href="#paper-references">Citations</a>
            <a href="#faq">FAQ</a>
            <a href="#organizers">Organizers</a>
          </nav>
          <a className={styles.headerAction} href={`${basePath}/task1/`}>Participate <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="main-content">
        <section className={`${styles.container} ${styles.hero}`} id="overview" aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.statusDot} /> IEEE BIG DATA CUP · 2026</p>
            <h1 id="hero-title">FinReason Cup<span>2026</span></h1>
            <p className={styles.heroDescription}>Agentic financial reasoning,<br className={styles.desktopBreak} /> hedging, and audit verification.</p>
            <p className={styles.heroNote}>Three tasks for building and evaluating financial AI systems. Explore the data, develop your approach, and submit your results.</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#tracks">Explore the tasks <span aria-hidden="true">↓</span></a>
              <a className={styles.secondaryButton} href={`${basePath}/task1/leaderboard/`}>Task 1 leaderboard <span aria-hidden="true">↗</span></a>
              <a className={styles.secondaryButton} href="https://carolyn-jiang.github.io/Market-Neutral-Hedging-live-trading/#performance">Task 2 leaderboard <span aria-hidden="true">↗</span></a>
            </div>
            <p className={styles.conferenceNote}>14–17 December 2026 <span aria-hidden="true">·</span> Phoenix, Arizona</p>
          </div>
          <aside className={styles.deadlinePanel} aria-labelledby="deadline-heading">
            <div className={styles.panelTop}><span className={styles.panelLabel}>PARTICIPANT SCHEDULE</span><span className={styles.yearTag}>2026</span></div>
            <h2 id="deadline-heading">Dates to plan around</h2>
            <div className={styles.keyDate}>
              <time dateTime="2026-10-25"><span>OCT</span>25</time>
              <div><strong>Competition closes</strong><p>All tasks · 23:59 AoE</p></div>
            </div>
            <div className={styles.keyDate}>
              <time dateTime="2026-11-02"><span>NOV</span>2</time>
              <div><strong>Working Notes due</strong><p>CyberChair SC03 · 23:59 AoE</p></div>
            </div>
            <div className={styles.panelFoot}><span>Final results: 27 October</span><a href="#timeline">Full schedule <span aria-hidden="true">↗</span></a></div>
          </aside>
        </section>

        <div className={styles.container}>
          <aside id="paper-awards" className={styles.notice} aria-labelledby="paper-awards-heading">
            <h2 id="paper-awards-heading" className={styles.noticeLabel}>FinReason Cup 2026 Paper Awards</h2>
            <p><strong>Best Paper</strong> · Sader (SC03219)</p>
            <p><strong>Outstanding Paper</strong> · TEMPO (SC03225) and Polymanes (SC03218)</p>
            <p>Congratulations to the award recipients, and thank you to everyone who participated in the Cup.</p>
          </aside>
          {task3Ready ? (
            <aside className={styles.notice} aria-label="Task 3 test revisions">
              <span className={styles.noticeLabel}>Task 3 Test is uncapped <span>29 Sep 2026</span></span>
              <p>
                The three-submission limit on the Task 3 Test phase is removed: upload as often
                as you like before the deadline. <strong>The last valid submission you make
                counts</strong> &mdash; not the best one, because a phase that returns no score
                exists so the held-out cases cannot be used to pick between your own candidates.
                Earlier uploads are kept privately for audit. The cap went while the filing
                content was being corrected, so a team that spent its attempts on the old data
                is not stuck with them. See the{" "}
                <a href={`${basePath}/terms/`}>Terms of Participation</a>.
              </p>
            </aside>
          ) : null}
          {task3Ready ? (
            <aside className={styles.notice} aria-label="Task 3 data corrected">
              <span className={styles.noticeLabel}>Task 3 data corrected <span>28 Sep 2026</span></span>
              <p>
                Part of the Task 3 filing content was incomplete and has been replaced in{" "}
                <a href="https://huggingface.co/datasets/YanAdjeNole/FinReason-Task3">
                  YanAdjeNole/FinReason-Task3
                </a>. The ids and the expected answers are unchanged, so every score already on
                the leaderboard stands. The questions are easier to read now &mdash; the
                organizers&rsquo; rule-based baseline goes from a 23.97% extraction-error rate to{" "}
                <strong>10.88%</strong> &mdash; so <strong>re-download and submit again</strong>{" "}
                if you have already entered. It costs one of your three development attempts for
                the day.
              </p>
            </aside>
          ) : null}
          {task3Ready ? (
            <aside className={styles.notice} aria-label="Task 3 is open">
              <span className={styles.noticeLabel}>Task 3 is open <span>24 Sep 2026</span></span>
              <p>
                All three phases of <a href={`${basePath}/task3/`}>Financial Audit Verification</a>{" "}
                accept submissions. <strong>Practice</strong> scores you instantly against 332
                public cases and is never ranked. <strong>Development</strong> scores and ranks
                you on the public leaderboard. <strong>Test</strong> returns an acceptance
                receipt and decides the final result. The development and test questions &mdash;
                680 cases each, answers withheld &mdash; are published as{" "}
                <a href="https://huggingface.co/datasets/YanAdjeNole/FinReason-Task3">
                  YanAdjeNole/FinReason-Task3
                </a>.
              </p>
            </aside>
          ) : null}
          <aside className={styles.notice} aria-label="Schedule update">
            <span className={styles.noticeLabel}>Deadline extension <span>18 Oct 2026</span></span>
            <p>Deadline extension, 18 October 2026: The competition submission deadline for all three tasks is now <strong>25 October, 23:59 AoE</strong>; Working Notes are due <strong>2 November, 23:59 AoE</strong>. Task 2 is also extended: additional live-trading rounds run on 19–23 October, with the final action due on 23 October at 15:25 New York time. Per-round deadlines still apply.</p>
          </aside>
        </div>

        <section className={`${styles.container} ${styles.section}`} id="tracks" aria-labelledby="tasks-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>01 / COMPETITION TASKS</p><h2 id="tasks-title">Choose your task</h2></div><p>Each participant hub contains its data, rules,<br className={styles.desktopBreak} /> and current submission options.</p></div>
          <div className={styles.taskGrid}>
            {tasks.map((task) => (
              <article className={styles.taskCard} id={task.slug} key={task.number}>
                <div className={styles.taskTop}><span className={styles.taskNumber}>TASK {task.number}</span><span className={badgeIsLive(task.number) ? styles.liveBadge : styles.phaseBadge}>{badgeLabel(task.number, task.status)}</span></div>
                <h3>{task.title}</h3>
                <p className={styles.taskDescription}>{task.description}</p>
                <div className={styles.metrics} aria-label={`Task ${task.number} evaluation measures`}>{task.metrics.map(metric => <span key={metric}>{metric}</span>)}</div>
                <details className={styles.taskDetails}><summary>Data &amp; evaluation details</summary><p>{task.detail}{task.number === "02" && " The displayed measures are provisional until final scoring rules are published."}{task.number === "03" && " This task evaluates targeted numeric checks, not a full financial-statement audit."}</p></details>
                <a className={styles.taskLink} href={task.href.startsWith("https://") ? task.href : `${basePath}${task.href}`}>{task.link}<span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
          <div className={styles.taskQuickLinks}><span>Task 1 quick links</span><a href={`${basePath}/task1/submit/`}>Submission guide ↗</a><a href={`${basePath}/task1/leaderboard/`}>Development leaderboard ↗</a><a href={`${basePath}/task1/leaderboard/test/`}>Test results ↗</a></div>
          <div className={styles.taskQuickLinks}><span>Task 2 quick links</span><a href="https://carolyn-jiang.github.io/Market-Neutral-Hedging-live-trading/">Live-trading submission ↗</a><a href="https://carolyn-jiang.github.io/Market-Neutral-Hedging-live-trading/#performance">Live-trading leaderboard ↗</a></div>
        </section>

        <section className={styles.evaluationBand} id="evaluation" aria-labelledby="evaluation-title">
          <div className={styles.container}>
            <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>02 / EVALUATION</p><h2 id="evaluation-title">From development to final results</h2></div></div>
            <div className={styles.evaluationGrid}>
              <article><span className={styles.stepNumber}>01</span><h3>Develop and validate</h3><p>Use the published data, schemas, and validators. Task 1 development uploads return separate final-answer and reasoning-step scores.</p></article>
              <article><span className={styles.stepNumber}>02</span><h3>Submit test predictions</h3><p>Task 1 allows unlimited submissions before the deadline. Keep the same Team Name and Contact Email; the latest accepted, valid version is used.</p></article>
              <article><span className={styles.stepNumber}>03</span><h3>Receive final results</h3><p>Task 1 Test scores and ranks are now published under the frozen evaluation configuration, with a known-question inconsistency noted on the results page. Test answers remain private. Follow each hub for task-specific evaluation rules.</p></article>
            </div>
          </div>
        </section>

        <section className={`${styles.container} ${styles.section}`} id="timeline" aria-labelledby="timeline-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>03 / KEY DATES</p><h2 id="timeline-title">Competition &amp; paper schedule</h2></div><p>All dates are in 2026.<br />AoE = Anywhere on Earth (UTC−12).</p></div>
          <ol className={styles.schedule}>
            {launchItems.map((item, index) => <li className={index === 0 || index === 2 ? styles.scheduleKey : undefined} key={item.label}><span className={styles.scheduleDate}>{item.date}</span><div><h3>{item.label}</h3><p>{item.detail}</p></div></li>)}
          </ol>
          <p className={styles.scheduleNote}>Review schedule updated on 10 November: feedback and paper-status updates are planned for 13 November; camera-ready papers are due 19 November, 23:59 AoE. Initial Working Notes submissions closed on 2 November, 23:59 AoE. The organizer overview deadline remains 20 November.</p>
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.divider}`} id="interest" aria-labelledby="papers-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>04 / WORKING NOTES</p><h2 id="papers-title">Prepare your challenge paper</h2></div><p>Prediction files go through the task hubs.<br />Working Notes go through CyberChair SC03.</p></div>
          <LaunchStatus />
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.divider}`} id="paper-references" aria-labelledby="references-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>05 / REFERENCES</p><h2 id="references-title">Citations for your paper</h2></div><p>Use the supplied BibTeX<br />to keep reference details consistent.</p></div>
          <PaperReferences />
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.divider}`} id="faq" aria-labelledby="faq-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>06 / PARTICIPANT FAQ</p><h2 id="faq-title">Questions &amp; answers</h2></div><a className={styles.textLink} href={`mailto:${contactEmail}`}>Contact the organizers ↗</a></div>
          <div className={styles.faqGrid}>{faqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
        </section>

        <section className={`${styles.container} ${styles.section} ${styles.divider}`} id="organizers" aria-labelledby="organizers-title">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>07 / ORGANIZERS</p><h2 id="organizers-title">Organizing committee</h2></div></div>
          <ul className={styles.organizerGrid}>
            {organizers.map(person => {
              const body = <>{person.photo ? <img src={`${basePath}/organizers/${person.photo}`} alt="" width={56} height={56} loading="lazy" /> : <span className={styles.organizerAvatar} aria-hidden="true">{person.name === "Xue (Steve) Liu" ? "SL" : person.name.split(" ").map(part => part[0]).join("")}</span>}<span><strong>{person.name}</strong>{person.affiliation ? <small>{person.affiliation}</small> : null}</span></>;
              return <li key={person.name}>{person.href ? <a href={person.href} target="_blank" rel="noreferrer">{body}</a> : <div>{body}</div>}</li>;
            })}
          </ul>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerTop}><a className={styles.brand} href="#overview"><span className={styles.brandMark} aria-hidden="true">FR<span>26</span></span><span>FinReason Cup<small>IEEE Big Data 2026</small></span></a><a href="#overview">Back to top ↑</a></div>
          <p className={styles.footerDescription}>Led by The Fin AI, with contributors affiliated with MBZUAI, McGill, Stevens, Yale, and the University of Manchester. Affiliations do not imply institutional sponsorship.</p>
          <div className={styles.footerBottom}><nav aria-label="Policies and sources"><a href={`${basePath}/terms/`}>Terms</a><a href={`${basePath}/privacy/`}>Privacy</a><a href={`mailto:${contactEmail}`}>Contact</a><a href="https://bigdataieee.org/BigData2026/cup/" target="_blank" rel="noreferrer">IEEE Cup ↗</a><a href="https://github.com/mbzuai-nlp/finchain" target="_blank" rel="noreferrer">FinChain ↗</a><a href="https://arxiv.org/abs/2605.14355" target="_blank" rel="noreferrer">HERCULEAN ↗</a><a href="https://thefin.ai/" target="_blank" rel="noreferrer">The Fin AI ↗</a></nav><p>Updated 16 September 2026</p></div>
        </div>
      </footer>
    </div>
  );
}
